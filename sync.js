/* My Training cloud sync — branch-only integration. Local data remains the source of truth. */
(() => {
  'use strict';
  const params = new URL(document.currentScript?.src || location.href).searchParams;
  const APP_KEY = params.get('app');
  const CONFIG = {
    john: { storageKey: 'jd_my_training_v1', label: 'John' },
    john_nail: { storageKey: 'jd_my_training_john_nail_v1', label: 'John Nail' },
    caio: { storageKey: 'jd_my_training_caio_menegao_v1', label: 'Caio' }
  }[APP_KEY];
  if (!CONFIG || !window.supabase?.createClient) return;

  const SUPABASE_URL = 'https://tbjzrujjknvblruxhliv.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_OjHOSjRhz90QkTAMcwKgtA_xgiNjOAi';
  const AUTH_KEY = 'my-training-auth-' + APP_KEY;
  const QUEUE_KEY = CONFIG.storageKey + '_cloud_queue_v1';
  const IDS_KEY = CONFIG.storageKey + '_cloud_ids_v1';
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { storageKey: AUTH_KEY, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false }
  });
  let busy = false;
  let authPromise = null;

  const readJSON = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; }
    catch (_) { return fallback; }
  };
  const writeJSON = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const uuid = () => {
    if (crypto.randomUUID) return crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    });
  };
  const ids = () => readJSON(IDS_KEY, { sessions: {}, sets: {} });
  const stableId = (bucket, key) => {
    const all = ids();
    if (!all[bucket][key]) { all[bucket][key] = uuid(); writeJSON(IDS_KEY, all); }
    return all[bucket][key];
  };
  const queue = () => readJSON(QUEUE_KEY, []);
  const setStatus = (message, bad = false) => {
    let el = document.getElementById('cloudSyncStatus');
    if (!el) {
      el = document.createElement('div');
      el.id = 'cloudSyncStatus';
      el.style.cssText = 'position:fixed;z-index:99999;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));padding:8px 11px;border:1px solid #80643f;border-radius:999px;background:#211811;color:#e9d6b6;font:11px -apple-system,BlinkMacSystemFont,sans-serif;box-shadow:0 3px 14px #0005;max-width:80vw';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.style.borderColor = bad ? '#b77a64' : '#80643f';
  };
  const parseNumber = value => {
    if (value === null || value === undefined || String(value).trim() === '') return null;
    const n = Number(String(value).replace(',', '.').replace(/[^0-9.+-]/g, ''));
    return Number.isFinite(n) ? n : null;
  };
  const dateAtNoon = date => new Date(date + 'T12:00:00').toISOString();

  async function getUser() {
    if (authPromise) return authPromise;
    authPromise = (async () => {
      let { data: { session }, error } = await client.auth.getSession();
      if (error) throw error;
      if (!session) {
        const result = await client.auth.signInAnonymously();
        if (result.error) throw result.error;
        session = result.data.session;
      }
      const userId = session?.user?.id;
      if (!userId) throw new Error('Não foi possível obter a identidade anônima.');
      const profile = await client.from('training_profiles').upsert(
        { user_id: userId, app_key: APP_KEY },
        { onConflict: 'user_id,app_key' }
      );
      if (profile.error) throw profile.error;
      return userId;
    })();
    try { return await authPromise; }
    catch (error) { authPromise = null; throw error; }
  }

  function buildPayload(dayId, date, snapshot) {
    const workouts = typeof WORKOUTS !== 'undefined' ? WORKOUTS : [];
    const day = workouts.find(item => item.id === dayId);
    if (!day) throw new Error('Treino não encontrado: ' + dayId);
    const sessionId = stableId('sessions', date + '|' + dayId);
    const note = snapshot?.notes?.[dayId] || null;
    const session = {
      session_id: sessionId,
      app_key: APP_KEY,
      workout_day_id: dayId,
      performed_at: dateAtNoon(date),
      notes: note
    };
    const sets = [];
    day.exercises.forEach((exercise, index) => {
      const key = dayId + '_' + index;
      const log = snapshot?.logs?.[key] || {};
      let values = Array.isArray(log.sets) ? log.sets : [];
      if (!values.length && (log.weight || log.reps)) values = [{ weight: log.weight, reps: log.reps }];
      values.forEach((value, setIndex) => {
        const weight = parseNumber(value?.weight);
        const reps = parseNumber(value?.reps);
        if (weight === null && reps === null) return;
        const recordKey = date + '|' + dayId + '|' + index + '|' + setIndex;
        sets.push({
          client_record_id: stableId('sets', recordKey),
          session_id: sessionId,
          app_key: APP_KEY,
          exercise_id: key,
          set_number: setIndex + 1,
          load_kg: weight ?? 0,
          reps: Math.max(0, Math.round(reps ?? 0)),
          completed: true
        });
      });
    });
    return { session, sets };
  }

  function enqueue(payload) {
    const pending = queue();
    const found = pending.findIndex(item => item.session.session_id === payload.session.session_id);
    if (found >= 0) {
      const merged = new Map(pending[found].sets.map(item => [item.client_record_id, item]));
      payload.sets.forEach(item => merged.set(item.client_record_id, item));
      pending[found] = { session: payload.session, sets: [...merged.values()] };
    } else pending.push(payload);
    writeJSON(QUEUE_KEY, pending);
  }

  async function flush() {
    if (busy || !navigator.onLine) return;
    busy = true;
    try {
      const userId = await getUser();
      const pending = queue();
      for (let i = 0; i < pending.length; i++) {
        const item = pending[i];
        const sessionResult = await client.from('training_sessions').upsert(
          { ...item.session, user_id: userId },
          { onConflict: 'session_id' }
        );
        if (sessionResult.error) throw sessionResult.error;
        if (item.sets.length) {
          const rows = item.sets.map(row => ({ ...row, user_id: userId }));
          const setResult = await client.from('training_sets').upsert(rows, {
            onConflict: 'user_id,client_record_id'
          });
          if (setResult.error) throw setResult.error;
        }
        const latest = queue();
        const at = latest.findIndex(row => row.session.session_id === item.session.session_id);
        if (at >= 0) latest.splice(at, 1);
        writeJSON(QUEUE_KEY, latest);
      }
      setStatus('Nuvem sincronizada · ' + CONFIG.label);
    } catch (error) {
      console.warn('[My Training sync]', error);
      setStatus(navigator.onLine ? 'Salvo neste aparelho · aguardando sincronização' : 'Offline · salvo neste aparelho', true);
    } finally {
      busy = false;
    }
  }

  async function syncCompletedDay() {
    try {
      const day = (typeof WORKOUTS !== 'undefined' && typeof selected !== 'undefined') ? WORKOUTS[selected] : null;
      if (!day) return;
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return;
      const snapshot = JSON.parse(raw);
      const now = new Date();
      const date = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
      enqueue(buildPayload(day.id, date, snapshot));
      setStatus(navigator.onLine ? 'Treino salvo · sincronizando…' : 'Offline · treino salvo neste aparelho');
      await flush();
    } catch (error) {
      console.warn('[My Training sync queue]', error);
      setStatus('Treino salvo localmente · nuvem pendente', true);
    }
  }

  function enqueueExistingHistory(snapshot) {
    const grouped = new Map();
    const addLog = (date, dayId, key, sets) => {
      if (!date || !dayId || !Array.isArray(sets)) return;
      const groupKey = date + '|' + dayId;
      if (!grouped.has(groupKey)) grouped.set(groupKey, { date, dayId, logs: {} });
      grouped.get(groupKey).logs[key] = { sets };
    };
    (Array.isArray(snapshot.exerciseHistory) ? snapshot.exerciseHistory : []).forEach(entry => {
      const match = String(entry?.key || '').match(/^([^_]+)_(\d+)$/);
      if (match && entry.date) addLog(entry.date, match[1], entry.key, entry.sets);
    });
    (Array.isArray(snapshot.completedDayDates) ? snapshot.completedDayDates : []).forEach(entry => {
      if (entry?.date && entry?.dayId) {
        const groupKey = entry.date + '|' + entry.dayId;
        if (!grouped.has(groupKey)) grouped.set(groupKey, { date: entry.date, dayId: entry.dayId, logs: {} });
      }
    });
    for (const group of grouped.values()) {
      const logs = { ...group.logs };
      Object.entries(snapshot.logs || {}).forEach(([key, value]) => {
        if (key.startsWith(group.dayId + '_') && value?.sessionDate === group.date && !logs[key]) {
          logs[key] = value;
        }
      });
      enqueue(buildPayload(group.dayId, group.date, { logs, notes: {} }));
    }
  }

  setStatus('Conectando à nuvem…');
  document.addEventListener('click', event => {
    if (event.target?.closest?.('#completeDay')) {
      // Let the app's own handler save to localStorage first.
      setTimeout(syncCompletedDay, 0);
    }
  });
  window.addEventListener('online', () => {
    try { enqueueExistingHistory(JSON.parse(localStorage.getItem(CONFIG.storageKey) || '{}')); } catch (_) {}
    flush();
  });
  window.addEventListener('pageshow', flush);
  // Queue archived history additively; never rewrite or delete the local workout records.
  getUser().then(() => {
    setStatus('Conectado · ' + CONFIG.label);
    try { enqueueExistingHistory(JSON.parse(localStorage.getItem(CONFIG.storageKey) || '{}')); } catch (_) {}
    flush();
  }).catch(error => {
    console.warn('[My Training auth]', error);
    setStatus('Treino local protegido · nuvem aguardando conexão', true);
  });
})();