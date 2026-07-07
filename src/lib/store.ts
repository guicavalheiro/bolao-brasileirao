import { dedupeByKey, supabase, fetchAllPages } from "@/lib/supabase";
import { assignCompetitionRanks, compareRankingByPointsAndExactHits, scoreMatchPrediction, scoreSpecialPrediction } from "@/lib/scoring";
import {
  MATCHES,
  TEAMS,
  WORLD_CUP_START_BR,
  canEditMatchBet,
  compareMatchIdsByKickoff,
  compareMatchIdsByKickoffDesc,
  type Stage,
} from "@/lib/data/matches";
import { buildMatchParticipantsMap } from "@/lib/data/knockout-resolve";

const ADMIN_EMAIL = "cavalheiro.dev@gmail.com";
const KNOCKOUT_PREVIEW_EMAILS = ["gui@gui.com"];

export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
  createdAt: string;
}

export interface Bet {
  userId: string;
  matchId: string;
  homeScore: number;
  awayScore: number;
  updatedAt: string;
}

export interface SpecialsSettings {
  enabled: boolean;
  deadlineBR: string;
}

export interface StageState {
  open: Record<string, boolean>;
  specials: SpecialsSettings;
  knockoutPublic: boolean;
}

let sessionUser: User | null = null;

function toAppUser(user: any): User {
  const email = user.email ?? "";

  return {
    id: user.id,
    name: user.user_metadata?.name ?? user.user_metadata?.username ?? email,
    email,
    isAdmin: email.toLowerCase() === ADMIN_EMAIL,
    createdAt: user.created_at,
  };
}

function notify() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("bolao:change"));
  }
}

export async function registerUser(name: string, email: string, password: string): Promise<User> {
  const emailLc = email.trim().toLowerCase();

  const { data, error } = await supabase.auth.signUp({
    email: emailLc,
    password,
    options: {
      emailRedirectTo: window.location.origin,
      data: {
        name: name.trim(),
      },
    },
  });

  if (error) throw new Error(error.message);
  if (!data.user) throw new Error("Erro ao criar usuário");

  sessionUser = toAppUser(data.user);

  await upsertCurrentProfile(sessionUser);

  notify();

  return sessionUser;
}

export async function loginUser(email: string, password: string): Promise<User> {
  const emailLc = email.trim().toLowerCase();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: emailLc,
    password,
  });

  if (error) throw new Error("E-mail ou senha incorretos");
  if (!data.user) throw new Error("Erro ao fazer login");

  sessionUser = toAppUser(data.user);

  // Não trava o login se o profile der problema
  upsertCurrentProfile(sessionUser).catch((err) => {
    console.warn("Could not upsert profile after login:", err);
  });

  notify();

  return sessionUser;
}

export async function logoutUser() {
  sessionUser = null;

  try {
    await supabase.auth.signOut();
  } catch (error) {
    console.error("Erro no Supabase signOut:", error);
  }

  if (typeof window !== "undefined") {
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("sb-")) {
        localStorage.removeItem(key);
      }
    });
  }

  notify();
}

export async function loadCurrentUser(): Promise<User | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  sessionUser = user ? toAppUser(user) : null;

  if (sessionUser) {
    upsertCurrentProfile(sessionUser).catch((err) => {
      console.warn("Could not upsert profile on load:", err);
    });
  }

  return sessionUser;
}

export function currentUser(): User | null {
  return sessionUser;
}

export function subscribe(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const handler = () => cb();

  window.addEventListener("bolao:change", handler);

  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    sessionUser = session?.user ? toAppUser(session.user) : null;

    cb();
  });

  return () => {
    window.removeEventListener("bolao:change", handler);
    data.subscription.unsubscribe();
  };
}

async function upsertCurrentProfile(user: User) {
  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      is_admin: user.isAdmin,
      created_at: user.createdAt,
    },
    {
      onConflict: "id",
    },
  );

  if (error) {
    console.warn("Could not upsert profile:", error.message);
  }
}

const STAGE_KEY = "bolao_stage_state";

let cachedStageState: StageState | null = null;
let bolaoSettingsLoaded = false;

const DEFAULT_SPECIALS: SpecialsSettings = {
  enabled: true,
  deadlineBR: WORLD_CUP_START_BR,
};

const DEFAULT_STAGE_OPEN: Record<Stage, boolean> = {
  group: true,
  r32: false,
  r16: false,
  qf: false,
  sf: false,
  third: false,
  final: false,
};

const LEGACY_STAGE_KEYS: Record<string, Stage> = {
  groups: "group",
  round32: "r32",
  round16: "r16",
  quarterfinals: "qf",
  semifinals: "sf",
};

function normalizeStageOpen(raw: Record<string, boolean>): Record<Stage, boolean> {
  const result = { ...DEFAULT_STAGE_OPEN };

  for (const [key, value] of Object.entries(raw)) {
    const stageId = LEGACY_STAGE_KEYS[key] ?? key;

    if (stageId in DEFAULT_STAGE_OPEN) {
      result[stageId as Stage] = value;
    }
  }

  return result;
}

function normalizeSpecials(raw: Partial<SpecialsSettings> | undefined): SpecialsSettings {
  return {
    enabled: raw?.enabled ?? DEFAULT_SPECIALS.enabled,
    deadlineBR: raw?.deadlineBR ?? DEFAULT_SPECIALS.deadlineBR,
  };
}

function getDefaultStageState(): StageState {
  return {
    open: { ...DEFAULT_STAGE_OPEN },
    specials: { ...DEFAULT_SPECIALS },
    knockoutPublic: false,
  };
}

function stateFromRow(row: {
  stage_open: Record<string, boolean>;
  specials_enabled: boolean;
  specials_deadline_br: string;
  knockout_public?: boolean | null;
}): StageState {
  return {
    open: normalizeStageOpen(row.stage_open ?? {}),
    specials: normalizeSpecials({
      enabled: row.specials_enabled,
      deadlineBR: row.specials_deadline_br,
    }),
    knockoutPublic: row.knockout_public ?? false,
  };
}

function readLegacyLocalStageState(): StageState | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(STAGE_KEY);

  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<StageState>;

    return {
      open: normalizeStageOpen(parsed.open ?? {}),
      specials: normalizeSpecials(parsed.specials),
    };
  } catch {
    return null;
  }
}

async function fetchBolaoSettingsFromSupabase(): Promise<StageState> {
  const { data, error } = await supabase
    .from("bolao_settings")
    .select("stage_open, specials_enabled, specials_deadline_br, knockout_public")
    .eq("id", 1)
    .maybeSingle();

  if (error) throw error;

  if (!data) return getDefaultStageState();

  return stateFromRow(data);
}

async function persistBolaoSettings(state: StageState): Promise<void> {
  return enqueueBolaoSettingsPatch(() => state);
}

let bolaoSettingsWriteQueue: Promise<void> = Promise.resolve();

function enqueueBolaoSettingsPatch(
  patch: (current: StageState) => StageState,
): Promise<void> {
  bolaoSettingsWriteQueue = bolaoSettingsWriteQueue
    .then(async () => {
      const latest = await fetchBolaoSettingsFromSupabase();
      const next = patch(latest);
      const row = {
        id: 1,
        stage_open: next.open,
        specials_enabled: next.specials.enabled,
        specials_deadline_br: next.specials.deadlineBR,
        knockout_public: next.knockoutPublic,
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase.from("bolao_settings").upsert(row, { onConflict: "id" });

      if (error) throw error;

      cachedStageState = next;
      bolaoSettingsLoaded = true;
      notify();
    })
    .catch((error) => {
      notify();
      throw error;
    });

  return bolaoSettingsWriteQueue;
}

export function isBolaoSettingsLoaded(): boolean {
  return bolaoSettingsLoaded;
}

export async function refreshBolaoSettings(): Promise<StageState> {
  const state = await fetchBolaoSettingsFromSupabase();

  cachedStageState = state;
  bolaoSettingsLoaded = true;
  notify();

  return state;
}

/** Carrega configurações do Supabase (todos os usuários). Migra localStorage do admin uma vez. */
export async function initBolaoSettings(): Promise<StageState> {
  const legacy = readLegacyLocalStageState();

  if (legacy && sessionUser?.isAdmin) {
    try {
      await persistBolaoSettings(legacy);
      localStorage.removeItem(STAGE_KEY);
    } catch (error) {
      console.warn("Não foi possível migrar bolao_settings do localStorage:", error);
    }
  }

  return refreshBolaoSettings();
}

export function subscribeBolaoSettingsRealtime(onUpdated: () => void) {
  const channel = supabase
    .channel("bolao_settings_changes")
    .on(
      "postgres_changes",
      { event: "UPDATE", schema: "public", table: "bolao_settings" },
      () => {
        refreshBolaoSettings()
          .then(() => onUpdated())
          .catch((error) => console.error("Erro ao atualizar bolao_settings:", error));
      },
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}

export function isStageOpen(stageId: Stage): boolean {
  return getStageState().open[stageId] ?? false;
}

export function isKnockoutPublic(): boolean {
  return getStageState().knockoutPublic;
}

export function isKnockoutPreviewUser(user: User | null | undefined): boolean {
  if (!user) return false;
  if (user.isAdmin) return true;
  return KNOCKOUT_PREVIEW_EMAILS.includes(user.email.toLowerCase());
}

export function canUserAccessKnockout(user: User | null | undefined): boolean {
  return isKnockoutPublic() || isKnockoutPreviewUser(user);
}

export function isStageVisibleToUser(user: User | null | undefined, stageId: Stage): boolean {
  if (!isStageOpen(stageId)) return false;
  if (stageId === "group") return true;
  return canUserAccessKnockout(user);
}

export function isSpecialsOpen(): boolean {
  return getStageState().specials.enabled;
}

export function canEditSpecialPredictions(at = Date.now()): boolean {
  const { enabled, deadlineBR } = getStageState().specials;

  if (!enabled) return false;

  return at < new Date(deadlineBR).getTime();
}

export function getSpecialsSettings(): SpecialsSettings {
  return getStageState().specials;
}

export function specialsDeadlineToDatetimeLocal(deadlineBR: string): string {
  return deadlineBR.slice(0, 16);
}

export function datetimeLocalToSpecialsDeadline(value: string): string {
  if (value.length === 16) return `${value}:00-03:00`;

  return value;
}

export function getStageState(): StageState {
  if (!bolaoSettingsLoaded) {
    return getDefaultStageState();
  }

  return cachedStageState ?? getDefaultStageState();
}

export async function setStageOpen(stageId: string, open: boolean) {
  await enqueueBolaoSettingsPatch((current) => ({
    ...current,
    open: {
      ...current.open,
      [stageId]: open,
    },
  }));
}

export async function setSpecialsEnabled(enabled: boolean) {
  await enqueueBolaoSettingsPatch((current) => ({
    ...current,
    specials: { ...current.specials, enabled },
  }));
}

export async function setSpecialsDeadline(deadlineBR: string) {
  await enqueueBolaoSettingsPatch((current) => ({
    ...current,
    specials: { ...current.specials, deadlineBR },
  }));
}

export async function setKnockoutPublic(publicKnockout: boolean) {
  await enqueueBolaoSettingsPatch((current) => ({
    ...current,
    knockoutPublic: publicKnockout,
  }));
}

export async function saveBet(bet: Bet) {
  console.log("Entrou no saveBet:", bet);

  const match = MATCHES.find((m) => m.id === bet.matchId);

  if (
    !match ||
    !isStageVisibleToUser(sessionUser, match.stage) ||
    !canEditMatchBet(match)
  ) {
    throw new Error("Prazo para apostar neste jogo encerrou.");
  }

  const { error } = await supabase.from("predictions").upsert(
    {
      user_id: bet.userId,
      match_id: bet.matchId,
      home_score: bet.homeScore,
      away_score: bet.awayScore,
      updated_at: bet.updatedAt,
    },
    {
      onConflict: "user_id,match_id",
    },
  );

  console.log("Resposta Supabase saveBet:", {
    error,
  });

  if (error) {
    console.error("Erro Supabase saveBet:", error);
    if (error.code === "42501") {
      throw new Error(
        "Aposta recusada pelo servidor (RLS). Confira no Supabase: match_schedule atualizado, fase r32 aberta, mata-mata público ligado, e security.sql executado no SQL Editor.",
      );
    }
    throw error;
  }

  notify();
}

export async function getUserBets(userId: string): Promise<Record<string, Bet>> {
  const { data, error } = await supabase.from("predictions").select("*").eq("user_id", userId);

  if (error) throw error;

  return Object.fromEntries(
    (data ?? []).map((b) => [
      b.match_id,
      {
        userId: b.user_id,
        matchId: b.match_id,
        homeScore: b.home_score,
        awayScore: b.away_score,
        updatedAt: b.updated_at,
      },
    ]),
  );
}

export async function getUserBet(userId: string, matchId: string): Promise<Bet | null> {
  const { data, error } = await supabase
    .from("predictions")
    .select("*")
    .eq("user_id", userId)
    .eq("match_id", matchId)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    userId: data.user_id,
    matchId: data.match_id,
    homeScore: data.home_score,
    awayScore: data.away_score,
    updatedAt: data.updated_at,
  };
}

export async function getBets(): Promise<Bet[]> {
  const data = dedupeByKey(
    await fetchAllPages<any>((from, to) =>
      supabase
        .from("predictions")
        .select("*")
        .order("updated_at", { ascending: true })
        .order("id", { ascending: true })
        .range(from, to),
    ),
    (b) => b.id,
  );

  return data.map((b) => ({
    userId: b.user_id,
    matchId: b.match_id,
    homeScore: b.home_score,
    awayScore: b.away_score,
    updatedAt: b.updated_at,
  }));
}

export async function getUsers(): Promise<User[]> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw error;

  return (data ?? []).map((u) => ({
    id: u.id,
    name: u.name ?? u.email,
    email: u.email,
    isAdmin: u.is_admin,
    createdAt: u.created_at,
  }));
}

export function betsToCSV(bets: Bet[], users: User[]) {
  const header = [
    "user_id",
    "user_name",
    "email",
    "match_id",
    "home_score",
    "away_score",
    "updated_at",
  ];

  const rows = bets.map((b) => {
    const user = users.find((u) => u.id === b.userId);

    return [
      b.userId,
      user?.name ?? "",
      user?.email ?? "",
      b.matchId,
      b.homeScore,
      b.awayScore,
      b.updatedAt,
    ];
  });

  return [header, ...rows]
    .map((row) => row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(","))
    .join("\n");
}

export function downloadCSV(filename: string, csv: string) {
  const blob = new Blob([csv], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

export function clearBets() {
  console.warn("clearBets is disabled because bets are stored in Supabase.");
}

export interface SpecialPrediction {
  userId: string;
  category: string;
  prediction: string;
  updatedAt: string;
}

export async function saveSpecialPrediction(item: SpecialPrediction) {
  if (!canEditSpecialPredictions()) {
    throw new Error("As apostas especiais estão encerradas ou desativadas.");
  }

  const { error } = await supabase.from("special_predictions").upsert(
    {
      user_id: item.userId,
      category: item.category,
      prediction: item.prediction,
      updated_at: item.updatedAt,
    },
    {
      onConflict: "user_id,category",
    },
  );

  if (error) throw error;

  notify();
}

export async function getUserSpecialPredictions(
  userId: string,
): Promise<Record<string, SpecialPrediction>> {
  const { data, error } = await supabase
    .from("special_predictions")
    .select("*")
    .eq("user_id", userId);

  if (error) throw error;

  return Object.fromEntries(
    (data ?? []).map((item) => [
      item.category,
      {
        userId: item.user_id,
        category: item.category,
        prediction: item.prediction,
        updatedAt: item.updated_at,
      },
    ]),
  );
}

export async function forgotPassword(email: string) {
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
}

export async function updateUserName(name: string): Promise<User> {
  const trimmed = name.trim();

  if (trimmed.length < 2) {
    throw new Error("Informe um nome com pelo menos 2 caracteres");
  }

  const { data, error } = await supabase.auth.updateUser({
    data: { name: trimmed },
  });

  if (error) throw new Error(error.message);
  if (!data.user) throw new Error("Erro ao atualizar nome");

  sessionUser = toAppUser(data.user);

  await upsertCurrentProfile(sessionUser);

  notify();

  return sessionUser;
}

/* ===========================
   GROUPS
=========================== */

export interface Group {
  id: string;
  name: string;
  description?: string;
  ownerId: string;
  createdAt: string;
  enableSpecialPredictions: boolean;
}

export async function createGroup(ownerId: string, name: string, description = "") {
  const { data, error } = await supabase
    .from("groups")
    .insert({
      owner_id: ownerId,
      name,
      description,
    })
    .select()
    .single();

  if (error) throw error;

  // dono entra automaticamente
  await supabase.from("group_members").insert({
    group_id: data.id,
    user_id: ownerId,
    role: "owner",
  });

  notify();

  return data;
}

export async function getGroups(): Promise<Group[]> {
  const { data, error } = await supabase.from("groups").select("*").order("created_at");

  if (error) throw error;

  return (data ?? []).map((g) => ({
    id: g.id,
    name: g.name,
    description: g.description,
    ownerId: g.owner_id,
    createdAt: g.created_at,
    enableSpecialPredictions: g.enable_special_predictions,
  }));
}

export async function getUserGroups(userId: string) {
  const { data, error } = await supabase
    .from("group_members")
    .select(
      `
        role,
        groups(*)
      `,
    )
    .eq("user_id", userId);

  if (error) throw error;

  return data;
}

export async function getMemberGroups(userId: string): Promise<Group[]> {
  const rows = await getUserGroups(userId);

  type GroupRow = {
    id: string;
    name: string;
    description?: string;
    owner_id: string;
    created_at: string;
    enable_special_predictions: boolean;
  };

  return (rows ?? [])
    .map((row) => row.groups as GroupRow | null)
    .filter((group): group is GroupRow => group != null)
    .map((g) => ({
      id: g.id,
      name: g.name,
      description: g.description,
      ownerId: g.owner_id,
      createdAt: g.created_at,
      enableSpecialPredictions: g.enable_special_predictions,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" }));
}

export async function getAccessibleGroups(userId: string, isAdmin: boolean): Promise<Group[]> {
  if (isAdmin) {
    const groups = await getGroups();
    return groups.sort((a, b) => a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" }));
  }

  return getMemberGroups(userId);
}

export async function requestJoinGroup(groupId: string, userId: string) {
  const { error } = await supabase.from("group_join_requests").insert({
    group_id: groupId,
    user_id: userId,
  });

  if (error) throw error;

  notify();
}

export async function getPendingRequestsForOwner(ownerId: string) {
  const { data: ownerGroups, error: groupsError } = await supabase
    .from("groups")
    .select("id,name")
    .eq("owner_id", ownerId);

  if (groupsError) throw groupsError;

  const groupIds = (ownerGroups ?? []).map((group) => group.id);

  if (groupIds.length === 0) return [];

  const { data: requests, error: requestsError } = await supabase
    .from("group_join_requests")
    .select("*")
    .in("group_id", groupIds)
    .eq("status", "pending");

  if (requestsError) throw requestsError;

  const userIds = [...new Set((requests ?? []).map((req) => req.user_id))];

  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id,name,email")
    .in("id", userIds);

  if (profilesError) throw profilesError;

  return (requests ?? []).map((req) => ({
    ...req,
    profile: profiles?.find((profile) => profile.id === req.user_id),
    group: ownerGroups?.find((group) => group.id === req.group_id),
  }));
}
export async function approveJoinRequest(requestId: number, groupId: string, userId: string) {
  const { error } = await supabase.from("group_members").insert({
    group_id: groupId,
    user_id: userId,
    role: "member",
  });

  if (error) throw error;

  await supabase
    .from("group_join_requests")
    .update({
      status: "approved",
    })
    .eq("id", requestId);

  notify();
}

export async function rejectJoinRequest(requestId: number) {
  await supabase
    .from("group_join_requests")
    .update({
      status: "rejected",
    })
    .eq("id", requestId);

  notify();
}

export async function getUserJoinRequests(userId: string) {
  const { data, error } = await supabase
    .from("group_join_requests")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "pending");

  if (error) throw error;

  return data ?? [];
}

export async function getGroupById(groupId: string): Promise<Group | null> {
  const { data, error } = await supabase.from("groups").select("*").eq("id", groupId).maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    id: data.id,
    name: data.name,
    description: data.description,
    ownerId: data.owner_id,
    createdAt: data.created_at,
    enableSpecialPredictions: data.enable_special_predictions,
  };
}

export async function updateGroupSpecialPredictions(groupId: string, enabled: boolean) {
  const { error } = await supabase
    .from("groups")
    .update({
      enable_special_predictions: enabled,
    })
    .eq("id", groupId);

  if (error) throw error;

  notify();
}

export async function leaveGroup(groupId: string, userId: string): Promise<void> {
  const group = await getGroupById(groupId);

  if (!group) throw new Error("Grupo não encontrado");

  if (group.ownerId === userId) {
    throw new Error("O dono do grupo não pode sair. Transfira a posse ou exclua o grupo.");
  }

  const { error } = await supabase
    .from("group_members")
    .delete()
    .eq("group_id", groupId)
    .eq("user_id", userId);

  if (error) throw error;

  notify();
}

export async function getGroupMembers(groupId: string) {
  const { data: members, error: membersError } = await supabase
    .from("group_members")
    .select("*")
    .eq("group_id", groupId);

  if (membersError) throw membersError;

  const userIds = [...new Set((members ?? []).map((m) => m.user_id))];

  if (userIds.length === 0) return [];

  const { data: profiles, error: profilesError } = await supabase
    .from("profiles")
    .select("id,name,email")
    .in("id", userIds);

  if (profilesError) throw profilesError;

  return (members ?? []).map((member) => ({
    ...member,
    profile: profiles?.find((profile) => profile.id === member.user_id),
  }));
}

export async function getGroupRanking(groupId: string) {
  const members = dedupeByKey(await getGroupMembers(groupId), (m) => m.user_id);

  const group = await getGroupById(groupId);

  const specialEnabled = (group?.enableSpecialPredictions ?? true) && isSpecialsOpen();

  const userIds = members.map((m) => m.user_id);

  const [predictions, results, specialPredictions, specialResults] = await Promise.all([
    userIds.length
      ? dedupeByKey(
          await fetchAllPages<any>((from, to) =>
            supabase
              .from("predictions")
              .select("*")
              .in("user_id", userIds)
              .order("id", { ascending: true })
              .range(from, to),
          ),
          (p) => p.id,
        )
      : Promise.resolve([]),
    getMatchResults(),
    userIds.length
      ? dedupeByKey(
          await fetchAllPages<any>((from, to) =>
            supabase
              .from("special_predictions")
              .select("*")
              .in("user_id", userIds)
              .order("id", { ascending: true })
              .range(from, to),
          ),
          (p) => `${p.user_id}:${p.category}`,
        )
      : Promise.resolve([]),
    getSpecialResults(),
  ]);

  const resultsMap = Object.fromEntries(
    (results ?? []).map((r) => [
      r.match_id,
      {
        home_score: r.home_score,
        away_score: r.away_score,
        status: r.status ?? null,
        live_minute: r.live_minute ?? null,
        winner_key: r.winner_key ?? null,
      },
    ]),
  );

  const matchParticipants = buildMatchParticipantsMap(resultsMap);

  const ranking = members.map((member) => {
    let points = 0;
    let specialPoints = 0;
    let exactHits = 0;
    let correctHits = 0;
    let misses = 0;

    const breakdown: any[] = [];

    predictions
      ?.filter((p) => p.user_id === member.user_id)

      .forEach((pred) => {
        const result = results?.find((r) => r.match_id === pred.match_id);

        if (!result) return;

        const match = MATCHES.find((m) => m.id === pred.match_id);
        const participants = matchParticipants.get(pred.match_id);

        const scored = scoreMatchPrediction(
          pred.home_score,
          pred.away_score,
          result.home_score,
          result.away_score,
          match?.stage ?? "group",
        );

        points += scored.points;

        if (scored.exact) exactHits++;
        else if (scored.correct) correctHits++;
        else misses++;

        breakdown.push({
          matchId: pred.match_id,

          stage: match?.stage,

          home: participants?.home ?? null,

          away: participants?.away ?? null,

          predicted: `${pred.home_score}x${pred.away_score}`,

          official: `${result.home_score}x${result.away_score}`,

          points: scored.points,

          reason: scored.exact
            ? "Placar exato"
            : scored.correct
              ? "Resultado correto"
              : "Errou",

          type: "match",
        });
      });

    if (specialEnabled) {
      specialPredictions

        ?.filter(
          (s) =>
            s.user_id === member.user_id &&
            s.category !== "surprise_team" &&
            s.category !== "best_young_player",
        )

        .forEach((pred) => {
          const result = specialResults?.find((r) => r.category === pred.category);

          if (!result) return;

          const gained = scoreSpecialPrediction(pred.category, pred.prediction, result.result);

          specialPoints += gained;

          breakdown.push({
            matchId: `Especial`,

            predicted: pred.prediction,

            official: result.result,

            points: gained,

            reason: pred.category,
          });
        });
    }
    return {
      ...member,

      points: points + specialPoints,

      normalPoints: points,

      specialPoints,

      exactHits,

      correctHits,

      misses,

      breakdown: breakdown.sort((a, b) => compareMatchIdsByKickoffDesc(a.matchId, b.matchId)),
    };
  });

  return assignCompetitionRanks(ranking.sort(compareRankingByPointsAndExactHits));
}

export interface MatchResult {
  match_id: string;
  home_score: number;
  away_score: number;
  status?: string | null;
  live_minute?: number | null;
  winner_key?: string | null;
  synced_at?: string | null;
}

export async function getMatchResults(): Promise<MatchResult[]> {
  const { data, error } = await supabase.from("match_results").select("*");

  if (error) throw error;

  return (data ?? []) as MatchResult[];
}

export async function saveMatchResult(
  matchId: string,
  home: number,
  away: number,
  meta?: { status?: string | null; liveMinute?: number | null; winnerKey?: string | null },
) {
  const row: Record<string, unknown> = {
    match_id: matchId,
    home_score: home,
    away_score: away,
  };

  if (meta?.status !== undefined) row.status = meta.status;
  if (meta?.liveMinute !== undefined) row.live_minute = meta.liveMinute;
  if (meta?.winnerKey !== undefined) row.winner_key = meta.winnerKey;

  const { error } = await supabase.from("match_results").upsert(row, {
    onConflict: "match_id",
  });

  if (error) {
    const basic: Record<string, unknown> = {
      match_id: matchId,
      home_score: home,
      away_score: away,
    };
    const { error: basicError } = await supabase.from("match_results").upsert(basic, {
      onConflict: "match_id",
    });

    if (basicError) throw basicError;
  }

  notify();
}

export async function getSpecialResults() {
  const { data, error } = await supabase.from("special_results").select("*");

  if (error) throw error;

  return data ?? [];
}

export async function saveSpecialResult(category: string, result: string) {
  const { error } = await supabase
    .from("special_results")
    .upsert({ category, result }, { onConflict: "category" });

  if (error) throw error;
}
