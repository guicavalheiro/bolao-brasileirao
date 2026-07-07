import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadMatchScheduleRows } from "./match-schedule-rows.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const allRows = loadMatchScheduleRows();

const seedValues = allRows
  .map((r) => `  ('${r.match_id}', '${r.stage}', '${r.kickoff_at}'::timestamptz)`)
  .join(",\n");

const sql = `-- =============================================================================
-- Bolão dos Guri — segurança Supabase (RLS, prazos, auditoria)
-- =============================================================================
-- Execute no Supabase: SQL Editor → New query → Run
--
-- Pré-requisitos:
--   - Tabelas predictions, special_predictions, match_results, special_results
--   - bolao_settings (rode supabase/bolao_settings.sql se ainda não existir)
--
-- E-mail admin: deve bater com ADMIN_EMAIL em src/lib/store.ts
-- Cron/sync: usa SUPABASE_SERVICE_ROLE_KEY (ignora RLS)
--
-- Gerado automaticamente de matches.ts + knockout-bracket.ts (${allRows.length} jogos)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Cronograma (kickoffs para validar prazo no banco)
-- -----------------------------------------------------------------------------

create table if not exists public.match_schedule (
  match_id text primary key,
  stage text not null,
  kickoff_at timestamptz not null
);

insert into public.match_schedule (match_id, stage, kickoff_at) values
${seedValues}
on conflict (match_id) do update
  set stage = excluded.stage,
      kickoff_at = excluded.kickoff_at;

alter table public.match_schedule enable row level security;

drop policy if exists "match_schedule_select" on public.match_schedule;
create policy "match_schedule_select"
  on public.match_schedule
  for select
  to authenticated
  using (true);

-- -----------------------------------------------------------------------------
-- 2. Funções auxiliares
-- -----------------------------------------------------------------------------

create or replace function public.is_bolao_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select lower(coalesce(auth.jwt() ->> 'email', ''))
       = lower('cavalheiro.dev@gmail.com');
$$;

create or replace function public.is_knockout_preview_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.is_bolao_admin()
      or lower(coalesce(auth.jwt() ->> 'email', '')) = lower('gui@gui.com');
$$;

-- Mesmas chaves legadas que normalizeStageOpen() em src/lib/store.ts
create or replace function public.is_stage_open_in_settings(p_stage text, p_stage_open jsonb)
returns boolean
language sql
immutable
as $$
  select coalesce(
    (p_stage_open ->> p_stage)::boolean,
    case p_stage
      when 'group' then (p_stage_open ->> 'groups')::boolean
      when 'r32' then (p_stage_open ->> 'round32')::boolean
      when 'r16' then (p_stage_open ->> 'round16')::boolean
      when 'qf' then (p_stage_open ->> 'quarterfinals')::boolean
      when 'sf' then (p_stage_open ->> 'semifinals')::boolean
      else null
    end,
    false
  );
$$;

create or replace function public.is_match_betting_open(p_match_id text)
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_kickoff timestamptz;
  v_stage text;
  v_stage_open jsonb;
  v_knockout_public boolean;
begin
  select kickoff_at, stage
    into v_kickoff, v_stage
  from public.match_schedule
  where match_id = p_match_id;

  if v_kickoff is null then
    return false;
  end if;

  if now() >= v_kickoff then
    return false;
  end if;

  select stage_open, coalesce(knockout_public, false)
    into v_stage_open, v_knockout_public
  from public.bolao_settings
  where id = 1;

  if v_stage_open is null then
    return false;
  end if;

  if not public.is_stage_open_in_settings(v_stage, v_stage_open) then
    return false;
  end if;

  if v_stage <> 'group' and not v_knockout_public and not public.is_knockout_preview_user() then
    return false;
  end if;

  return true;
end;
$$;

create or replace function public.are_specials_editable()
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_enabled boolean;
  v_deadline timestamptz;
begin
  select specials_enabled, specials_deadline_br::timestamptz
    into v_enabled, v_deadline
  from public.bolao_settings
  where id = 1;

  return coalesce(v_enabled, false) and now() < v_deadline;
end;
$$;

create or replace function public.force_row_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 3. predictions — RLS + updated_at server-side
-- -----------------------------------------------------------------------------

alter table public.predictions enable row level security;

-- Policies legadas (só checam user_id, sem prazo) anulam as novas via OR — remover:
drop policy if exists "Insert own predictions" on public.predictions;
drop policy if exists "Read all predictions" on public.predictions;
drop policy if exists "Update own predictions" on public.predictions;
drop policy if exists "Delete own predictions" on public.predictions;

drop policy if exists "predictions_select_authenticated" on public.predictions;
create policy "predictions_select_authenticated"
  on public.predictions
  for select
  to authenticated
  using (true);

drop policy if exists "predictions_insert_own_before_kickoff" on public.predictions;
create policy "predictions_insert_own_before_kickoff"
  on public.predictions
  for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and public.is_match_betting_open(match_id)
  );

drop policy if exists "predictions_update_own_before_kickoff" on public.predictions;
create policy "predictions_update_own_before_kickoff"
  on public.predictions
  for update
  to authenticated
  using (
    user_id = auth.uid()
    and public.is_match_betting_open(match_id)
  )
  with check (
    user_id = auth.uid()
    and public.is_match_betting_open(match_id)
  );

drop policy if exists "predictions_no_delete" on public.predictions;
create policy "predictions_no_delete"
  on public.predictions
  for delete
  to authenticated
  using (false);

drop trigger if exists predictions_force_updated_at on public.predictions;
create trigger predictions_force_updated_at
  before insert or update on public.predictions
  for each row execute function public.force_row_updated_at();

-- -----------------------------------------------------------------------------
-- 4. special_predictions — RLS + updated_at server-side
-- -----------------------------------------------------------------------------

alter table public.special_predictions enable row level security;

drop policy if exists "special_predictions_select" on public.special_predictions;
create policy "special_predictions_select"
  on public.special_predictions
  for select
  to authenticated
  using (true);

drop policy if exists "special_predictions_insert" on public.special_predictions;
create policy "special_predictions_insert"
  on public.special_predictions
  for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and public.are_specials_editable()
  );

drop policy if exists "special_predictions_update" on public.special_predictions;
create policy "special_predictions_update"
  on public.special_predictions
  for update
  to authenticated
  using (user_id = auth.uid() and public.are_specials_editable())
  with check (user_id = auth.uid() and public.are_specials_editable());

drop policy if exists "special_predictions_no_delete" on public.special_predictions;
create policy "special_predictions_no_delete"
  on public.special_predictions
  for delete
  to authenticated
  using (false);

drop trigger if exists special_predictions_force_updated_at on public.special_predictions;
create trigger special_predictions_force_updated_at
  before insert or update on public.special_predictions
  for each row execute function public.force_row_updated_at();

-- -----------------------------------------------------------------------------
-- 5. match_results — leitura aberta, escrita só admin (cron usa service_role)
-- -----------------------------------------------------------------------------

alter table public.match_results enable row level security;

drop policy if exists "match_results_select" on public.match_results;
create policy "match_results_select"
  on public.match_results
  for select
  to authenticated
  using (true);

drop policy if exists "match_results_admin_insert" on public.match_results;
create policy "match_results_admin_insert"
  on public.match_results
  for insert
  to authenticated
  with check (public.is_bolao_admin());

drop policy if exists "match_results_admin_update" on public.match_results;
create policy "match_results_admin_update"
  on public.match_results
  for update
  to authenticated
  using (public.is_bolao_admin())
  with check (public.is_bolao_admin());

drop policy if exists "match_results_no_delete" on public.match_results;
create policy "match_results_no_delete"
  on public.match_results
  for delete
  to authenticated
  using (false);

-- -----------------------------------------------------------------------------
-- 6. special_results — leitura aberta, escrita só admin
-- -----------------------------------------------------------------------------

alter table public.special_results enable row level security;

drop policy if exists "special_results_select" on public.special_results;
create policy "special_results_select"
  on public.special_results
  for select
  to authenticated
  using (true);

drop policy if exists "special_results_admin_insert" on public.special_results;
create policy "special_results_admin_insert"
  on public.special_results
  for insert
  to authenticated
  with check (public.is_bolao_admin());

drop policy if exists "special_results_admin_update" on public.special_results;
create policy "special_results_admin_update"
  on public.special_results
  for update
  to authenticated
  using (public.is_bolao_admin())
  with check (public.is_bolao_admin());

drop policy if exists "special_results_no_delete" on public.special_results;
create policy "special_results_no_delete"
  on public.special_results
  for delete
  to authenticated
  using (false);

-- -----------------------------------------------------------------------------
-- 7. Auditoria (investigação de fraude)
-- -----------------------------------------------------------------------------

create table if not exists public.predictions_audit (
  id bigserial primary key,
  prediction_user_id uuid,
  match_id text,
  old_row jsonb,
  new_row jsonb,
  changed_at timestamptz not null default now(),
  auth_uid uuid default auth.uid(),
  auth_email text default auth.jwt() ->> 'email',
  db_role text default current_user
);

create or replace function public.audit_predictions()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.predictions_audit (
    prediction_user_id, match_id, old_row, new_row
  ) values (
    coalesce(new.user_id, old.user_id),
    coalesce(new.match_id, old.match_id),
    to_jsonb(old),
    to_jsonb(new)
  );
  return coalesce(new, old);
end;
$$;

drop trigger if exists predictions_audit_trg on public.predictions;
create trigger predictions_audit_trg
  after insert or update or delete on public.predictions
  for each row execute function public.audit_predictions();

create table if not exists public.match_results_audit (
  id bigserial primary key,
  match_id text,
  old_row jsonb,
  new_row jsonb,
  changed_at timestamptz not null default now(),
  auth_uid uuid default auth.uid(),
  auth_email text default auth.jwt() ->> 'email',
  db_role text default current_user
);

create or replace function public.audit_match_results()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.match_results_audit (
    match_id, old_row, new_row
  ) values (
    coalesce(new.match_id, old.match_id),
    to_jsonb(old),
    to_jsonb(new)
  );
  return coalesce(new, old);
end;
$$;

drop trigger if exists match_results_audit_trg on public.match_results;
create trigger match_results_audit_trg
  after insert or update or delete on public.match_results
  for each row execute function public.audit_match_results();

alter table public.predictions_audit enable row level security;
alter table public.match_results_audit enable row level security;

drop policy if exists "predictions_audit_admin_select" on public.predictions_audit;
create policy "predictions_audit_admin_select"
  on public.predictions_audit
  for select
  to authenticated
  using (public.is_bolao_admin());

drop policy if exists "match_results_audit_admin_select" on public.match_results_audit;
create policy "match_results_audit_admin_select"
  on public.match_results_audit
  for select
  to authenticated
  using (public.is_bolao_admin());

-- -----------------------------------------------------------------------------
-- Verificação e testes
-- -----------------------------------------------------------------------------
--
-- IMPORTANTE: o SQL Editor roda como role "postgres", que IGNORA RLS.
-- Por isso um INSERT direto no editor parece "Success" mesmo com proteção ativa.
--
-- 1) Confirmar que RLS está ligado:
--    select relname, relrowsecurity from pg_class
--    where relname in ('predictions', 'match_results', 'match_schedule');
--
-- 2) Confirmar policies:
--    select tablename, policyname, cmd from pg_policies
--    where schemaname = 'public' and tablename = 'predictions';
--
-- 3) Testar RLS simulando usuário autenticado (substitua o UUID):
--    begin;
--    select set_config(
--      'request.jwt.claims',
--      '{"sub":"<uuid-do-usuario>","email":"participante@email.com","role":"authenticated"}',
--      true
--    );
--    set local role authenticated;
--    insert into predictions (user_id, match_id, home_score, away_score)
--    values ('<uuid-do-usuario>', 'G1-01', 1, 0);
--    -- Esperado: ERROR new row violates row-level security policy
--    rollback;
--
-- 4) Teste real no browser:
--    - Abra o SITE DO BOLÃO logado (ex: /apostas) — NÃO o dashboard Supabase
--    - DevTools → Console → cole o bloco abaixo
--    - anon key: Network → request supabase.co → header "apikey"
--
--    (async () => {
--      function findSession() {
--        for (const store of [localStorage, sessionStorage]) {
--          for (const key of Object.keys(store)) {
--            if (!key.startsWith("sb-")) continue;
--            try {
--              const parsed = JSON.parse(store.getItem(key) ?? "");
--              const session = parsed?.currentSession ?? parsed;
--              if (session?.access_token && session?.user?.id) {
--                return { key, session };
--              }
--            } catch {}
--          }
--        }
--        return null;
--      }
--      const found = findSession();
--      if (!found) {
--        console.error("Sessão não encontrada. Abra o app logado (/apostas) nesta mesma aba.");
--        console.log("Chaves sb-*:", Object.keys(localStorage).filter((k) => k.startsWith("sb-")));
--        return;
--      }
--      const { key, session } = found;
--      const projectRef = key.replace(/^sb-/, "").replace(/-auth-token.*$/, "");
--      const url = \`https://\${projectRef}.supabase.co\`;
--      const anonKey = prompt("Cole a anon key (header apikey no Network)");
--      if (!anonKey) return;
--      const res = await fetch(\`\${url}/rest/v1/predictions?on_conflict=user_id,match_id\`, {
--        method: "POST",
--        headers: {
--          apikey: anonKey,
--          Authorization: \`Bearer \${session.access_token}\`,
--          "Content-Type": "application/json",
--          Prefer: "resolution=merge-duplicates",
--        },
--        body: JSON.stringify({
--          user_id: session.user.id,
--          match_id: "G1-01",
--          home_score: 1,
--          away_score: 0,
--        }),
--      });
--      console.log(res.status, await res.json());
--    })();
--    -- Esperado: 403 + code "42501" (row-level security)
-- =============================================================================
`;

const outPath = join(root, "supabase/security.sql");
writeFileSync(outPath, sql, "utf8");
console.log(`Wrote ${outPath} (${allRows.length} matches)`);
