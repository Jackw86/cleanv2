/*
  PitchIQ · app-main.js
  ─────────────────────────────────────────────────────────────────
  Application bootstrap. Coordinates:
    - Onboarding state persistence
    - showScreen routing via window.pitchIQTransition
    - Profile save/restore from localStorage
    - SW update notifications
  ─────────────────────────────────────────────────────────────────
*/

const PROFILE_KEY = 'pitchiq_profile';

// ── Save profile after onboarding ──
function saveProfile(name, dob, position) {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify({ name, dob, position, ts: Date.now() }));
  } catch {}
}

// ── Load existing profile ──
function loadProfile() {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null'); } catch { return null; }
}

// ── Skip onboarding if profile exists ──
function boot() {
  const profile = loadProfile();
  if (profile && profile.name) {
    // Restore player data
    window.__pitchIQ_position = profile.position;
    window.__pitchIQ_dob      = profile.dob;

    const nameInput = document.getElementById('player-name');
    if (nameInput) nameInput.value = profile.name;

    const hubGreet = document.getElementById('hub-greeting');
    const h = new Date().getHours();
    const period = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
    if (hubGreet) hubGreet.textContent = `Good ${period}, ${profile.name}`;

    const profName = document.getElementById('profile-name');
    if (profName) profName.textContent = profile.name;
    const profPos = document.getElementById('profile-position');
    if (profPos && profile.position) profPos.textContent = profile.position;
    const profAge = document.getElementById('profile-age-group');
    if (profAge && profile.dob) profAge.textContent = profile.dob.group || '';

    // Skip straight to hub after loading screen
    const origTransition = window.pitchIQTransition;
    if (origTransition) {
      // Override loading → hub (bypass onboarding)
      const loadingBar = document.getElementById('loading-bar');
      if (loadingBar) {
        gsap.to(loadingBar, {
          width: '100%', duration: 1.0, ease: 'power2.inOut',
          onComplete: () => {
            setTimeout(() => window.pitchIQTransition('screen-hub'), 200);
          }
        });
      }
    }
    return;
  }

  // No profile — normal onboarding flow (already wired in index.html)
}

// ── Hook into Begin button to also save profile ──
function hookBeginButton() {
  const btn = document.getElementById('btn-begin');
  if (!btn) return;
  const original = btn.onclick;
  btn.addEventListener('click', () => {
    const name     = document.getElementById('player-name')?.value?.trim() || '';
    const position = window.__pitchIQ_position || '';
    const dob      = window.__pitchIQ_dob || null;
    if (name) saveProfile(name, dob, position);
  }, { capture: true }); // capture so it fires before the transition
}

// ── Reset profile ──
function resetProfile() {
  try {
    localStorage.removeItem(PROFILE_KEY);
    localStorage.removeItem('pitchiq_state');
  } catch {}
  window.location.reload();
}

// ── Wire reset button ──
const resetBtn = document.getElementById('btn-reset');
if (resetBtn) {
  let holdTimer = null;
  resetBtn.addEventListener('pointerdown', () => {
    holdTimer = setTimeout(() => {
      if (window.showToast) window.showToast('Resetting…');
      setTimeout(resetProfile, 800);
    }, 1500);
  });
  resetBtn.addEventListener('pointerup',   () => clearTimeout(holdTimer));
  resetBtn.addEventListener('pointerleave',() => clearTimeout(holdTimer));
}

// ── SW update notification ──
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.ready.then(reg => {
    reg.addEventListener('updatefound', () => {
      const newWorker = reg.installing;
      if (!newWorker) return;
      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          if (window.showToast) {
            window.showToast('Update available — refresh to get the latest PitchIQ');
          }
        }
      });
    });
  });

  // Tell SW to skip waiting when we detect a controller change
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // Optionally reload: window.location.reload();
  });
}

// ── Keyboard shortcut (dev) ──
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.key === 'r' && e.shiftKey) {
      e.preventDefault();
      resetProfile();
    }
  });
}

// ── Boot ──
document.addEventListener('DOMContentLoaded', () => {
  hookBeginButton();
  // Slight delay so index.html inline script sets up transitions first
  setTimeout(boot, 50);
});
