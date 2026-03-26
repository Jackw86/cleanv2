/*
  PitchIQ · hub.js
  Hub screen logic: greeting, XP display refresh, league data,
  shortcut URL params handling.
*/

import { getDailyDrill } from './data-drills.js';

function initHub() {
  // Shortcut URL param handling
  const params = new URLSearchParams(window.location.search);
  if (params.get('shortcut') === 'challenge' && window.pitchIQTransition) {
    window.pitchIQTransition('screen-challenge');
  } else if (params.get('shortcut') === 'drill' && window.pitchIQTransition) {
    window.pitchIQTransition('screen-drills');
  }

  // Personalised greeting
  const greet = document.getElementById('hub-greeting');
  if (greet && !greet.textContent.includes(',')) {
    const h = new Date().getHours();
    const period = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
    greet.textContent = `Good ${period}`;
  }

  // Load state and populate hub elements
  if (window.coreAPI) {
    const state = window.coreAPI.loadState();
    const el = document.getElementById('stat-streak');
    if (el) el.textContent = state.streak;

    // Daily drill card subtitle update
    const pos   = state.position || window.__pitchIQ_position || null;
    if (pos) {
      const drill = getDailyDrill(pos);
      const card  = document.getElementById('card-todays-drill');
      if (card && drill) {
        const sub = card.querySelector('p');
        if (sub) sub.textContent = drill.name + ' · ' + drill.steps[0];
      }
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Wait for transition to hub, then init
  const obs = new MutationObserver(() => {
    const hub = document.getElementById('screen-hub');
    if (hub && hub.classList.contains('on')) {
      initHub();
      obs.disconnect();
    }
  });
  obs.observe(document.getElementById('app') || document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });
});

export { initHub };
