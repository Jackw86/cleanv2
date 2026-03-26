/*
  PitchIQ · drills.js
  Quiz engine — question rendering, answer selection, scoring, completion.

  FIX: No longer attaches click listeners to hub cards (that caused double-
  listener conflicts with index.html's hubCardNav). Instead exposes
  window.__drills.start() which index.html calls directly.
*/

import { getRandomQuestions } from './data-questions.js';

let session = {
  questions: [],
  current:   0,
  correct:   0,
  answered:  false,
};

// Flag so inline fallback knows drills.js is active
window.__drillsJSActive = true;

function renderQuestion() {
  const q         = session.questions[session.current];
  if (!q) return;

  const total     = session.questions.length;
  const progress  = Math.round(((session.current) / total) * 100);
  const qEl       = document.getElementById('drill-question');
  const answersEl = document.getElementById('drill-answers');
  const progBar   = document.getElementById('drill-progress-bar');
  const progLabel = document.getElementById('drill-progress-label');
  const drillCard = document.getElementById('drill-card');
  const feedback  = document.getElementById('drill-feedback');

  if (!qEl || !answersEl) return;

  session.answered = false;

  // Reset visibility
  if (drillCard) { drillCard.style.display = ''; drillCard.style.opacity = '1'; }
  if (feedback)  feedback.classList.add('hidden');

  qEl.textContent = q.q;
  if (progLabel)  progLabel.textContent = `${session.current + 1} / ${total}`;
  if (progBar)    gsap.to(progBar, { width: progress + '%', duration: 0.45, ease: 'power2.out' });

  // Rebuild answer cards
  answersEl.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const card = document.createElement('div');
    card.className = 'answer-card';
    card.dataset.answer = i;
    card.textContent = opt;

    // Scale tap feedback
    card.addEventListener('pointerdown', () => {
      gsap.to(card, { scale: 0.97, duration: 0.08 });
    });
    card.addEventListener('pointerup', () => {
      gsap.to(card, { scale: 1, duration: 0.15, ease: 'back.out(2)' });
    });
    card.addEventListener('click', () => selectAnswer(i, q.ans, q.xp));
    answersEl.appendChild(card);
  });

  // Stagger-reveal just the answer cards — not the whole screen
  gsap.fromTo(answersEl.querySelectorAll('.answer-card'),
    { opacity: 0, x: -12 },
    { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out', stagger: 0.06, clearProps: 'all' }
  );
}

function selectAnswer(chosen, correct, xpReward) {
  if (session.answered) return;
  session.answered = true;
  if (chosen === correct) session.correct++;

  const answersEl = document.getElementById('drill-answers');
  if (!answersEl) return;
  const cards = answersEl.querySelectorAll('.answer-card');

  // Lock all cards
  cards.forEach(c => { c.style.pointerEvents = 'none'; });

  // Mark correct / wrong
  if (cards[correct]) cards[correct].classList.add('correct');
  if (chosen !== correct && cards[chosen]) cards[chosen].classList.add('wrong');

  // Animations
  const isCorrect = chosen === correct;
  if (cards[chosen] && window.markAnswerCard) window.markAnswerCard(cards[chosen], isCorrect);
  if (navigator.vibrate) navigator.vibrate(isCorrect ? [10, 40, 10] : [30]);

  setTimeout(() => showFeedback(isCorrect, xpReward), 350);
}

function showFeedback(isCorrect, xpReward) {
  const drillCard = document.getElementById('drill-card');
  const feedback  = document.getElementById('drill-feedback');
  const iconEl    = document.getElementById('drill-feedback-icon');
  const msgEl     = document.getElementById('drill-feedback-msg');
  const detailEl  = document.getElementById('drill-feedback-detail');
  const nextBtn   = document.getElementById('btn-drill-next');
  if (!feedback) return;

  if (drillCard) gsap.to(drillCard, { opacity: 0, y: -8, duration: 0.2, ease: 'power2.in',
    onComplete: () => { drillCard.style.display = 'none'; showPanel(); } });
  else showPanel();

  function showPanel() {
    feedback.classList.remove('hidden');
    feedback.style.opacity = '0';

    const q = session.questions[session.current];
    if (iconEl) {
      iconEl.innerHTML = isCorrect
        ? `<svg class="icon" width="48" height="48" viewBox="0 0 24 24" stroke-width="1.7" style="stroke:var(--c-cyan);display:block;margin:0 auto;"><circle cx="12" cy="12" r="10" opacity="0.35"/><polyline points="7,12.5 10.5,16 17,9"/></svg>`
        : `<svg class="icon" width="48" height="48" viewBox="0 0 24 24" stroke-width="1.7" style="stroke:#f87171;display:block;margin:0 auto;"><circle cx="12" cy="12" r="10" opacity="0.35"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>`;
    }
    if (msgEl)    msgEl.textContent    = isCorrect ? 'Correct!' : 'Not quite…';
    if (detailEl) detailEl.textContent = isCorrect
      ? `+${xpReward} XP earned`
      : `Answer: ${q ? q.opts[q.ans] : ''}`;

    gsap.to(feedback, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });

    if (isCorrect && window.coreAPI) window.coreAPI.addXP(xpReward);

    if (nextBtn) {
      // Remove old listener, add fresh one
      const fresh = nextBtn.cloneNode(true);
      nextBtn.parentNode.replaceChild(fresh, nextBtn);
      fresh.addEventListener('click', () => {
        session.current++;
        if (session.current < session.questions.length) {
          renderQuestion();
        } else {
          endSession();
        }
      });
    }
  }
}

function endSession() {
  const total   = session.questions.length;
  const correct = session.correct;
  const pct     = Math.round((correct / total) * 100);

  if (window.coreAPI) window.coreAPI.completeDrill(correct, total);
  if (window.__showQuizResult) {
    window.__showQuizResult(correct, total, correct * 8);
  } else {
    window.pitchIQTransition('screen-quiz-result');
  }
  if (correct === total && window.launchConfetti) window.launchConfetti(50);
}

function startSession(count = 10, targetScreen = 'screen-drills') {
  session = {
    questions: getRandomQuestions(count),
    current:   0,
    correct:   0,
    answered:  false,
  };
  // Transition first, render after screen is visible
  if (window.pitchIQTransition) {
    window.pitchIQTransition(targetScreen, () => {
      // Render inside the transition callback so DOM is live before stagger
      setTimeout(renderQuestion, 80);
    });
  } else {
    renderQuestion();
  }
}

// Expose globally so index.html can call directly
window.__drills = { start: startSession, render: renderQuestion };

// ── Additional start methods ──

function startByIds(questionIds, targetScreen = 'screen-drills') {
  import('./data-questions.js').then(({ QUESTIONS }) => {
    const qs = questionIds.map(id => QUESTIONS.find(q => q.id === id)).filter(Boolean);
    session = { questions: qs.length ? qs : getRandomQuestions(5), current: 0, correct: 0, answered: false };
    if (window.pitchIQTransition) {
      window.pitchIQTransition(targetScreen, () => { setTimeout(renderQuestion, 80); });
    } else renderQuestion();
  });
}

function startByCategory(catId, count = 10, targetScreen = 'screen-drills') {
  import('./data-questions.js').then(({ getRandomQuestions }) => {
    session = { questions: getRandomQuestions(count, catId), current: 0, correct: 0, answered: false };
    if (window.pitchIQTransition) {
      window.pitchIQTransition(targetScreen, () => { setTimeout(renderQuestion, 80); });
    } else renderQuestion();
  });
}

// Extend the global API
window.__drills = { start: startSession, render: renderQuestion, startByIds, startByCategory };
