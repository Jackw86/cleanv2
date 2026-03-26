/*
  PitchIQ · learn.js
  Daily learning module — renders lessons, tracks completion, links to quiz.
*/

import { getTodayLesson, ALL_LESSONS, LESSONS } from './data-lessons.js';
import { CATEGORIES } from './data-questions.js';

// ── State ──
const LEARN_KEY = 'pitchiq_learn';
function loadLearnState() {
  try { return JSON.parse(localStorage.getItem(LEARN_KEY) || '{}'); } catch { return {}; }
}
function saveLearnState(state) {
  try { localStorage.setItem(LEARN_KEY, JSON.stringify(state)); } catch {}
}

// ── Render the Learn screen ──
function renderLearnScreen() {
  const container = document.getElementById('learn-content');
  if (!container) return;

  const pos   = window.__pitchIQ_position || 'CM';
  const state = loadLearnState();
  const today = new Date().toDateString();

  // Today's lesson
  const todayLesson = getTodayLesson(
    pos === 'GK' ? 'technical' :
    ['CB','LB','RB'].includes(pos) ? 'tactics' :
    ['CDM','CM'].includes(pos) ? 'tactics' :
    ['CAM','LW','RW','ST'].includes(pos) ? 'technical' : 'tactics'
  );

  container.innerHTML = `
    <div class="flex flex-col gap-5">

      <!-- Today's Lesson Card -->
      <div class="glass iris-border rounded-2xl p-5" id="today-lesson-card" style="cursor:pointer;">
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.75rem;">
          <span class="section-header" style="margin-bottom:0;">TODAY'S LESSON</span>
          <span class="league-badge" style="margin-left:auto;">+${todayLesson.xp} XP</span>
        </div>
        <h3 class="font-display font-black text-white text-xl leading-tight">${todayLesson.title}</h3>
        <p class="text-white/50 font-body text-sm mt-1">${todayLesson.subtitle}</p>
        <p class="text-white/30 font-body text-xs mt-3">
          <span>📖 ${todayLesson.duration}</span>
          <span style="margin-left:1rem;">📝 ${todayLesson.quizIds.length} questions</span>
        </p>
        ${state[todayLesson.id] === today ? '<div style="margin-top:0.75rem;"><span class="league-badge" style="background:rgba(0,212,255,0.1);border-color:rgba(0,212,255,0.3);color:var(--c-cyan);">✓ Completed today</span></div>' : ''}
      </div>

      <!-- Category Grid -->
      <div>
        <p class="section-header">Explore by category</p>
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:0.625rem;">
          ${CATEGORIES.map(cat => `
            <div class="glass rounded-xl p-4" style="cursor:pointer;" data-cat="${cat.id}" id="cat-card-${cat.id}">
              <div style="font-size:1.5rem;margin-bottom:0.4rem;">${cat.icon}</div>
              <div class="font-display font-bold text-white text-sm">${cat.label}</div>
              <div class="text-white/35" style="font-size:0.65rem;letter-spacing:0.08em;margin-top:0.2rem;">${cat.count} QUESTIONS</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Recent lessons -->
      <div>
        <p class="section-header">All lessons</p>
        <div class="flex flex-col gap-2">
          ${ALL_LESSONS.slice(0, 12).map(lesson => `
            <div class="glass rounded-xl p-4" style="cursor:pointer;display:flex;align-items:center;gap:0.75rem;"
                 data-lesson-id="${lesson.id}">
              <div style="flex:1;">
                <div class="font-display font-bold text-white text-sm">${lesson.title}</div>
                <div class="text-white/40 font-body" style="font-size:0.72rem;">${lesson.subtitle}</div>
              </div>
              <div style="display:flex;flex-direction:column;align-items:flex-end;gap:0.25rem;flex-shrink:0;">
                <span style="font-size:0.65rem;color:var(--c-gold);font-family:'Syne',sans-serif;font-weight:700;">+${lesson.xp} XP</span>
                ${state[lesson.id] === today ? '<span style="color:var(--c-cyan);font-size:0.65rem;">✓</span>' : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>

    </div>
  `;

  // Wire today's lesson card
  document.getElementById('today-lesson-card')?.addEventListener('click', () => {
    openLesson(todayLesson);
  });

  // Wire category cards
  CATEGORIES.forEach(cat => {
    document.getElementById(`cat-card-${cat.id}`)?.addEventListener('click', () => {
      openCategoryQuiz(cat.id, cat.label);
    });
  });

  // Wire individual lesson cards
  container.querySelectorAll('[data-lesson-id]').forEach(card => {
    card.addEventListener('click', () => {
      const lesson = ALL_LESSONS.find(l => l.id === card.dataset.lessonId);
      if (lesson) openLesson(lesson);
    });
  });
}

// ── Open a lesson in a modal-style overlay ──
function openLesson(lesson) {
  // Build lesson overlay
  const overlay = document.createElement('div');
  overlay.id = 'lesson-overlay';
  overlay.style.cssText = `
    position:fixed;inset:0;z-index:800;
    background:rgba(5,8,15,0.96);
    backdrop-filter:blur(24px);
    overflow-y:auto;
    -webkit-overflow-scrolling:touch;
  `;

  overlay.innerHTML = `
    <div style="max-width:560px;margin:0 auto;padding:5rem 1.25rem 6rem;">
      <!-- Close -->
      <button id="lesson-close" style="
        display:flex;align-items:center;gap:0.5rem;
        background:none;border:none;color:rgba(255,255,255,0.5);
        cursor:pointer;font-family:'Syne',sans-serif;font-size:0.8rem;
        letter-spacing:0.1em;text-transform:uppercase;margin-bottom:1.5rem;padding:0;
      ">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="15,6 9,12 15,18"/></svg>
        Back
      </button>

      <!-- Header -->
      <div style="margin-bottom:2rem;">
        <div class="section-header" style="margin-bottom:0.5rem;">${lesson.quizIds.length}-QUESTION LESSON · ${lesson.duration}</div>
        <h2 class="font-display font-black text-white" style="font-size:clamp(1.8rem,5vw,2.5rem);letter-spacing:-0.02em;line-height:1.1;">${lesson.title}</h2>
        <p class="text-white/50 font-body" style="margin-top:0.5rem;">${lesson.subtitle}</p>
      </div>

      <!-- Intro -->
      <div class="glass rounded-2xl p-5" style="margin-bottom:1.25rem;">
        <p class="text-white/80 font-body" style="line-height:1.75;font-size:0.95rem;">${lesson.intro}</p>
      </div>

      <!-- Key Points -->
      <div class="glass rounded-2xl p-5" style="margin-bottom:1.25rem;">
        <p class="section-header">Key Points</p>
        <div class="flex flex-col gap-3">
          ${lesson.keyPoints.map((pt, i) => `
            <div style="display:flex;gap:0.75rem;align-items:flex-start;">
              <div style="
                width:22px;height:22px;border-radius:50%;flex-shrink:0;margin-top:2px;
                background:linear-gradient(135deg,#6b2fd6,#e02aff);
                display:flex;align-items:center;justify-content:center;
                font-family:'Syne',sans-serif;font-weight:800;font-size:0.65rem;color:#fff;
              ">${i+1}</div>
              <p class="font-body text-white/75" style="font-size:0.9rem;line-height:1.6;">${pt}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Activity -->
      <div class="glass rounded-2xl p-5" style="margin-bottom:2rem;border-color:rgba(245,199,107,0.2);">
        <p class="section-header" style="color:var(--c-gold);">On The Pitch — ${lesson.activity.title}</p>
        <p class="font-body text-white/70" style="font-size:0.9rem;line-height:1.7;">${lesson.activity.desc}</p>
      </div>

      <!-- CTA -->
      <button id="lesson-quiz-btn" class="btn-primary w-full" style="font-size:1.05rem;padding:1.1rem;">
        Test Your Knowledge
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;">
          <circle cx="12" cy="12" r="10"/><polygon points="10,8.5 17,12 10,15.5" fill="currentColor" stroke="none" opacity="0.9"/>
        </svg>
      </button>
    </div>
  `;

  document.body.appendChild(overlay);

  // Animate in
  if (window.gsap) {
    gsap.fromTo(overlay, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
  }

  // Close
  overlay.querySelector('#lesson-close').addEventListener('click', () => closeLesson(overlay));

  // Quiz CTA
  overlay.querySelector('#lesson-quiz-btn').addEventListener('click', () => {
    closeLesson(overlay);
    // Mark completed
    const state = loadLearnState();
    state[lesson.id] = new Date().toDateString();
    saveLearnState(state);
    // Start a quiz with this lesson's questions
    if (window.__drills) {
      window.__drills.startByIds(lesson.quizIds, 'screen-drills');
    } else {
      window.pitchIQTransition('screen-drills');
    }
  });
}

function closeLesson(overlay) {
  if (window.gsap) {
    gsap.to(overlay, { opacity: 0, y: 20, duration: 0.2, ease: 'power2.in', onComplete: () => overlay.remove() });
  } else {
    overlay.remove();
  }
}

function openCategoryQuiz(catId, catLabel) {
  if (window.showToast) window.showToast(`Starting ${catLabel} quiz…`);
  if (window.__drills) {
    window.__drills.startByCategory(catId, 10, 'screen-drills');
  } else {
    window.pitchIQTransition('screen-drills');
  }
}

// ── Boot ──
document.addEventListener('DOMContentLoaded', () => {
  // Re-render when learn screen becomes active
  const obs = new MutationObserver(() => {
    const learn = document.getElementById('screen-learn');
    if (learn && learn.classList.contains('on')) {
      renderLearnScreen();
    }
  });
  obs.observe(document.getElementById('app') || document.body, {
    attributes: true, subtree: true, attributeFilter: ['class']
  });
});

export { renderLearnScreen, openLesson };
