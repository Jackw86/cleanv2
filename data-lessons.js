/*
  PitchIQ · data-lessons.js
  Daily learning curriculum — structured lessons for each category.
  Each lesson has: title, intro text, key points, a drill/activity, and 3 quiz questions.
  This is the LEARNING module (not just quiz) — the main educational content.
*/

export const LESSONS = {

  // ── TACTICS LESSONS ──────────────────────────────────────────────
  tactics: [
    {
      id: 'tac-l01',
      day: 1,
      title: 'Understanding Formations',
      subtitle: 'The blueprint of the game',
      duration: '5 min',
      xp: 40,
      intro: 'A formation is the starting shape of your team — the skeleton from which everything else develops. The numbers describe defenders, midfielders and attackers from back to front. But formations are fluid, not fixed. What matters is how your players move within them.',
      keyPoints: [
        'The 4-4-2 was the dominant English formation for decades — compact, balanced, easy to understand',
        'The 4-3-3 gives you three layers of pressing and width in attack',
        'The 4-2-3-1 became popular because the double pivot offers better defensive cover',
        'Formations transform in and out of possession — a 4-3-3 can become a 4-5-1 when defending',
        'No formation is universally superior — it depends on your players\' qualities',
      ],
      activity: {
        title: 'Shape Recognition',
        desc: 'Watch the next match you see on TV. Before the action starts, identify the formation. Then watch how it changes when the team without the ball presses. How many players are in each line?',
      },
      quizIds: ['ta001', 'ta004', 'ta002'],
    },
    {
      id: 'tac-l02',
      day: 2,
      title: 'The Art of Pressing',
      subtitle: 'Winning the ball high',
      duration: '6 min',
      xp: 45,
      intro: 'Pressing is not just running at the ball. It\'s a coordinated team action designed to win possession in dangerous areas. When done well, pressing is one of the most effective tactics in modern football — turning defence into attack in seconds.',
      keyPoints: [
        'The whole team presses as a unit — one player out of position breaks the trap',
        'Press triggers tell your team WHEN to press: back pass, poor first touch, goalkeeper in possession',
        'Gegenpressing (counter-pressing) is pressing immediately after losing the ball — the opponent is disorganised',
        'Pressing requires exceptional fitness — teams that press must manage intensity',
        'The reward: winning the ball 30-40 metres from goal leads to high-quality chances',
      ],
      activity: {
        title: 'Press Trigger Watch',
        desc: 'In your next game or training session, identify THREE situations where your team could have pressed but didn\'t. What was the trigger that was missed? Discuss with a teammate.',
      },
      quizIds: ['ta003', 'ta011', 'ta024'],
    },
    {
      id: 'tac-l03',
      day: 3,
      title: 'Space — The Hidden Dimension',
      subtitle: 'What the best players see first',
      duration: '5 min',
      xp: 40,
      intro: 'Football is a game of space. Attackers create it. Defenders eliminate it. Midfielders find it. The best players are not just technically gifted — they see and manipulate space before anyone else on the pitch.',
      keyPoints: [
        'Half-spaces (between wide and central areas) are the most dangerous attacking zones',
        'Width stretches defences — creating space centrally for runners',
        'The "third man" concept: player A passes to B, making a run to receive from C',
        'Blind-side runs exploit what defenders can\'t see when watching the ball',
        'Compactness in defence eliminates space — the best teams are compact without possession',
      ],
      activity: {
        title: 'Space Mapping',
        desc: 'Next time you play, before receiving the ball, scan around you once. Identify where the space is — not where your teammates are. Aim to receive facing the space, not your back to it.',
      },
      quizIds: ['ta026', 'ta020', 'ta017'],
    },
    {
      id: 'tac-l04',
      day: 4,
      title: 'Defending as a Unit',
      subtitle: 'Organisation wins championships',
      duration: '6 min',
      xp: 45,
      intro: 'Goals conceded are rarely the goalkeeper\'s fault. Most goals come from defensive disorganisation — gaps between lines, wrong positioning, poor communication. The best defences are disciplined units, not collections of talented individuals.',
      keyPoints: [
        'Compactness: keep the space between defensive and midfield lines tight (max 25-30 metres)',
        'Covering shadows: position in line with attacker and your own goal to cut passing lanes',
        'Zonal vs man-marking: zones are more proactive; man-marking can leave gaps',
        'A high line catches attackers offside but requires confidence and coordination',
        'Communication is constant — talking prevents mistakes more than any tactic',
      ],
      activity: {
        title: 'Defensive Line Drill',
        desc: 'With 3-4 friends, practice the offside trap: walk forward as a unit, one person calls "step" and everyone moves together. Repeat until your timing is synchronised.',
      },
      quizIds: ['ta009', 'ta010', 'ta013'],
    },
    {
      id: 'tac-l05',
      day: 5,
      title: 'Transitions — The Decisive Moments',
      subtitle: 'The 6 seconds that change matches',
      duration: '5 min',
      xp: 45,
      intro: 'The most dangerous moment in modern football is the transition — the seconds immediately after possession changes hands. Teams are disorganised, opponents are exposed. The best teams have clear transition protocols that they practice relentlessly.',
      keyPoints: [
        'Positive transition (win the ball): attack immediately before opponent organises',
        'Negative transition (lose the ball): counter-press immediately or drop into shape',
        'Klopp\'s Liverpool scored many goals from counter-pressing within 5 seconds of losing the ball',
        'A single "lazy" player in transition can expose the whole team to a counter-attack',
        'Studying transitions on video shows why coaches obsess over "out of possession" structure',
      ],
      activity: {
        title: 'Transition Awareness',
        desc: 'In your next session, specifically focus on the moment the ball changes hands. Ask yourself: did your team react immediately? Did YOU react immediately? Count to three after losing the ball — what happened?',
      },
      quizIds: ['ta018', 'ta041', 'ta011'],
    },
  ],

  // ── TECHNICAL LESSONS ─────────────────────────────────────────────
  technical: [
    {
      id: 'tec-l01',
      day: 1,
      title: 'The Perfect First Touch',
      subtitle: 'Control is the foundation of everything',
      duration: '5 min',
      xp: 40,
      intro: 'Elite players are not just technically gifted because they can pass or shoot. They are elite because their first touch consistently sets up their second action. A perfect first touch is invisible — it simply puts the ball exactly where you need it next.',
      keyPoints: [
        'Scan BEFORE receiving: know where you\'re going before the ball arrives',
        'Body orientation: receive side-on to see the most of the pitch',
        'Cushion or redirect: decide whether to kill the ball or redirect it to space',
        'Surface matters: laces for power, inside for precision, outside for direction change',
        'The best touch is often INTO SPACE — not just stopping the ball dead',
      ],
      activity: {
        title: 'Wall Work — 100 touches',
        desc: 'Find a wall. Pass at medium pace and practice: (1) inside foot stop, (2) redirecting with inside foot left, (3) redirecting with inside foot right. 100 reps. Focus on scanning before touching.',
      },
      quizIds: ['te002', 'te027', 'te029'],
    },
    {
      id: 'tec-l02',
      day: 2,
      title: 'Passing — The Language of Football',
      subtitle: 'Every pass tells a story',
      duration: '5 min',
      xp: 40,
      intro: 'Passing is not just moving the ball. It is communication — telling your teammate where to be, when to move, and what the next phase will be. The weight, direction, and timing of a pass carries information that words cannot.',
      keyPoints: [
        'Pass weight: too hard = first touch problem for teammate; too soft = defenders intercept',
        'Pass timing: early passes exploit disorganisation; later passes allow movement to develop',
        'Pass selection: safest option is not always best — sometimes risk is right',
        'Body feints before passing disguise intention and buy time',
        'Play what you see, not what you planned — read the defensive shape first',
      ],
      activity: {
        title: 'Weight and Timing Drill',
        desc: 'With a partner 15m away: pass so it arrives at exactly the right moment for them to continue moving (not stopping to wait). Vary your timing. Discuss what felt right.',
      },
      quizIds: ['te016', 'te020', 'te028'],
    },
    {
      id: 'tec-l03',
      day: 3,
      title: 'Shooting to Score',
      subtitle: 'The art and science of finishing',
      duration: '6 min',
      xp: 45,
      intro: 'Great finishers are not born with magic boots — they are players who have developed excellent technique AND excellent decision-making under pressure. The decision (placement vs power, near vs far post) is made before the ball arrives. The execution follows.',
      keyPoints: [
        'Pick your spot before the ball reaches you — keepers can\'t move until you strike',
        'Placement beats power at close range; power beats placement from distance',
        'Strike through the ball\'s centre for a straight shot; off-centre for curve',
        'Follow-through determines direction — point your toe at your target',
        'Composure: slow down mentally, even when everything speeds up around you',
      ],
      activity: {
        title: 'The 1-2-Shoot Drill',
        desc: 'Set up 8m from goal. Play a one-two with a partner and shoot first time. Focus: PICK YOUR SPOT before the pass comes back. Alternate feet. 20 reps each side.',
      },
      quizIds: ['te001', 'te004', 'te025'],
    },
    {
      id: 'tec-l04',
      day: 4,
      title: 'Dribbling — Taking Opponents On',
      subtitle: 'When and how to beat your man',
      duration: '5 min',
      xp: 40,
      intro: 'Dribbling is not about tricks — it\'s about creating space and scoring opportunities. Elite dribblers use pace, direction changes, and body feints to put defenders in impossible positions. The decision of WHEN to dribble is as important as the skill itself.',
      keyPoints: [
        'Dribble when: 1v1 wide with space, when passing options are blocked, near goal with time',
        'Don\'t dribble when: under pressure in your own half, when a pass creates a better chance',
        'Change of pace is the most effective weapon — slow down to speed up',
        'Use your body to protect the ball while scanning for the next move',
        'The Cruyff turn, step-over, and shoulder drop are effective because they exploit timing not trickery',
      ],
      activity: {
        title: 'Speed/Direction Slalom',
        desc: 'Set 6 cones 1.5m apart. Slalom at 70% speed, accelerate explosively out of the last cone. Focus on keeping the ball close with each touch. Repeat 5x each direction.',
      },
      quizIds: ['te003', 'te018', 'te023'],
    },
  ],

  // ── PHYSICAL LESSONS ──────────────────────────────────────────────
  physical: [
    {
      id: 'phy-l01',
      day: 1,
      title: 'Building Your Football Engine',
      subtitle: 'Aerobic base — the foundation of everything',
      duration: '5 min',
      xp: 40,
      intro: 'Elite footballers can cover 10-13km per match and repeat this effort 30-50 times a season. That requires a powerful aerobic engine. But football fitness is not just long-distance running — it\'s the ability to repeat high-intensity sprints with short recovery.',
      keyPoints: [
        'Aerobic base: can sustain 70-85% max heart rate for 90 minutes',
        'Anaerobic capacity: short explosive bursts (sprints, pressing) up to 95% max HR',
        'A midfielder averages one sprint every 90 seconds — and must recover each time',
        'Wingers and strikers sprint more; centre-backs and midfielders cover more total distance',
        'The Yo-Yo test is used at elite level to measure football-specific fitness',
      ],
      activity: {
        title: '5-min Interval Run',
        desc: 'Find a straight 30m space. Sprint 30m, walk back (recovery). Repeat for 5 minutes. Count your sprints. Aim to maintain the same quality on sprint 15 as sprint 1. Rest, then try again in 3 days.',
      },
      quizIds: ['ph001', 'ph002', 'ph003'],
    },
    {
      id: 'phy-l02',
      day: 2,
      title: 'Injury Prevention Fundamentals',
      subtitle: 'Stay fit to stay on the pitch',
      duration: '5 min',
      xp: 40,
      intro: 'The best ability is availability. More careers are limited by injuries than lack of talent. Modern science has given us the tools to dramatically reduce injury risk — but only if players take prevention as seriously as training.',
      keyPoints: [
        'Hamstring injuries: most common — eccentric training (Nordic curls) reduces risk by 50%+',
        'Warm-up quality: FIFA 11+ programme has been shown to reduce injuries by up to 50%',
        'Sleep: 8+ hours reduces injury rate significantly — sleep is when you actually recover',
        'Load management: sudden spikes in training volume are a major injury predictor',
        'Deceleration training is now recognised as critical — more injuries happen when slowing down',
      ],
      activity: {
        title: 'Nordic Curl Progression',
        desc: 'Kneel on a soft surface. Have someone hold your ankles. Lean forward slowly, resisting with hamstrings. Lower as slowly as possible. Catch yourself with hands. Build to 3x5 reps. This exercise alone can halve your hamstring injury risk.',
      },
      quizIds: ['ph004', 'ph007', 'ph018'],
    },
  ],

  // ── PSYCHOLOGY LESSONS ────────────────────────────────────────────
  psychology: [
    {
      id: 'psy-l01',
      day: 1,
      title: 'Developing Match Composure',
      subtitle: 'The calm that creates clarity',
      duration: '5 min',
      xp: 40,
      intro: 'Composure is the most misunderstood quality in football. People think you either have it or you don\'t. The reality: composure is a learned skill that can be trained, just like passing or shooting. The most composed players have deliberate mental routines that slow their perception of time under pressure.',
      keyPoints: [
        'Breathe: a slow exhale activates the parasympathetic system — literally calms you physiologically',
        'Focus on the process, not the outcome: "pass to feet" not "don\'t make a mistake"',
        'Pre-shot routine: players like Robben had identical preparation sequences — creates automatic execution',
        'Reframe pressure as excitement — the physiological sensation is identical',
        'Mistakes are data: analyse them calmly, then let them go completely',
      ],
      activity: {
        title: 'The Pressure Practice Drill',
        desc: 'Ask a friend to watch and commentate loudly as you perform a technical skill. Shoot, dribble or pass under this artificial pressure. Practice your breathing routine before each attempt. Notice how it changes.',
      },
      quizIds: ['ps002', 'ps005', 'ps006'],
    },
  ],

  // ── RULES LESSONS ─────────────────────────────────────────────────
  rules: [
    {
      id: 'rul-l01',
      day: 1,
      title: 'The Offside Rule — Explained Simply',
      subtitle: 'The most debated law in football',
      duration: '5 min',
      xp: 40,
      intro: 'The offside rule is simultaneously the most important and most misunderstood law in football. Millions of fans argue about it every week — yet the actual rule is quite precise. VAR has made its application even more technical.',
      keyPoints: [
        'A player is offside if any body part that CAN legally score is ahead of the second-last defender WHEN the ball is played',
        'Being offside is not an offence — interfering with play is',
        'You cannot be offside from a goal kick, corner kick, or throw-in',
        'VAR measures the exact moment the pass is played — often freezing the frame',
        'A player in an offside position who then drops back onside can still be penalised if involved',
      ],
      activity: {
        title: 'Offside Scenario Test',
        desc: 'Look up 5 VAR offside decisions from this season. For each one, before reading the explanation: was it offside? Which body part was ahead? At what moment was the ball played? Check your answers.',
      },
      quizIds: ['ru009', 'ru024', 'ru025'],
    },
  ],

  // ── HISTORY LESSONS ────────────────────────────────────────────────
  history: [
    {
      id: 'his-l01',
      day: 1,
      title: 'Total Football — The Revolution',
      subtitle: 'How the Netherlands changed everything',
      duration: '6 min',
      xp: 45,
      intro: 'In the 1970s, the Netherlands and Ajax introduced an idea that would permanently change how football was played and thought about. Total Football — the idea that any player could play any position, that the game was about space rather than positions — was not just a tactic. It was a philosophy.',
      keyPoints: [
        'Johan Cruyff was Total Football\'s greatest practitioner — he could play anywhere, see everything',
        'Rinus Michels, Ajax and Netherlands manager, developed the system: press, create space, interchange',
        'The 1974 World Cup saw Total Football at its peak — Netherlands lost the final but revolutionised the sport',
        'It influenced Pep Guardiola\'s tiki-taka at Barcelona and modern positional play globally',
        'Key principle: don\'t run to the ball — run to where the space will be',
      ],
      activity: {
        title: 'Watch "Total Football" Highlights',
        desc: 'Find the 1974 Netherlands World Cup highlights on YouTube. Watch specifically for position interchange — who drops, who fills in. Count how many times Cruyff appears in unexpected positions.',
      },
      quizIds: ['ta037', 'hi035', 'ta042'],
    },
  ],

  // ── ANALYSIS LESSONS ──────────────────────────────────────────────
  analysis: [
    {
      id: 'ana-l01',
      day: 1,
      title: 'Understanding xG',
      subtitle: 'The stat that changed how we evaluate football',
      duration: '5 min',
      xp: 40,
      intro: 'Expected Goals (xG) is the most important new metric in football. It tells you not just what happened, but what should have happened — the quality of the chances created. A team can win 1-0 but have 0.3 xG vs 2.8 xG against. Who was better? xG tells you.',
      keyPoints: [
        'xG of 1.0 means a shot should be scored 100% of the time (a tap-in with the goal open)',
        'A typical league goal has xG of around 0.10-0.15 — a 1-in-10 chance',
        'Penalty = 0.76 xG. Not a guaranteed goal — keeper saves about 24%',
        'Players who consistently score above their xG are either elite or lucky — stats resolve over time',
        'Teams with higher xG than goals conceded are typically performing better than the table suggests',
      ],
      activity: {
        title: 'xG Table Analysis',
        desc: 'Find an xG table for the current league season (fbref.com). Find three teams whose actual points differ most from their expected points. What might explain the difference?',
      },
      quizIds: ['an001', 'an002', 'an015'],
    },
  ],

  // ── ACADEMY LESSONS ────────────────────────────────────────────────
  academy: [
    {
      id: 'aca-l01',
      day: 1,
      title: 'The Pathway to Professional Football',
      subtitle: 'What elite development actually looks like',
      duration: '6 min',
      xp: 45,
      intro: 'Thousands of players join academies every year. Fewer than 1% become professional footballers. But the journey — and what you learn from it — is valuable regardless. Understanding how elite development works gives you an edge, whether you\'re a player, parent or coach.',
      keyPoints: [
        'In England, academies have four phases: Foundation (U6-U11), Youth Development (U12-U16), Professional Development (U17-U21)',
        'The EPPP grades academies 1-4; Category 1 academies can scout nationally, Category 4 only locally',
        'Being released is not the end: many Premier League players were released as teenagers',
        'Late developers: puberty timing dramatically affects youth performance — patient clubs win long-term',
        'What really predicts success: coachability, resilience, love of the game, work ethic — not youth performance',
      ],
      activity: {
        title: 'Research a Late Developer',
        desc: 'Find the story of one professional footballer who was released from an academy as a teenager and made it anyway. What did they do differently? What can you learn from their mindset?',
      },
      quizIds: ['ac001', 'ac006', 'ac012'],
    },
  ],

};

export function getTodayLesson(category) {
  const lessons = LESSONS[category] || LESSONS.tactics;
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  return lessons[dayOfYear % lessons.length];
}

export function getLessonById(id) {
  for (const cat of Object.values(LESSONS)) {
    const found = cat.find(l => l.id === id);
    if (found) return found;
  }
  return null;
}

export const ALL_LESSONS = Object.values(LESSONS).flat();
