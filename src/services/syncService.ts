import { UserMasteryState } from '../data/types';

export interface SyncStatus {
  account: string; // Current cloud sync room ID (kept named `account` for compatibility)
  autoSyncEnabled: boolean;
  isSyncing: boolean;
  lastSyncedAt: number | null;
  statusText: string;
}

export interface CloudSyncResult {
  ok: boolean;
  found?: boolean;
  syncId?: string;
  state?: Partial<UserMasteryState>;
  updatedAt?: number;
  error?: string;
}

type SyncListener = (status: SyncStatus) => void;

const SYNC_API_BASE = 'https://api.restful-api.dev/objects';
const SYNC_OBJECT_NAME = 'if-study-console-nwafu';
const SYNC_CODE_PREFIX = 'IF3:';
const REQUEST_TIMEOUT_MS = 12000;

function hasLocalStorage(): boolean {
  return typeof localStorage !== 'undefined' && typeof localStorage.getItem === 'function';
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64 = typeof btoa === 'function' ? btoa(binary) : '';
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(input: string): Uint8Array {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + '='.repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function sanitizeNumberArray(raw: unknown): number[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(Number).filter((n) => Number.isFinite(n));
}

function sanitizeChoiceMap(raw: unknown): Record<number, 'A' | 'B' | 'C' | 'D'> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<number, 'A' | 'B' | 'C' | 'D'> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const id = Number(k);
    if (Number.isFinite(id) && (v === 'A' || v === 'B' || v === 'C' || v === 'D')) {
      out[id] = v;
    }
  }
  return out;
}

function sanitizeWrongCounts(raw: unknown): Record<number, number> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: Record<number, number> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    const id = Number(k);
    const count = Number(v);
    if (Number.isFinite(id) && Number.isFinite(count) && count > 0) {
      out[id] = Math.floor(count);
    }
  }
  return out;
}

function compactState(state: UserMasteryState): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (state.memorized?.length) out.m = state.memorized;
  if (state.starred?.length) out.s = state.starred;
  if (state.homeworkCompleted?.length) out.h = state.homeworkCompleted;
  if (state.termMemorized?.length) out.tm = state.termMemorized;
  if (state.termStarred?.length) out.ts = state.termStarred;
  if (state.choiceMemorized?.length) out.cm = state.choiceMemorized;
  if (state.choiceStarred?.length) out.cs = state.choiceStarred;
  if (state.calcMemorized?.length) out.km = state.calcMemorized;
  if (state.calcStarred?.length) out.ks = state.calcStarred;
  if (state.fillMemorized?.length) out.fm = state.fillMemorized;
  if (state.fillStarred?.length) out.fs = state.fillStarred;
  if (state.shortMemorized?.length) out.sm = state.shortMemorized;
  if (state.shortStarred?.length) out.ss = state.shortStarred;
  if (state.essayMemorized?.length) out.em = state.essayMemorized;
  if (state.essayStarred?.length) out.es = state.essayStarred;

  if (state.practiceChoiceAnswers && Object.keys(state.practiceChoiceAnswers).length > 0) {
    out.pa = state.practiceChoiceAnswers;
  }
  if (state.practiceChoiceWrongCounts && Object.keys(state.practiceChoiceWrongCounts).length > 0) {
    out.pw = state.practiceChoiceWrongCounts;
  }

  const att = state.practiceAttempted;
  if (att) {
    const compactAtt: Record<string, number[]> = {};
    if (att.terms?.length) compactAtt.t = att.terms;
    if (att.fill?.length) compactAtt.f = att.fill;
    if (att.choice?.length) compactAtt.c = att.choice;
    if (att.calc?.length) compactAtt.k = att.calc;
    if (att.short?.length) compactAtt.s = att.short;
    if (att.essay?.length) compactAtt.e = att.essay;
    if (Object.keys(compactAtt).length > 0) out.at = compactAtt;
  }

  if (state.examHistory?.length) out.eh = state.examHistory;
  return out;
}

function expandCompactState(obj: Record<string, unknown>): UserMasteryState {
  const att = (obj.at && typeof obj.at === 'object' ? obj.at : {}) as Record<string, unknown>;
  return {
    memorized: sanitizeNumberArray(obj.m),
    starred: sanitizeNumberArray(obj.s),
    homeworkCompleted: sanitizeNumberArray(obj.h),
    termMemorized: sanitizeNumberArray(obj.tm),
    termStarred: sanitizeNumberArray(obj.ts),
    choiceMemorized: sanitizeNumberArray(obj.cm),
    choiceStarred: sanitizeNumberArray(obj.cs),
    calcMemorized: sanitizeNumberArray(obj.km),
    calcStarred: sanitizeNumberArray(obj.ks),
    fillMemorized: sanitizeNumberArray(obj.fm),
    fillStarred: sanitizeNumberArray(obj.fs),
    shortMemorized: sanitizeNumberArray(obj.sm),
    shortStarred: sanitizeNumberArray(obj.ss),
    essayMemorized: sanitizeNumberArray(obj.em),
    essayStarred: sanitizeNumberArray(obj.es),
    practiceChoiceAnswers: sanitizeChoiceMap(obj.pa),
    practiceChoiceWrongCounts: sanitizeWrongCounts(obj.pw),
    practiceAttempted: {
      terms: sanitizeNumberArray(att.t),
      fill: sanitizeNumberArray(att.f),
      choice: sanitizeNumberArray(att.c),
      calc: sanitizeNumberArray(att.k),
      short: sanitizeNumberArray(att.s),
      essay: sanitizeNumberArray(att.e),
    },
    examHistory: Array.isArray(obj.eh) ? (obj.eh as UserMasteryState['examHistory']) : [],
  };
}

function normalizeFullState(raw: Partial<UserMasteryState>): UserMasteryState {
  const att = raw.practiceAttempted;
  return {
    memorized: sanitizeNumberArray(raw.memorized),
    starred: sanitizeNumberArray(raw.starred),
    homeworkCompleted: sanitizeNumberArray(raw.homeworkCompleted),
    termMemorized: sanitizeNumberArray(raw.termMemorized),
    termStarred: sanitizeNumberArray(raw.termStarred),
    choiceMemorized: sanitizeNumberArray(raw.choiceMemorized),
    choiceStarred: sanitizeNumberArray(raw.choiceStarred),
    calcMemorized: sanitizeNumberArray(raw.calcMemorized),
    calcStarred: sanitizeNumberArray(raw.calcStarred),
    fillMemorized: sanitizeNumberArray(raw.fillMemorized),
    fillStarred: sanitizeNumberArray(raw.fillStarred),
    shortMemorized: sanitizeNumberArray(raw.shortMemorized),
    shortStarred: sanitizeNumberArray(raw.shortStarred),
    essayMemorized: sanitizeNumberArray(raw.essayMemorized),
    essayStarred: sanitizeNumberArray(raw.essayStarred),
    practiceChoiceAnswers: sanitizeChoiceMap(raw.practiceChoiceAnswers),
    practiceChoiceWrongCounts: sanitizeWrongCounts(raw.practiceChoiceWrongCounts),
    practiceAttempted: {
      terms: sanitizeNumberArray(att?.terms),
      fill: sanitizeNumberArray(att?.fill),
      choice: sanitizeNumberArray(att?.choice),
      calc: sanitizeNumberArray(att?.calc),
      short: sanitizeNumberArray(att?.short),
      essay: sanitizeNumberArray(att?.essay),
    },
    examHistory: Array.isArray(raw.examHistory) ? raw.examHistory : [],
  };
}

/** Encode mastery state into a compact portable offline sync code (IF3:<base64url>). */
export function encodeSyncCode(state: UserMasteryState): string {
  const json = JSON.stringify(compactState(state));
  const bytes = new TextEncoder().encode(json);
  return `${SYNC_CODE_PREFIX}${bytesToBase64Url(bytes)}`;
}

/** Decode an IF3:<base64url> sync code (or raw JSON fallback) into a normalized UserMasteryState. */
export function decodeSyncCode(input: string): UserMasteryState | null {
  const trimmed = (input || '').trim();
  if (!trimmed) return null;
  try {
    if (trimmed.startsWith(SYNC_CODE_PREFIX)) {
      const payload = trimmed.slice(SYNC_CODE_PREFIX.length).trim();
      const bytes = base64UrlToBytes(payload);
      const json = new TextDecoder().decode(bytes);
      const parsed = JSON.parse(json);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      return expandCompactState(parsed as Record<string, unknown>);
    }
    if (trimmed.startsWith('{')) {
      const parsed = JSON.parse(trimmed);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      const candidate = (parsed as { data?: unknown }).data ?? parsed;
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) return null;
      return normalizeFullState(candidate as Partial<UserMasteryState>);
    }
    return null;
  } catch {
    return null;
  }
}

export function computeStateDigest(state: UserMasteryState): string {
  return JSON.stringify(compactState(state));
}

async function fetchWithTimeout(url: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function formatSyncError(err: unknown, fallback: string): string {
  if (err && typeof err === 'object') {
    const e = err as { name?: string; message?: string };
    if (e.name === 'AbortError') return '连接云端超时，请稍后重试';
    if (e.message) return e.message;
  }
  return fallback;
}

class CloudSyncManager {
  private roomIdKey = 'if_sync_room_id';
  private autoSyncKey = 'if_auto_sync_enabled';
  private lastSyncedKey = 'if_last_synced_time';
  private channel: BroadcastChannel | null = null;
  private debounceTimer: ReturnType<typeof setTimeout> | null = null;
  private listeners: Set<SyncListener> = new Set();
  private isSyncing = false;
  private lastSyncedDigest = '';
  private onExternalUpdate: ((state: Partial<UserMasteryState>) => void) | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        this.channel = new BroadcastChannel('if_study_sync_channel');
        this.channel.onmessage = (e) => {
          if (e.data?.type === 'STATE_UPDATE' && e.data?.state) {
            const incoming = e.data.state as UserMasteryState;
            this.lastSyncedDigest = computeStateDigest(incoming);
            this.onExternalUpdate?.(incoming);
            this.emitStatus('已与同设备其他标签页同步');
          }
        };
      } catch (err) {
        console.warn('BroadcastChannel error', err);
      }
    }
  }

  public registerExternalUpdateHandler(fn: (state: Partial<UserMasteryState>) => void) {
    this.onExternalUpdate = fn;
  }

  public subscribe(fn: SyncListener): () => void {
    this.listeners.add(fn);
    fn(this.getStatus());
    return () => this.listeners.delete(fn);
  }

  public getStatus(): SyncStatus {
    const id = this.getSyncId();
    return {
      account: id,
      autoSyncEnabled: this.isAutoSyncEnabled(),
      isSyncing: this.isSyncing,
      lastSyncedAt: this.getLastSyncedAt(),
      statusText: this.isSyncing ? '正在同步中...' : id ? '云端已连接' : '未绑定云端同步码',
    };
  }

  private emitStatus(text?: string) {
    const s = this.getStatus();
    if (text) s.statusText = text;
    this.listeners.forEach((fn) => fn(s));
  }

  public getSyncId(): string {
    if (!hasLocalStorage()) return '';
    return (localStorage.getItem(this.roomIdKey) || '').trim();
  }

  public setSyncId(id: string) {
    const trimmed = id.trim();
    if (hasLocalStorage()) {
      if (trimmed) {
        localStorage.setItem(this.roomIdKey, trimmed);
      } else {
        localStorage.removeItem(this.roomIdKey);
        localStorage.removeItem(this.lastSyncedKey);
      }
    }
    if (!trimmed) {
      if (this.debounceTimer) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = null;
      }
      this.lastSyncedDigest = '';
    }
    this.emitStatus(trimmed ? '云端同步码已绑定' : '已解绑云端同步码');
  }

  public unbind() {
    this.setSyncId('');
  }

  // Backward-compatible aliases
  public getAccount(): string {
    return this.getSyncId();
  }

  public setAccount(account: string) {
    this.setSyncId(account);
  }

  public isAutoSyncEnabled(): boolean {
    if (!hasLocalStorage()) return true;
    const val = localStorage.getItem(this.autoSyncKey);
    return val !== 'false';
  }

  public setAutoSyncEnabled(enabled: boolean) {
    if (hasLocalStorage()) {
      localStorage.setItem(this.autoSyncKey, enabled ? 'true' : 'false');
    }
    this.emitStatus(enabled ? '自动同步已开启' : '自动同步已暂停');
  }

  public getLastSyncedAt(): number | null {
    if (!hasLocalStorage()) return null;
    const val = localStorage.getItem(this.lastSyncedKey);
    return val ? parseInt(val, 10) : null;
  }

  private setLastSyncedAt(ts: number) {
    if (hasLocalStorage()) {
      localStorage.setItem(this.lastSyncedKey, ts.toString());
    }
  }

  public markSyncedDigest(state: UserMasteryState) {
    this.lastSyncedDigest = computeStateDigest(state);
  }

  public triggerAutoSync(state: UserMasteryState) {
    if (!this.isAutoSyncEnabled() || !this.getSyncId()) return;
    const digest = computeStateDigest(state);
    if (digest === this.lastSyncedDigest) return;
    if (this.debounceTimer) clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(() => {
      this.pushToCloud(state).catch((e) => console.warn('Auto sync fail', e));
    }, 1500);
  }

  public broadcastLocalChange(state: UserMasteryState) {
    try {
      this.channel?.postMessage({ type: 'STATE_UPDATE', state });
    } catch (e) {
      console.warn('Broadcast error', e);
    }
  }

  /** Create a new cloud sync room and upload the current state immediately. */
  public async createCloudRoom(state: UserMasteryState): Promise<CloudSyncResult> {
    this.isSyncing = true;
    this.emitStatus('正在创建云端同步...');

    try {
      const encoded = encodeSyncCode(state);
      const ts = Date.now();
      const resp = await fetchWithTimeout(SYNC_API_BASE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: SYNC_OBJECT_NAME,
          data: { v: 3, ts, p: encoded },
        }),
      });

      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }

      const resJson = (await resp.json()) as { id?: string; data?: { p?: string } };
      if (!resJson?.id || resJson?.data?.p !== encoded) {
        throw new Error('云端返回校验失败，请重试');
      }

      this.setSyncId(resJson.id);
      this.lastSyncedDigest = computeStateDigest(state);
      this.setLastSyncedAt(ts);
      this.isSyncing = false;
      this.emitStatus('云端同步已开启');
      return { ok: true, syncId: resJson.id, updatedAt: ts };
    } catch (err) {
      this.isSyncing = false;
      const message = formatSyncError(err, '创建云端同步失败');
      this.emitStatus(`创建失败: ${message}`);
      return { ok: false, error: message };
    }
  }

  public async pushToCloud(state: UserMasteryState, force = false): Promise<CloudSyncResult> {
    const syncId = this.getSyncId();
    if (!syncId) return { ok: false, error: '请先创建或绑定云端同步码' };

    const digest = computeStateDigest(state);
    if (!force && digest === this.lastSyncedDigest) {
      return { ok: true, syncId, updatedAt: this.getLastSyncedAt() || Date.now() };
    }

    this.isSyncing = true;
    this.emitStatus('正在备份到云端...');

    try {
      const encoded = encodeSyncCode(state);
      const ts = Date.now();
      const resp = await fetchWithTimeout(`${SYNC_API_BASE}/${encodeURIComponent(syncId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: SYNC_OBJECT_NAME,
          data: { v: 3, ts, p: encoded },
        }),
      });

      if (resp.status === 404) {
        throw new Error('云端同步码不存在或已过期，请重新创建');
      }
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }

      const resJson = (await resp.json()) as { id?: string; data?: { p?: string } };
      if (!resJson?.id || resJson.id !== syncId || resJson?.data?.p !== encoded) {
        throw new Error('云端写入校验失败，数据未保存');
      }

      this.lastSyncedDigest = digest;
      this.setLastSyncedAt(ts);
      this.isSyncing = false;
      this.emitStatus('云端备份成功');
      return { ok: true, syncId, updatedAt: ts };
    } catch (err) {
      this.isSyncing = false;
      const message = formatSyncError(err, '备份失败，请检查网络');
      this.emitStatus(`备份失败: ${message}`);
      return { ok: false, error: message };
    }
  }

  public async pullFromCloud(overrideSyncId?: string): Promise<CloudSyncResult> {
    const syncId = (overrideSyncId ?? this.getSyncId()).trim();
    if (!syncId) return { ok: false, error: '请先输入云端同步码' };

    this.isSyncing = true;
    this.emitStatus('正在从云端拉取...');

    try {
      const url = `${SYNC_API_BASE}/${encodeURIComponent(syncId)}?_t=${Date.now()}`;
      const resp = await fetchWithTimeout(url, {
        method: 'GET',
        cache: 'no-store',
      });

      if (resp.status === 404) {
        this.isSyncing = false;
        this.emitStatus('云端未找到该同步码');
        return { ok: true, found: false };
      }

      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }

      const parsed = (await resp.json()) as {
        id?: string;
        data?: { p?: string; ts?: number; state?: Partial<UserMasteryState> };
      };

      let decoded: UserMasteryState | null = null;
      if (typeof parsed?.data?.p === 'string') {
        decoded = decodeSyncCode(parsed.data.p);
      } else if (parsed?.data?.state) {
        decoded = normalizeFullState(parsed.data.state);
      }

      if (!decoded) {
        this.isSyncing = false;
        this.emitStatus('云端数据格式无法识别');
        return { ok: false, error: '云端数据格式无法识别' };
      }

      const ts = parsed?.data?.ts || Date.now();
      this.lastSyncedDigest = computeStateDigest(decoded);
      this.setLastSyncedAt(ts);
      this.isSyncing = false;
      this.emitStatus('拉取云端成功');
      return { ok: true, found: true, syncId, state: decoded, updatedAt: ts };
    } catch (err) {
      this.isSyncing = false;
      const message = formatSyncError(err, '拉取失败，请检查网络');
      this.emitStatus(`拉取失败: ${message}`);
      return { ok: false, error: message };
    }
  }
}

export const syncService = new CloudSyncManager();
