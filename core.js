/*
  PitchIQ · core.js
  ─────────────────────────────────────────────────────────────────
  Gamification engine: XP, hearts, levels, streaks, achievements.
  All state persisted in localStorage under key 'pitchiq_state'.

  Exposes on window.pitchIQ:
    updateXP(newXP, maxXP, level)
    loseHeart()
    showToast(msg, duration?)
    launchConfetti(count?)
    animateCounter(el, end, suffix?)
    animateAnalysisBars(data)
    transition(screenId, callback?)

  Called by hub.js, drills.js, app-main.js.
  ─────────────────────────────────────────────────────────────────
*/

const STATE_KEY = 'pitchiq_state';
const LEVEL_THRESHOLDS = [0,100,250,500,900,1500,2400,3600,5200,7200,10000];

const defaultState = {
  name:        '',
  position:    '',
  dob:         null,
  xp:          0,
  level:       1,
  hearts:      3,
  streak:      0,
  lastPlayed:  null,
  totalDrills: 0,
  accuracy:    0,
  leagueRank:  null,
  achievements:[],
  analysis:    { tactical:0, technical:0, decision:0, physical:0 },
};

function loadState() {
  try {
    return { ...defaultState, ...JSON.parse(localStorage.getItem(STATE_KEY) || '{}') };
  } catch { return { ...defaultState }; }
}

function saveState(state) {
  try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch {}
}

function computeLevel(xp) {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) return i + 1;
  }
  return 1;
}

function nextLevelXP(level) {
  return LEVEL_THRESHOLDS[Math.min(level, LEVEL_THRESHOLDS.length - 1)] || 99999;
}

// ── Initialise hub display ──
function refreshHubDisplay(state) {
  const level  = computeLevel(state.xp);
  const maxXP  = nextLevelXP(level);

  if (window.updateXP) window.updateXP(state.xp, maxXP, level);

  const streak = document.getElementById('stat-streak');
  const rank   = document.getElementById('stat-rank');
  const drills = document.getElementById('stat-drills');
  const acc    = document.getElementById('stat-accuracy');
  const aStreak= document.getElementById('analysis-streak');
  const aDrills= document.getElementById('analysis-total-drills');

  if (streak) streak.textContent = state.streak;
  if (rank)   rank.textContent   = state.leagueRank ? `#${state.leagueRank}` : '#—';
  if (drills) drills.textContent = state.totalDrills;
  if (acc)    acc.textContent    = state.accuracy + '%';
  if (aStreak) aStreak.textContent = state.streak;
  if (aDrills) aDrills.textContent = state.totalDrills;

  if (window.animateAnalysisBars) window.animateAnalysisBars(state.analysis);

  // Streak check
  const today = new Date().toDateString();
  if (state.lastPlayed && state.lastPlayed !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    if (state.lastPlayed !== yesterday) {
      state.streak = 0;
      saveState(state);
    }
  }
}

// ── Public API ──
function addXP(amount) {
  const state  = loadState();
  state.xp    += amount;
  state.level  = computeLevel(state.xp);
  saveState(state);
  if (window.updateXP) window.updateXP(state.xp, nextLevelXP(state.level), state.level);
  if (window.showToast) window.showToast(`+${amount} XP`);
}

function completeDrill(correct, total) {
  const state = loadState();
  state.totalDrills++;
  const today = new Date().toDateString();
  if (state.lastPlayed !== today) { state.streak++; state.lastPlayed = today; }
  const pct = Math.round((correct / Math.max(1, total)) * 100);
  state.accuracy = Math.round((state.accuracy * (state.totalDrills - 1) + pct) / state.totalDrills);
  saveState(state);
  addXP(correct * 5 + (pct === 100 ? 20 : 0));
  refreshHubDisplay(state);
}

// ── Boot ──
(function init() {
  const state = loadState();
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => refreshHubDisplay(state), 800);
  });

  // Expose for drills.js
  window.coreAPI = { addXP, completeDrill, loadState, saveState };
})();
