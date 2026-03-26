/*
  PitchIQ · data-drills.js
  Positional drill definitions. Each drill has steps a player follows,
  linked to a position and difficulty level.
*/

export const DRILLS = {
  GK: [
    { id:'gk01', name:'Reflex Save Drill', level:1, xp:30, steps:['Stand on goal line','Coach/partner shoots low left','Dive and save','Reset — repeat right side','Alternate 10 reps each side'], tip:'Keep your weight on your toes.' },
    { id:'gk02', name:'Distribution Arc',  level:2, xp:40, steps:['Place 4 cones in an arc 25m out','Roll ball to first cone target','Throw overarm to second','Kick to third','Volley to fourth'], tip:'Accuracy beats distance.' },
  ],
  CB: [
    { id:'cb01', name:'1v1 Defending',     level:1, xp:30, steps:['Attacker approaches from 15m','Stay on your feet, show outside','Jockey, stay patient','Win the ball cleanly or force wide','Repeat 8 times'], tip:'Never dive in — stay goal-side.' },
    { id:'cb02', name:'Passing Out Build', level:2, xp:40, steps:['Receive from keeper','Look up, scan left and right','Drive forward 5m with the ball','Play into CM or CM2','Reset and repeat with switch'], tip:'First touch sets the tempo.' },
  ],
  CM: [
    { id:'cm01', name:'Box-to-Box Shuttle', level:1, xp:30, steps:['Sprint from own box to halfway','Receive pass, turn','Drive forward 20m','Pass into forward zone','Recover back to own box'], tip:'Manage your engine — pace yourself.' },
    { id:'cm02', name:'Combination Play',   level:2, xp:40, steps:['Receive pass to feet','Quick lay-off to partner','Make overlapping run','Receive return pass on the move','Shoot or cross'], tip:'Think 2 moves ahead.' },
  ],
  ST: [
    { id:'st01', name:'Finishing Circuit',  level:1, xp:30, steps:['Receive low pass into feet','Control and shoot low corners','1 touch finish from cross','Turn and shoot from square pass','Head from corner — 10 reps each'], tip:'Pick your spot before the ball arrives.' },
    { id:'st02', name:'Movement Patterns',  level:2, xp:40, steps:['Make diagonal run off shoulder of defender','Time run to beat offside','Receive ball in behind','Compose yourself','Slot finish'], tip:'The run is more important than the finish.' },
  ],
  DEFAULT: [
    { id:'def01', name:'Passing Accuracy',  level:1, xp:25, steps:['Set up 6 cones in pairs, 15m apart','Short pass between pair A','Move to pair B — longer pass','Move to pair C — driven pass','Repeat circuit 5 times'], tip:'Follow through toward your target.' },
    { id:'def02', name:'Dribbling Course',  level:1, xp:25, steps:['Place 8 cones 1.5m apart','Dribble through slalom at pace','Open body towards next gate','Accelerate away at end','Rest 30s — repeat 5 times'], tip:'Use both feet equally.' },
  ],
};

export function getDrillsForPosition(position) {
  return DRILLS[position] || DRILLS.DEFAULT;
}

export function getDailyDrill(position) {
  const drills = getDrillsForPosition(position);
  const day    = new Date().getDay();
  return drills[day % drills.length];
}
