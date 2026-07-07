-- Adiciona vencedor do mata-mata (prorrogação/pênaltis) quando o placar do tempo regulamentar empata.
-- Execute no Supabase SQL Editor.

alter table public.match_results
  add column if not exists winner_key text;

comment on column public.match_results.winner_key is
  'Chave interna do time vencedor em jogos de mata-mata decididos após empate no tempo regulamentar.';

-- Backfill dos 16-avos já decididos após empate/prorrogação (jul/2026).
update public.match_results set winner_key = 'Paraguay' where match_id = 'R32-02' and home_score = away_score and winner_key is null;
update public.match_results set winner_key = 'Morocco' where match_id = 'R32-03' and home_score = away_score and winner_key is null;
update public.match_results set winner_key = 'Belgium' where match_id = 'R32-06' and home_score = away_score and winner_key is null;
update public.match_results set winner_key = 'Egypt' where match_id = 'R32-15' and home_score = away_score and winner_key is null;
update public.match_results
set home_score = 2, away_score = 2, winner_key = 'Argentina'
where match_id = 'R32-14';
update public.match_results
set home_score = 2, away_score = 2, winner_key = 'Belgium'
where match_id = 'R32-06';