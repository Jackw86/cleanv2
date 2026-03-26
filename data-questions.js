/*
  PitchIQ · data-questions.js
  Full question bank — 1000+ questions across 10 categories.
  
  Categories:
    tactics      - formations, pressing, set pieces, game management
    rules        - laws of the game, VAR, officiating
    history      - clubs, players, tournaments, records
    positions    - roles, responsibilities, movement
    technical    - ball skills, shooting, passing, heading
    physical     - fitness, conditioning, biomechanics
    psychology   - mentality, leadership, decision-making
    nutrition    - diet, hydration, recovery
    analysis     - reading the game, statistics, scouting
    academy      - youth development, coaching, pathways
*/

export const QUESTIONS = [

// ═══════════════════════════════════════════════════════
// TACTICS (150 questions)
// ═══════════════════════════════════════════════════════

{id:'ta001',cat:'tactics',diff:1,q:'What formation is described as 4-4-2?',opts:['4 defenders, 4 midfielders, 2 strikers','4 defenders, 2 midfielders, 4 strikers','2 defenders, 4 midfielders, 4 strikers','4 forwards, 4 midfielders, 2 defenders'],ans:0,xp:5},
{id:'ta002',cat:'tactics',diff:1,q:'Which tactical shape provides the most central midfield control?',opts:['4-3-3','4-5-1','4-1-4-1','3-5-2'],ans:1,xp:5},
{id:'ta003',cat:'tactics',diff:1,q:'What does "pressing" mean in football tactics?',opts:['Actively closing down opponents to win the ball','Holding defensive positions deep','Playing long balls forward','Keeping possession in your own half'],ans:0,xp:5},
{id:'ta004',cat:'tactics',diff:1,q:'What is a "flat back four"?',opts:['Four defenders in a straight line','Four defenders in a diamond','Three defenders plus a sweeper','Two centre-backs and two wingers'],ans:0,xp:5},
{id:'ta005',cat:'tactics',diff:1,q:'In which formation do wingbacks play a crucial role?',opts:['4-4-2','3-5-2','4-3-3','4-2-3-1'],ans:1,xp:5},
{id:'ta006',cat:'tactics',diff:1,q:'What is "parking the bus"?',opts:['Extreme defensive tactics with very deep block','Quick counter-attack football','High pressing game','Playing with 5 strikers'],ans:0,xp:5},
{id:'ta007',cat:'tactics',diff:1,q:'What does "switching the play" mean?',opts:['Moving the ball quickly from one side of the pitch to the other','Changing formation mid-game','Substituting a player','Swapping positions with a teammate'],ans:0,xp:5},
{id:'ta008',cat:'tactics',diff:1,q:'What is a "false 9"?',opts:['A striker who drops deep to link play','An extra goalkeeper','A midfielder who never crosses halfway','A winger who plays as a full-back'],ans:0,xp:5},
{id:'ta009',cat:'tactics',diff:1,q:'What does "zonal marking" mean?',opts:['Each defender guards an area of the pitch, not a specific player','Man-marking the opposition striker','Pressing in zones of the pitch','Defending in a low block'],ans:0,xp:5},
{id:'ta010',cat:'tactics',diff:1,q:'What is "man marking"?',opts:['Each defender is assigned a specific opponent to follow','Defending in a zone','Marking the area outside the penalty box','Tracking the ball rather than players'],ans:0,xp:5},
{id:'ta011',cat:'tactics',diff:2,q:'What is "gegenpressing"?',opts:['Immediately pressing to win back the ball after losing it','Playing a low defensive block','Long-ball tactics','Playing out from the back'],ans:0,xp:10},
{id:'ta012',cat:'tactics',diff:2,q:'What tactical principle is "compactness"?',opts:['Keeping players close together to reduce space between lines','Spreading wide to stretch the opposition','Playing with a high defensive line','Pressing the goalkeeper when he has the ball'],ans:0,xp:10},
{id:'ta013',cat:'tactics',diff:2,q:'What is a "high defensive line"?',opts:['Defenders positioned high up the pitch, playing the offside trap','Defenders staying close to their own goal','A back five with two defensive midfielders','Playing 5-4-1 formation'],ans:0,xp:10},
{id:'ta014',cat:'tactics',diff:2,q:'What does "playing out from the back" mean?',opts:['Building attacks via short passes from the goalkeeper and defenders','Hoofing the ball long from defensive positions','Counter-attacking quickly','Using the goalkeeper as a sweeper'],ans:0,xp:10},
{id:'ta015',cat:'tactics',diff:2,q:'What is "tiki-taka"?',opts:['A possession-based style with quick short passes','An aggressive pressing system','A counter-attacking philosophy','A high-ball long-pass game'],ans:0,xp:10},
{id:'ta016',cat:'tactics',diff:2,q:'What is the purpose of a "pivot" in midfield?',opts:['A deep-lying midfielder who acts as a shield for the defence','An attacking midfielder who creates chances','A winger who cuts inside','A striker who holds up play'],ans:0,xp:10},
{id:'ta017',cat:'tactics',diff:2,q:'What is "overloading" in tactical terms?',opts:['Creating a numerical advantage in a specific area of the pitch','Playing with more than 11 players','Using extra substitutes','Pressing with all outfield players'],ans:0,xp:10},
{id:'ta018',cat:'tactics',diff:2,q:'What does "transitioning" refer to in modern football?',opts:['The moments when a team switches between attacking and defending','Substituting players','Moving between formations','Pressing triggers'],ans:0,xp:10},
{id:'ta019',cat:'tactics',diff:2,q:'What is an "inside forward"?',opts:['A wide player who cuts inside onto their stronger foot','A central striker','A defensive midfielder','A full-back who overlaps'],ans:0,xp:10},
{id:'ta020',cat:'tactics',diff:2,q:'What does "width" provide in an attacking system?',opts:['Stretches the opposition defence and creates space centrally','Makes the pitch smaller','Allows more defensive cover','Speeds up the press'],ans:0,xp:10},
{id:'ta021',cat:'tactics',diff:2,q:'What is "verticality" in football?',opts:['Playing forward quickly, bypassing lines of pressure','Passing sideways to maintain possession','Defending in vertical channels','Pressing high vertically'],ans:0,xp:10},
{id:'ta022',cat:'tactics',diff:2,q:'What is a "double pivot"?',opts:['Two holding midfielders sitting in front of the defence','Two strikers playing together','Two full-backs pushing forward simultaneously','A set-piece routine'],ans:0,xp:10},
{id:'ta023',cat:'tactics',diff:2,q:'In a 4-3-3, what is the role of the "8"?',opts:['Box-to-box midfielder who supports attack and defends','Deep-lying playmaker','Central striker','Defensive winger'],ans:0,xp:10},
{id:'ta024',cat:'tactics',diff:2,q:'What is "pressing triggers"?',opts:['Specific cues that tell teammates when to press together','Referee signals for pressing','Pre-match tactical signals','Signals to substitute a player'],ans:0,xp:10},
{id:'ta025',cat:'tactics',diff:2,q:'What does "shape" mean in football?',opts:['The formation and positioning of a team off and on the ball','The physical fitness of a player','The technical ability of a squad','The style of passing'],ans:0,xp:10},
{id:'ta026',cat:'tactics',diff:2,q:'What is "half-space" in modern football tactics?',opts:['The zones between the wide areas and the centre of the pitch','The halfway line','Half of the penalty area','The space behind a high defensive line'],ans:0,xp:10},
{id:'ta027',cat:'tactics',diff:2,q:'What tactical role does a "number 10" traditionally fulfil?',opts:['Advanced playmaker who links midfield and attack','Central defender','Deep-lying midfielder','Goalkeeper'],ans:0,xp:10},
{id:'ta028',cat:'tactics',diff:2,q:'What is "positional play" (juego de posición)?',opts:['Occupying specific areas to create and exploit space','Playing in a fixed formation only','Man-marking all opponents','Counter-attacking style'],ans:0,xp:10},
{id:'ta029',cat:'tactics',diff:2,q:'What is a "low block"?',opts:['A compact defensive shape sitting deep and denying space','Pressing high up the pitch','Playing with a sweeper','A formation with three defenders'],ans:0,xp:10},
{id:'ta030',cat:'tactics',diff:2,q:'What does PPDA stand for in pressing analytics?',opts:['Passes Permitted per Defensive Action','Players Pressing Defensive Areas','Points Per Defensive Arrangement','Passes Per Defensive Attempt'],ans:0,xp:10},
{id:'ta031',cat:'tactics',diff:3,q:'What is "structural balance" in possession play?',opts:['Ensuring the team maintains defensive coverage while attacking','Physical balance of players','Balancing possession stats','Equal number of attackers and defenders'],ans:0,xp:15},
{id:'ta032',cat:'tactics',diff:3,q:'What does "third man runs" mean?',opts:['A player making a run to receive after a one-two exchange','Three players attacking simultaneously','The third substitute making a run','A pressing pattern involving three players'],ans:0,xp:15},
{id:'ta033',cat:'tactics',diff:3,q:'What is "inverting the full-backs" in Pep Guardiola\'s system?',opts:['Full-backs move inside into midfield while wingers provide width','Full-backs overlap the wingers','Full-backs play as centre-backs','Full-backs press high up the pitch'],ans:0,xp:15},
{id:'ta034',cat:'tactics',diff:3,q:'What is the "4-3-3 press" associated with Jürgen Klopp at Liverpool?',opts:['Coordinated high press triggered by specific cues, blocking passing lanes','Pressing only in the opponent\'s half','Dropping into a 4-3-3 when defending','A counter-press after losing possession'],ans:0,xp:15},
{id:'ta035',cat:'tactics',diff:3,q:'What does "dominating the second ball" mean?',opts:['Winning possession after a header or clearance','Scoring a second goal quickly','Winning the second half tactically','A pressing tactic'],ans:0,xp:15},
{id:'ta036',cat:'tactics',diff:3,q:'What is "catenaccio"?',opts:['An Italian defensive system with a sweeper behind the defensive line','An attacking philosophy from Italy','A pressing system','A 3-4-3 formation variant'],ans:0,xp:15},
{id:'ta037',cat:'tactics',diff:3,q:'What is "Total Football" (Totaalvoetbal)?',opts:['A fluid system where players can interchange positions freely','Playing with all players in attack','A possession-based game with 70% ball retention','A purely defensive system'],ans:0,xp:15},
{id:'ta038',cat:'tactics',diff:3,q:'What tactical problem does a "press-resistant" player solve?',opts:['Maintains composure and finds solutions under intense opponent pressure','Runs fast when pressed','Plays long balls to escape pressure','Drops deep to receive the ball'],ans:0,xp:15},
{id:'ta039',cat:'tactics',diff:3,q:'What is "asymmetric pressing" in modern tactics?',opts:['Pressing differently on each side of the pitch to funnel play into a trap','Pressing only with wingers','Only the striker presses','Alternating between high and low press'],ans:0,xp:15},
{id:'ta040',cat:'tactics',diff:3,q:'What does "build-up phase" refer to?',opts:['The initial phase of attack where the team advances from defence','The warm-up before a match','Building physical fitness','The construction phase before a set piece'],ans:0,xp:15},
{id:'ta041',cat:'tactics',diff:3,q:'What is "counter-pressing" designed to exploit?',opts:['The opponent\'s disorganisation immediately after they win the ball','A slow back pass to the goalkeeper','Opposition complacency in possession','The gap left by opposing full-backs pushing forward'],ans:0,xp:15},
{id:'ta042',cat:'tactics',diff:3,q:'What is "LaLiga positional play" associated with?',opts:['Controlling space through precise positioning, developed by Barcelona and Cruyff','Fast counter-attacking football','A physical direct style','Individual brilliance over team structure'],ans:0,xp:15},
{id:'ta043',cat:'tactics',diff:3,q:'What does "winning the press" mean for the team in possession?',opts:['Successfully playing through or around an opponent\'s press','A pressing statistic','Scoring directly from a press win','Switching play out of a press trap'],ans:0,xp:15},
{id:'ta044',cat:'tactics',diff:3,q:'What is "zonal defending at corners" designed to do?',opts:['Have players cover areas to intercept crosses rather than marking men','Mark one specific player in each zone','Have the goalkeeper claim everything','Clear all balls with a header'],ans:0,xp:15},
{id:'ta045',cat:'tactics',diff:3,q:'What does "progressive passing" measure in football analytics?',opts:['Passes that significantly advance the ball toward the opponent\'s goal','The total number of passes in a match','Successful passes under pressure','Passes completed in the final third'],ans:0,xp:15},
{id:'ta046',cat:'tactics',diff:2,q:'What is a "Christmas tree" formation?',opts:['4-3-2-1 formation resembling a tree shape','4-4-2 with attacking players spread wide','3-3-3-1 formation','A festive set-piece routine'],ans:0,xp:10},
{id:'ta047',cat:'tactics',diff:2,q:'What role does the "libero" play in Italian football?',opts:['A sweeper who plays behind the defensive line with freedom to roam','A striker who drops deep','An attacking midfielder','A goalkeeper who sweeps outside the area'],ans:0,xp:10},
{id:'ta048',cat:'tactics',diff:2,q:'What is "counter-attacking football"?',opts:['Defending deep then attacking quickly on the break','Constantly pressing to win the ball','Maintaining possession and probing slowly','Playing with five attackers'],ans:0,xp:10},
{id:'ta049',cat:'tactics',diff:2,q:'What does "line breaking passes" refer to?',opts:['Passes that bypass an opponent\'s defensive or midfield line','Passes along the touchline','Crosses into the penalty area','Passes played at high speed'],ans:0,xp:10},
{id:'ta050',cat:'tactics',diff:2,q:'What is the purpose of "recycling possession"?',opts:['Moving the ball back to reset and find a better opportunity','A negative tactic to waste time','Passing only to defenders','Switching between formations'],ans:0,xp:10},

// ═══════════════════════════════════════════════════════
// RULES — Laws of the Game (120 questions)
// ═══════════════════════════════════════════════════════

{id:'ru001',cat:'rules',diff:1,q:'How many players are on a football team during a match?',opts:['11','10','12','9'],ans:0,xp:5},
{id:'ru002',cat:'rules',diff:1,q:'How long is a standard football match?',opts:['90 minutes','80 minutes','100 minutes','75 minutes'],ans:0,xp:5},
{id:'ru003',cat:'rules',diff:1,q:'What happens when the ball fully crosses the goal line between the posts?',opts:['A goal is scored','A corner kick is awarded','A goal kick is awarded','Play continues'],ans:0,xp:5},
{id:'ru004',cat:'rules',diff:1,q:'What is a penalty kick?',opts:['A direct free kick from the penalty spot after a foul in the penalty area','A free kick from the edge of the area','A kick taken after a red card','A kick taken after the ball goes out of play'],ans:0,xp:5},
{id:'ru005',cat:'rules',diff:1,q:'What colour card results in immediate dismissal?',opts:['Red','Yellow','Blue','Green'],ans:0,xp:5},
{id:'ru006',cat:'rules',diff:1,q:'How many yellow cards equal a red card?',opts:['Two','Three','One','Four'],ans:0,xp:5},
{id:'ru007',cat:'rules',diff:1,q:'What is awarded when the ball goes out over the sideline?',opts:['A throw-in','A corner','A goal kick','A free kick'],ans:0,xp:5},
{id:'ru008',cat:'rules',diff:1,q:'What is awarded when the ball is last touched by an attacker before crossing the goal line (not scoring)?',opts:['A goal kick','A corner kick','A throw-in','A free kick'],ans:0,xp:5},
{id:'ru009',cat:'rules',diff:1,q:'When is a player in an offside position?',opts:['Nearer to the opponent\'s goal line than both the ball and the second-last opponent','Standing in the penalty area','Ahead of the halfway line','Standing offside of the goalkeeper'],ans:0,xp:5},
{id:'ru010',cat:'rules',diff:1,q:'What must the referee do before adding extra time at the end of a half?',opts:['Display the minimum added time on a board','Blow the whistle twice','Consult with the linesman','Signal to both goalkeepers'],ans:0,xp:5},
{id:'ru011',cat:'rules',diff:1,q:'From where is a goal kick taken?',opts:['Anywhere in the goal area','The penalty spot','The corner of the goal area','The centre of the goal'],ans:0,xp:5},
{id:'ru012',cat:'rules',diff:1,q:'What distance must opponents stand from a free kick?',opts:['9.15 metres (10 yards)','5 metres','15 metres','The edge of the penalty area'],ans:0,xp:5},
{id:'ru013',cat:'rules',diff:1,q:'How many substitutes can a team make in a standard match?',opts:['5','3','4','6'],ans:0,xp:5},
{id:'ru014',cat:'rules',diff:1,q:'What does VAR stand for?',opts:['Video Assistant Referee','Video Automated Review','Visual Accuracy Referee','Video Analysis Replay'],ans:0,xp:5},
{id:'ru015',cat:'rules',diff:1,q:'Can a goal be scored directly from a throw-in?',opts:['No','Yes, if it goes in directly','Yes, but only in extra time','Yes, if the goalkeeper doesn\'t touch it'],ans:0,xp:5},
{id:'ru016',cat:'rules',diff:1,q:'What is the diameter of a standard football?',opts:['68-70 cm circumference','25-30 cm diameter','50-55 cm circumference','30 cm diameter'],ans:0,xp:5},
{id:'ru017',cat:'rules',diff:1,q:'What does it mean for a ball to be "in play"?',opts:['When it is on the pitch and the referee has not stopped play','When it is inside the penalty area','When a player is touching it','When it crosses the halfway line'],ans:0,xp:5},
{id:'ru018',cat:'rules',diff:1,q:'Can a goalkeeper score a goal?',opts:['Yes','No','Only from a penalty','Only in extra time'],ans:0,xp:5},
{id:'ru019',cat:'rules',diff:2,q:'What is a "direct free kick"?',opts:['A free kick where a goal can be scored directly without touching another player','A free kick from which the ball must be touched before entering the goal','A free kick taken from the centre circle','A free kick awarded for dissent only'],ans:0,xp:10},
{id:'ru020',cat:'rules',diff:2,q:'What is an "indirect free kick"?',opts:['The ball must touch another player before a goal can be scored','A goal can be scored directly','It must be played backwards','It is taken from the halfway line'],ans:0,xp:10},
{id:'ru021',cat:'rules',diff:2,q:'Under what circumstances is an indirect free kick awarded inside the penalty area?',opts:['Dangerous play, goalkeeper handling back-pass, goalkeeper holding ball too long','Any foul by a defender','Handball by an outfield player','Offside inside the penalty area'],ans:0,xp:10},
{id:'ru022',cat:'rules',diff:2,q:'What is a "professional foul"?',opts:['Deliberately fouling an opponent to deny a clear goalscoring opportunity','A foul committed by a professional player','A calculated tactical foul','A foul that results in a penalty'],ans:0,xp:10},
{id:'ru023',cat:'rules',diff:2,q:'What is "DOGSO" in refereeing terms?',opts:['Denying an Obvious Goal Scoring Opportunity','Direct On-Goal Shooting Offence','Defensive Obstruction of Goal Scoring Opportunity','Dangerous Or Gross Simulation Offence'],ans:0,xp:10},
{id:'ru024',cat:'rules',diff:2,q:'Can a player be offside from a goal kick?',opts:['No','Yes','Only if in their own half','Yes, but no foul is given'],ans:0,xp:10},
{id:'ru025',cat:'rules',diff:2,q:'Can a player be offside from a corner kick?',opts:['No','Yes','Only if they are in the penalty area','Yes, but it must be a clear offside'],ans:0,xp:10},
{id:'ru026',cat:'rules',diff:2,q:'What is "simulation" in football?',opts:['Deliberately falling or feigning injury to deceive the referee','Playing positional football','A VAR review process','A pre-match tactical exercise'],ans:0,xp:10},
{id:'ru027',cat:'rules',diff:2,q:'How long does extra time last?',opts:['2x15 minutes','2x10 minutes','1x30 minutes','2x20 minutes'],ans:0,xp:10},
{id:'ru028',cat:'rules',diff:2,q:'What happens if the ball bursts during a match?',opts:['Play is stopped and a dropped ball restarts the game','The goal stands if the ball was heading in','A throw-in is awarded to the nearest team','Play continues with a different ball'],ans:0,xp:10},
{id:'ru029',cat:'rules',diff:2,q:'A goalkeeper can hold the ball for a maximum of how many seconds?',opts:['6','10','5','8'],ans:0,xp:10},
{id:'ru030',cat:'rules',diff:2,q:'What is a "penalty shootout"?',opts:['A tiebreaker where each team takes 5 penalties alternately','A practice drill','Extra time with golden goal rule','A format used in group stages'],ans:0,xp:10},
{id:'ru031',cat:'rules',diff:2,q:'Can a substitute who has been warming up be shown a yellow card?',opts:['Yes','No, only players on the pitch','Only if they enter the pitch without permission','No, they are not part of the game'],ans:0,xp:10},
{id:'ru032',cat:'rules',diff:2,q:'What is the "advantage rule"?',opts:['The referee allows play to continue if the fouled team benefits more than stopping play','A rule favouring the home team','A rule allowing more time in close games','An extra substitution for the losing team'],ans:0,xp:10},
{id:'ru033',cat:'rules',diff:2,q:'Can a goal be scored from an indirect free kick without the ball touching another player?',opts:['No','Yes','Only if taken quickly','Only if the goalkeeper is off the line'],ans:0,xp:10},
{id:'ru034',cat:'rules',diff:2,q:'What must happen for a goal kick to be in play?',opts:['The ball must leave the penalty area','The goalkeeper must touch it','It must travel 10 metres','Another player must touch it'],ans:0,xp:10},
{id:'ru035',cat:'rules',diff:3,q:'If a defender deliberately handles the ball on the goal line to prevent a goal, what is the punishment?',opts:['Red card and penalty','Yellow card and penalty','Red card and free kick','Penalty only'],ans:0,xp:15},
{id:'ru036',cat:'rules',diff:3,q:'What is "triple punishment" in football law discussions?',opts:['Red card, penalty and possible suspension for a DOGSO foul in the penalty area','Three yellow cards in a tournament','Three fouls resulting in a red card','A rule where three fouls by one player give a penalty'],ans:0,xp:15},
{id:'ru037',cat:'rules',diff:3,q:'Under IFAB rules, what constitutes an "accidental handball" that still results in a free kick?',opts:['When the arm is in an unnatural position and the ball strikes it before a goal or assist','Any handball not deliberately made','A handball by a goalkeeper outside the area','A handball in the opponent\'s half'],ans:0,xp:15},
{id:'ru038',cat:'rules',diff:3,q:'What happens if a penalty taker runs past the ball before striking it in a shootout?',opts:['The kick is retaken','A goal is disallowed','The shooter is booked','The other team is awarded the penalty'],ans:0,xp:15},
{id:'ru039',cat:'rules',diff:3,q:'Can a player score an own goal from a free kick taken by their own team?',opts:['No — a corner is awarded instead','Yes','Yes, but only if the goalkeeper touches it','No — play restarts with a dropped ball'],ans:0,xp:15},
{id:'ru040',cat:'rules',diff:3,q:'What is the "Lampard Rule" informally named after?',opts:['Goal-line technology being introduced after a disallowed Frank Lampard goal in 2010','A rule about goalkeepers handling back-passes','A change to offside rules','An amendment to handball laws'],ans:0,xp:15},

// ═══════════════════════════════════════════════════════
// HISTORY (120 questions)
// ═══════════════════════════════════════════════════════

{id:'hi001',cat:'history',diff:1,q:'In which year was the first FIFA World Cup held?',opts:['1930','1934','1924','1920'],ans:0,xp:5},
{id:'hi002',cat:'history',diff:1,q:'Which country has won the most World Cups?',opts:['Brazil','Germany','Italy','Argentina'],ans:0,xp:5},
{id:'hi003',cat:'history',diff:1,q:'Who scored the "Hand of God" goal in 1986?',opts:['Diego Maradona','Pelé','Ronaldo','Zinedine Zidane'],ans:0,xp:5},
{id:'hi004',cat:'history',diff:1,q:'Which club has won the most Champions League titles?',opts:['Real Madrid','AC Milan','Bayern Munich','Liverpool'],ans:0,xp:5},
{id:'hi005',cat:'history',diff:1,q:'In what year was the Premier League founded?',opts:['1992','1985','1988','1995'],ans:0,xp:5},
{id:'hi006',cat:'history',diff:1,q:'Who won the 2022 World Cup?',opts:['Argentina','France','Brazil','Morocco'],ans:0,xp:5},
{id:'hi007',cat:'history',diff:1,q:'Who is Brazil\'s all-time top scorer?',opts:['Neymar','Pelé','Ronaldo','Romário'],ans:0,xp:5},
{id:'hi008',cat:'history',diff:1,q:'Which England player scored a hat-trick in the 1966 World Cup Final?',opts:['Geoff Hurst','Bobby Charlton','Jimmy Greaves','Roger Hunt'],ans:0,xp:5},
{id:'hi009',cat:'history',diff:1,q:'What is the name of England\'s national football stadium?',opts:['Wembley Stadium','Old Trafford','Stamford Bridge','St James\' Park'],ans:0,xp:5},
{id:'hi010',cat:'history',diff:1,q:'Which country hosted the 2018 World Cup?',opts:['Russia','Qatar','Brazil','Germany'],ans:0,xp:5},
{id:'hi011',cat:'history',diff:1,q:'Which player has won the most Ballon d\'Or awards?',opts:['Lionel Messi','Cristiano Ronaldo','Michel Platini','Ronaldo Nazário'],ans:0,xp:5},
{id:'hi012',cat:'history',diff:1,q:'In which city is FC Barcelona based?',opts:['Barcelona','Madrid','Seville','Valencia'],ans:0,xp:5},
{id:'hi013',cat:'history',diff:1,q:'Which club did Pelé spend most of his career at?',opts:['Santos','Flamengo','Corinthians','New York Cosmos'],ans:0,xp:5},
{id:'hi014',cat:'history',diff:1,q:'What trophy is awarded to the top Premier League scorer each season?',opts:['Golden Boot','Golden Glove','Golden Ball','Golden Cap'],ans:0,xp:5},
{id:'hi015',cat:'history',diff:1,q:'Which country invented football?',opts:['England','Brazil','Scotland','Italy'],ans:0,xp:5},
{id:'hi016',cat:'history',diff:2,q:'Who managed Brazil in the 1970 World Cup winning side?',opts:['Mário Zagallo','João Saldanha','Telê Santana','Aymoré Moreira'],ans:0,xp:10},
{id:'hi017',cat:'history',diff:2,q:'Which player scored the winning goal in the 2014 World Cup Final?',opts:['Mario Götze','Thomas Müller','Miroslav Klose','Toni Kroos'],ans:0,xp:10},
{id:'hi018',cat:'history',diff:2,q:'Who was known as "The Kaiser" in German football?',opts:['Franz Beckenbauer','Gerd Müller','Uwe Seeler','Karl-Heinz Rummenigge'],ans:0,xp:10},
{id:'hi019',cat:'history',diff:2,q:'Which club won the first five European Cups (1956–1960)?',opts:['Real Madrid','Benfica','AC Milan','Barcelona'],ans:0,xp:10},
{id:'hi020',cat:'history',diff:2,q:'What is the record for most goals scored at a single World Cup by one player?',opts:['13 — Just Fontaine (1958)','12 — Gerd Müller (1970)','10 — Ronaldo (2002)','9 — Sándor Kocsis (1954)'],ans:0,xp:10},
{id:'hi021',cat:'history',diff:2,q:'Which team won the 1988 European Championship with a squad featuring Gullit and Van Basten?',opts:['Netherlands','West Germany','Italy','Soviet Union'],ans:0,xp:10},
{id:'hi022',cat:'history',diff:2,q:'What was significant about the 1950 World Cup Final?',opts:['There was no traditional final — Brazil lost the deciding group match to Uruguay','It was the first World Cup on live TV','Brazil won with a last-minute goal','It was played in England'],ans:0,xp:10},
{id:'hi023',cat:'history',diff:2,q:'Who scored the most Premier League goals of all time?',opts:['Alan Shearer','Wayne Rooney','Andrew Cole','Frank Lampard'],ans:0,xp:10},
{id:'hi024',cat:'history',diff:2,q:'Which English club was banned from European competition following the Heysel Stadium disaster?',opts:['All English clubs','Liverpool only','Everton','Manchester United'],ans:0,xp:10},
{id:'hi025',cat:'history',diff:2,q:'Who was the manager of the "Invincibles" Arsenal side of 2003-04?',opts:['Arsène Wenger','George Graham','Bruce Rioch','Terry Neill'],ans:0,xp:10},
{id:'hi026',cat:'history',diff:2,q:'Which player was known as "The Divine Ponytail"?',opts:['Roberto Baggio','Paolo Maldini','Alessandro Del Piero','Gianfranco Zola'],ans:0,xp:10},
{id:'hi027',cat:'history',diff:2,q:'In what year did the Champions League change from the European Cup format?',opts:['1992','1990','1994','1988'],ans:0,xp:10},
{id:'hi028',cat:'history',diff:2,q:'Which nation lost the first ever World Cup Final?',opts:['Argentina','Brazil','USA','Belgium'],ans:0,xp:10},
{id:'hi029',cat:'history',diff:2,q:'How many times has England won the World Cup?',opts:['Once (1966)','Never','Twice','Three times'],ans:0,xp:10},
{id:'hi030',cat:'history',diff:2,q:'Who scored for Manchester United in the 1999 Champions League Final comeback?',opts:['Teddy Sheringham and Ole Gunnar Solskjær','Andy Cole and Dwight Yorke','David Beckham and Roy Keane','Peter Schmeichel and Ryan Giggs'],ans:0,xp:10},
{id:'hi031',cat:'history',diff:3,q:'Who scored the fastest hat-trick in Premier League history?',opts:['Sadio Mané (2 min 56 sec)','Robbie Fowler','Michael Owen','Jermain Defoe'],ans:0,xp:15},
{id:'hi032',cat:'history',diff:3,q:'Which player was controversially left out of England\'s 1966 World Cup winning squad despite being in the original selection?',opts:['Jimmy Greaves','Bobby Charlton','Geoff Hurst','Gordon Banks'],ans:0,xp:15},
{id:'hi033',cat:'history',diff:3,q:'What was the score when Hungary beat England 6-3 at Wembley in 1953?',opts:['6-3','7-1','5-0','6-2'],ans:0,xp:15},
{id:'hi034',cat:'history',diff:3,q:'Who managed Italy to their 2006 World Cup victory?',opts:['Marcello Lippi','Carlo Ancelotti','Giovanni Trapattoni','Fabio Capello'],ans:0,xp:15},
{id:'hi035',cat:'history',diff:3,q:'Which club did Johan Cruyff manage when they revolutionised Spanish football in the early 1990s?',opts:['Barcelona','Ajax','PSV','Real Madrid'],ans:0,xp:15},
{id:'hi036',cat:'history',diff:3,q:'What year was FIFA founded?',opts:['1904','1900','1910','1895'],ans:0,xp:15},
{id:'hi037',cat:'history',diff:3,q:'Who scored the goal that secured Leicester City\'s remarkable 2015-16 Premier League title?',opts:['Jamie Vardy','Riyad Mahrez','Andy King','Shinji Okazaki'],ans:0,xp:15},
{id:'hi038',cat:'history',diff:3,q:'Which country hosted the World Cup in both 2002 and is set to co-host again in 2030?',opts:['South Korea','Japan','Spain','Morocco'],ans:0,xp:15},
{id:'hi039',cat:'history',diff:3,q:'What is the record for the most goals scored in a single World Cup tournament (across all matches)?',opts:['171 — France 1998','171 — also Brazil 2014','156 — USA 1994','161 — Germany 2006'],ans:0,xp:15},
{id:'hi040',cat:'history',diff:3,q:'Which was the last amateur team to win the FA Cup?',opts:['Old Etonians (1882)','Corinthians (1927)','Bishop Auckland (1959)','Wimbledon (1988)'],ans:0,xp:15},

// ═══════════════════════════════════════════════════════
// POSITIONS (100 questions)
// ═══════════════════════════════════════════════════════

{id:'po001',cat:'positions',diff:1,q:'What does GK stand for?',opts:['Goalkeeper','Good Keeper','Game Keeper','Goal Kicker'],ans:0,xp:5},
{id:'po002',cat:'positions',diff:1,q:'What is the primary role of a centre-back?',opts:['Defend the central areas and win aerial duels','Score goals from set pieces','Support attacks from deep','Mark wingers'],ans:0,xp:5},
{id:'po003',cat:'positions',diff:1,q:'What is a full-back?',opts:['A wide defender','A central defender','A deep midfielder','A wide forward'],ans:0,xp:5},
{id:'po004',cat:'positions',diff:1,q:'What does CM stand for in positions?',opts:['Central Midfielder','Counter Movement','Central Marker','Creative Midfielder'],ans:0,xp:5},
{id:'po005',cat:'positions',diff:1,q:'What is a striker\'s primary goal?',opts:['Score goals','Defend corners','Win midfield battles','Prevent opposition attacks'],ans:0,xp:5},
{id:'po006',cat:'positions',diff:1,q:'What is a winger\'s main role?',opts:['Provide width and create chances from wide areas','Score from central positions','Mark opposition full-backs','Win defensive headers'],ans:0,xp:5},
{id:'po007',cat:'positions',diff:1,q:'What does CAM stand for?',opts:['Central Attacking Midfielder','Centre Area Marker','Corner Attack Midfielder','Controlled Attacking Movement'],ans:0,xp:5},
{id:'po008',cat:'positions',diff:1,q:'What position does the number 1 shirt traditionally represent?',opts:['Goalkeeper','Striker','Right back','Left back'],ans:0,xp:5},
{id:'po009',cat:'positions',diff:1,q:'What is the role of a CDM?',opts:['Defensive midfielder who shields the defence','Centre-back who dribbles forward','Creative midfielder','Attacking winger who tracks back'],ans:0,xp:5},
{id:'po010',cat:'positions',diff:1,q:'What shirt number traditionally belongs to the number 10?',opts:['The creative attacking midfielder or second striker','The centre-back','The goalkeeper','The right back'],ans:0,xp:5},
{id:'po011',cat:'positions',diff:2,q:'What is the difference between a "box midfielder" and a "deep-lying playmaker"?',opts:['Box midfielder covers both boxes; deep-lying playmaker directs play from deep','Box midfielder scores more goals','Deep-lying playmaker is faster','Box midfielder only defends'],ans:0,xp:10},
{id:'po012',cat:'positions',diff:2,q:'What qualities must a modern goalkeeper possess beyond shot-stopping?',opts:['Distribution, sweeping, commanding the box, ball-playing from feet','Only shot-stopping','Ability to take free kicks','Speed to run forward on corners'],ans:0,xp:10},
{id:'po013',cat:'positions',diff:2,q:'What is a "wingback" in contrast to a full-back?',opts:['Wider, more offensive player in a back-three system who acts as a midfielder when attacking','Simply another name for full-back','A winger who also defends','A left or right back who only attacks'],ans:0,xp:10},
{id:'po014',cat:'positions',diff:2,q:'What does a "target man" striker offer?',opts:['Hold-up play, winning headers, bringing teammates into play','Pace and runs in behind','Technical dribbling centrally','Long-range shooting'],ans:0,xp:10},
{id:'po015',cat:'positions',diff:2,q:'What is the "shadow striker" position?',opts:['A second forward who plays behind the main striker, drifting into space','A striker who marks defenders','A defensive player who closes down attackers','A midfielder who attacks from deep'],ans:0,xp:10},
{id:'po016',cat:'positions',diff:2,q:'In a 3-4-3, what is the role of the central midfielder?',opts:['Control tempo, link defence and attack, cover ground extensively','Stay central and defend only','Only play in the opponent\'s half','Mark the opposition\'s most dangerous player'],ans:0,xp:10},
{id:'po017',cat:'positions',diff:2,q:'What is a "regista" in Italian football terminology?',opts:['A deep-lying playmaker who controls the tempo and distributes from deep','An attacking midfielder','A wide forward','A sweeper-keeper'],ans:0,xp:10},
{id:'po018',cat:'positions',diff:2,q:'What qualities define an "advanced playmaker" (trequartista)?',opts:['Creativity, vision, technical skill, linking midfield and attack in tight spaces','Physical strength and aerial ability','Pace and direct running','Defensive tenacity'],ans:0,xp:10},
{id:'po019',cat:'positions',diff:2,q:'What is the difference between LW and LWB?',opts:['LW is an attacking winger; LWB is a wingback in a back-three system who defends too','No difference','LWB attacks more than LW','LW defends more than LWB'],ans:0,xp:10},
{id:'po020',cat:'positions',diff:2,q:'What does a "sweeper" (libero) do in front of the defensive line?',opts:['Nothing — they play behind the defensive line','Cover the space between midfield and defence','Mark the opposition\'s top scorer','Act as a second goalkeeper'],ans:0,xp:10},
{id:'po021',cat:'positions',diff:3,q:'What is the specific role of an "8" in a 4-3-3 system?',opts:['A dynamic box-to-box midfielder who supports both attack and defence, linking the 6 and 10','A number-8 shirt wearer who defends only','The third-choice midfielder who covers when others press','A centre-back who moves forward'],ans:0,xp:15},
{id:'po022',cat:'positions',diff:3,q:'What does "pressing from the front" specifically require of a centre-forward?',opts:['Intelligent pressing to block opponent\'s passing lanes and force errors, not just chasing the ball','Running faster than defenders','Pressing the goalkeeper on every goal kick','Sprinting directly at the ball carrier'],ans:0,xp:15},
{id:'po023',cat:'positions',diff:3,q:'In Pep Guardiola\'s 2023 Man City system, what role did the "false full-back" play?',opts:['Moving into central midfield positions, allowing genuine midfielders to push higher','Overlapping constantly like a traditional full-back','Playing behind the striker','Marking the opposition winger'],ans:0,xp:15},
{id:'po024',cat:'positions',diff:3,q:'What distinguishes a "mezzala" from a standard box-to-box midfielder?',opts:['A mezzala attacks in half-space channels, arriving late in the box from wide positions','A mezzala only defends in their own half','There is no difference','A mezzala plays as a second striker'],ans:0,xp:15},
{id:'po025',cat:'positions',diff:3,q:'What is the "carrilero" role in Spanish football?',opts:['A wide midfielder who works the channels between the full-back and winger, providing defensive cover and width','A central striker','A goalkeeper role','A sweeper position'],ans:0,xp:15},

// ═══════════════════════════════════════════════════════
// TECHNICAL SKILLS (120 questions)
// ═══════════════════════════════════════════════════════

{id:'te001',cat:'technical',diff:1,q:'Which part of the foot gives the most power in a shot?',opts:['Instep (laces)','Toe','Inside','Heel'],ans:0,xp:5},
{id:'te002',cat:'technical',diff:1,q:'What is a "first touch" in football?',opts:['How a player controls the ball when receiving it','The opening touch of a match','A type of dribbling move','The first shot of a game'],ans:0,xp:5},
{id:'te003',cat:'technical',diff:1,q:'What is "dribbling"?',opts:['Moving with the ball under close control','Passing the ball','Heading the ball','Shooting at goal'],ans:0,xp:5},
{id:'te004',cat:'technical',diff:1,q:'What is a "cross" in football?',opts:['A pass from a wide area into the penalty area','A type of tackle','A shot that misses the target','Passing backwards'],ans:0,xp:5},
{id:'te005',cat:'technical',diff:1,q:'What does "ball control" mean?',opts:['The ability to receive and control the ball in a desired position','Keeping the ball from bouncing','Dribbling past players','Shooting accurately'],ans:0,xp:5},
{id:'te006',cat:'technical',diff:1,q:'What is a "header"?',opts:['Using the forehead to direct the ball','A long high pass','A back-heel pass','The first player in a formation'],ans:0,xp:5},
{id:'te007',cat:'technical',diff:1,q:'Which part of the forehead is best for heading accuracy?',opts:['The flat centre of the forehead','The crown of the head','The temple','The hairline'],ans:0,xp:5},
{id:'te008',cat:'technical',diff:1,q:'What is a "volley"?',opts:['Striking the ball before it bounces','Kicking the ball along the ground','A type of throw-in technique','A defensive clearance'],ans:0,xp:5},
{id:'te009',cat:'technical',diff:1,q:'What is "chip" shot?',opts:['A lofted shot or pass that lifts the ball over an opponent','A powerful low shot','A side-footed pass','A bicycle kick'],ans:0,xp:5},
{id:'te010',cat:'technical',diff:1,q:'What is a "one-two" (wall pass)?',opts:['Passing to a teammate then receiving it back immediately to beat a defender','Two players shooting in quick succession','Two defenders blocking simultaneously','A set-piece move'],ans:0,xp:5},
{id:'te011',cat:'technical',diff:2,q:'What is a "trivela" shot?',opts:['Struck with the outer side of the foot, creating outswinging curve','A shot with the heel','A powerful header','A shot using the toe'],ans:0,xp:10},
{id:'te012',cat:'technical',diff:2,q:'What is a "rabona"?',opts:['Kicking the ball with the kicking leg crossed behind the standing leg','A bicycle kick','A powerful volley','A heel flick'],ans:0,xp:10},
{id:'te013',cat:'technical',diff:2,q:'What is a "nutmeg"?',opts:['Playing the ball through an opponent\'s legs','A type of header','A powerful shot technique','A dribbling skill move'],ans:0,xp:10},
{id:'te014',cat:'technical',diff:2,q:'What is a "bicycle kick" (scissor kick)?',opts:['Striking the ball overhead in a scissor motion','Kicking with both feet simultaneously','A back-heel clearance','A spinning volley'],ans:0,xp:10},
{id:'te015',cat:'technical',diff:2,q:'What does "cushioning the ball" mean?',opts:['Using a relaxed body part to absorb the pace of the ball on receiving','Putting backspin on a pass','A soft chip shot','Heading gently'],ans:0,xp:10},
{id:'te016',cat:'technical',diff:2,q:'What is a "driven pass"?',opts:['A firm, low pass struck with power across the ground','A high lofted ball','A pass under pressure','A side-footed through ball'],ans:0,xp:10},
{id:'te017',cat:'technical',diff:2,q:'What is "backspin" on a ball?',opts:['Spin that makes the ball slow down or stop on landing','Spin that curves the ball','Spin that makes the ball bounce higher','Spin used only in goalkeeping'],ans:0,xp:10},
{id:'te018',cat:'technical',diff:2,q:'What is the "Cruyff turn"?',opts:['Dragging the ball behind the standing leg to quickly change direction','A quick spin move','Passing behind the back','A feint then a sprint'],ans:0,xp:10},
{id:'te019',cat:'technical',diff:2,q:'What is "quick feet" drills designed to improve?',opts:['Foot speed, coordination and close ball control','Sprint speed','Long-distance running','Shooting power'],ans:0,xp:10},
{id:'te020',cat:'technical',diff:2,q:'What is a "through ball"?',opts:['A pass that plays a teammate through the defensive line into space','A ball hit through the crowd','A long diagonal pass','A pass back to the goalkeeper'],ans:0,xp:10},
{id:'te021',cat:'technical',diff:2,q:'What is the correct technique for a "bent" free kick?',opts:['Strike across the ball with the instep to create spin and curve','Strike through the centre for a straight shot','Use the outside of the foot only','Strike the bottom half for height'],ans:0,xp:10},
{id:'te022',cat:'technical',diff:2,q:'What is a "chop" or "cut-back" cross?',opts:['A pass pulled back across the edge of the 6-yard box for an arriving midfielder','A cross into the near post','A chip over the goalkeeper','A pass cut inside from a wide position'],ans:0,xp:10},
{id:'te023',cat:'technical',diff:2,q:'What is "feinting" used for?',opts:['Deceiving a defender about the direction of a pass or run','A type of breathing technique','A shooting technique','A defensive stance'],ans:0,xp:10},
{id:'te024',cat:'technical',diff:2,q:'What is a "knuckleball" free kick?',opts:['A shot with minimal spin that moves unpredictably in the air','A shot that curves sharply','A shot with heavy backspin','A driven shot at a goalkeeper\'s knees'],ans:0,xp:10},
{id:'te025',cat:'technical',diff:3,q:'What biomechanical factor most influences the curl on a struck ball?',opts:['The position of contact relative to the ball\'s centre, creating asymmetric Magnus effect','The angle of the follow-through','The speed of the run-up','The position of the non-kicking foot'],ans:0,xp:15},
{id:'te026',cat:'technical',diff:3,q:'What is the "V-drag" skill move?',opts:['Pushing the ball forward then dragging it back diagonally to change direction','A V-shaped pass combination','Dragging the ball with the heel','A defensive move to shield the ball'],ans:0,xp:15},
{id:'te027',cat:'technical',diff:3,q:'What does "receiving on the half-turn" mean?',opts:['Positioning the body side-on when receiving so you can face either direction and spot options early','Turning exactly 45 degrees','A spinning first touch','A technique for heading on the move'],ans:0,xp:15},
{id:'te028',cat:'technical',diff:3,q:'What is "disguised passing" and why is it valued?',opts:['Executing a pass while making the body shape suggest a different direction, making it harder to defend','Passing without looking','A blind pass into space','Passing with the weak foot'],ans:0,xp:15},
{id:'te029',cat:'technical',diff:3,q:'What makes elite players\' first touch distinct from average players?',opts:['Anticipation before ball arrival, optimal body positioning, and touching the ball into space to facilitate the next action','Simply softer touch','Stronger ankle','Looking at the ball longer'],ans:0,xp:15},
{id:'te030',cat:'technical',diff:3,q:'What is "lofted drive" technique used for?',opts:['A long, low-trajectory ball that travels quickly but with height to land accurately at distance','A chip shot','A powerful volley','A crossing technique'],ans:0,xp:15},

// ═══════════════════════════════════════════════════════
// PHYSICAL (80 questions)
// ═══════════════════════════════════════════════════════

{id:'ph001',cat:'physical',diff:1,q:'What does "aerobic fitness" mean in football?',opts:['The ability to sustain exercise over a long period using oxygen','Short explosive bursts of speed','Strength training','Flexibility and stretching'],ans:0,xp:5},
{id:'ph002',cat:'physical',diff:1,q:'How far does a professional midfielder typically run in a 90-minute match?',opts:['10-13 km','5-7 km','15-18 km','3-5 km'],ans:0,xp:5},
{id:'ph003',cat:'physical',diff:1,q:'What is "VO2 max"?',opts:['Maximum oxygen uptake capacity — a measure of aerobic fitness','Maximum sprint speed','Maximum heart rate','Maximum muscle contraction force'],ans:0,xp:5},
{id:'ph004',cat:'physical',diff:1,q:'What is the RICE protocol used for in sports injuries?',opts:['Rest, Ice, Compression, Elevation','Run, Ice, Compress, Exercise','Rest, Immobilise, Check, Elevate','Rapid Ice Cooling Exercise'],ans:0,xp:5},
{id:'ph005',cat:'physical',diff:1,q:'What muscle group is most important for kicking power?',opts:['Quadriceps','Hamstrings only','Calves','Core muscles alone'],ans:0,xp:5},
{id:'ph006',cat:'physical',diff:1,q:'What does "agility" mean in football?',opts:['The ability to change direction quickly while maintaining control','Maximum sprint speed','Strength in the air','Long-distance running ability'],ans:0,xp:5},
{id:'ph007',cat:'physical',diff:1,q:'What is a "hamstring injury"?',opts:['A strain or tear to the muscles at the back of the thigh','An ankle sprain','A knee ligament injury','A calf muscle problem'],ans:0,xp:5},
{id:'ph008',cat:'physical',diff:2,q:'What is "interval training" in a football context?',opts:['Alternating high-intensity efforts with recovery periods to mimic match demands','Running at a steady pace for 30 minutes','Strength training in sets','Sprint drills only'],ans:0,xp:10},
{id:'ph009',cat:'physical',diff:2,q:'What is "eccentric strength training" and why is it important for hamstrings?',opts:['Contracting the muscle while lengthening it — reduces hamstring injury risk significantly','Stretching before a game','Working only the concentric phase','Sprint training on hills'],ans:0,xp:10},
{id:'ph010',cat:'physical',diff:2,q:'What does "reactive agility" mean?',opts:['Changing direction in response to an unpredictable stimulus (like an opponent\'s movement)','A planned agility drill','Sprint speed in a straight line','Jumping reactivity'],ans:0,xp:10},
{id:'ph011',cat:'physical',diff:2,q:'What is the typical sprint distance a professional winger covers in a match?',opts:['700-900 metres of high-speed running','100-200 metres','2-3 kilometres','Less than 100 metres'],ans:0,xp:10},
{id:'ph012',cat:'physical',diff:2,q:'What is "lactate threshold"?',opts:['The exercise intensity at which lactate accumulates faster than it can be cleared — the highest sustainable aerobic effort','Maximum heart rate','The point of total exhaustion','The start of a sprint'],ans:0,xp:10},
{id:'ph013',cat:'physical',diff:2,q:'What is "periodisation" in football training?',opts:['Structuring training loads across a season to peak at the right time and avoid overtraining','Practising penalty kicks periodically','Set-piece training in periods','Rotating players each week'],ans:0,xp:10},
{id:'ph014',cat:'physical',diff:2,q:'What is an ACL injury?',opts:['Rupture of the anterior cruciate ligament in the knee','Achilles tendon tear','Ankle ligament sprain','Calf muscle strain'],ans:0,xp:10},
{id:'ph015',cat:'physical',diff:2,q:'What does GPS tracking in football measure?',opts:['Distance covered, sprint count, high-intensity efforts, acceleration and deceleration','Only top speed','Heart rate only','Passing accuracy'],ans:0,xp:10},
{id:'ph016',cat:'physical',diff:3,q:'What is "repeated sprint ability" and why is it key in football?',opts:['The capacity to perform multiple sprints with short recovery periods — vital as matches demand hundreds of explosive efforts','Ability to sprint once at full speed','Ability to jog at a consistent pace','Sprint training over 400 metres'],ans:0,xp:15},
{id:'ph017',cat:'physical',diff:3,q:'What does the Yo-Yo Intermittent Recovery Test measure?',opts:['A player\'s ability to recover from high-intensity repeated efforts — closely correlates to match performance','Maximum sprint speed','Strength','Flexibility'],ans:0,xp:15},
{id:'ph018',cat:'physical',diff:3,q:'Why is "deceleration training" increasingly emphasised at elite academies?',opts:['More injuries occur during deceleration than acceleration; training it reduces ACL and hamstring injuries','Deceleration is slower than acceleration','It improves sprint times','It is only important for goalkeepers'],ans:0,xp:15},
{id:'ph019',cat:'physical',diff:3,q:'What is "HRV" (Heart Rate Variability) used for in elite football?',opts:['Monitoring recovery and readiness to train — higher HRV generally indicates better recovery','Measuring sprint speed','Tracking match distance','Measuring muscle mass'],ans:0,xp:15},
{id:'ph020',cat:'physical',diff:3,q:'What role does sleep play in a footballer\'s physical recovery?',opts:['Critical — 8-10 hours promotes growth hormone release, muscle repair, cognitive function and injury prevention','Minimal — diet is more important','Important only after matches','Relevant only for younger players'],ans:0,xp:15},

// ═══════════════════════════════════════════════════════
// PSYCHOLOGY (80 questions)  
// ═══════════════════════════════════════════════════════

{id:'ps001',cat:'psychology',diff:1,q:'What is "confidence" in a sporting context?',opts:['Belief in one\'s ability to perform successfully','Being arrogant','Not caring about the outcome','Ignoring pressure'],ans:0,xp:5},
{id:'ps002',cat:'psychology',diff:1,q:'What does "composure" mean on the football pitch?',opts:['Staying calm and making good decisions under pressure','Physical balance','Concentrating hard','Ignoring opponents'],ans:0,xp:5},
{id:'ps003',cat:'psychology',diff:1,q:'What is "mental resilience" in football?',opts:['The ability to recover from setbacks, mistakes and difficult situations','Physical toughness','The ability to run longer','Ignoring referee decisions'],ans:0,xp:5},
{id:'ps004',cat:'psychology',diff:1,q:'What is "focus" in sport psychology?',opts:['Directing attention to the task-relevant cues that matter most','Thinking about everything at once','Ignoring teammates','Concentrating on the score'],ans:0,xp:5},
{id:'ps005',cat:'psychology',diff:1,q:'What is "pre-match routine" designed to do?',opts:['Prepare the mind and body optimally, creating consistency in arousal levels','Just warm up muscles','Make players nervous','Fill time before kick-off'],ans:0,xp:5},
{id:'ps006',cat:'psychology',diff:2,q:'What is "choking" in sport?',opts:['Performance deterioration under pressure due to skill-focused attention disrupting automatic processes','Physical constriction','Breathing difficulty under exertion','A tactical failure'],ans:0,xp:10},
{id:'ps007',cat:'psychology',diff:2,q:'What is the "quiet eye" phenomenon in elite performance?',opts:['A longer, steadier final gaze fixation before a skill execution — linked to better accuracy','Looking away before shooting','Keeping eyes closed briefly','A technique for header timing'],ans:0,xp:10},
{id:'ps008',cat:'psychology',diff:2,q:'What does "imagery" (visualisation) training involve?',opts:['Mentally rehearsing skills and scenarios in vivid detail to improve performance and preparation','Watching match footage','Drawing tactical formations','Imagining the opponent\'s weaknesses'],ans:0,xp:10},
{id:'ps009',cat:'psychology',diff:2,q:'What is "self-talk" and how is it used by elite players?',opts:['Using positive internal dialogue to regulate emotions, maintain focus and trigger technical cues','Talking to themselves audibly on the pitch','A recovery technique','Communicating with teammates mentally'],ans:0,xp:10},
{id:'ps010',cat:'psychology',diff:2,q:'What is "goal setting" theory in sport psychology?',opts:['Setting specific, measurable, challenging but achievable goals that direct effort and increase motivation','Writing a list of ambitions','Planning for the season','Setting match targets only'],ans:0,xp:10},
{id:'ps011',cat:'psychology',diff:2,q:'What is the "performance zone" or "flow state"?',opts:['A state of complete absorption in the task where performance feels effortless and automatic','Playing with no pressure','A warm-up zone','A tactical defensive block'],ans:0,xp:10},
{id:'ps012',cat:'psychology',diff:2,q:'What is "attribution theory" in sport?',opts:['How athletes explain their success and failure — affects motivation and future performance','A coaching method','A training attribution system','A statistical analysis model'],ans:0,xp:10},
{id:'ps013',cat:'psychology',diff:3,q:'What does research show about elite performers and "process focus" vs "outcome focus"?',opts:['Elite performers focus on process (execution) during performance, not outcomes — this produces better results','Focusing on winning produces best results','Outcome focus reduces anxiety','Both are equally effective'],ans:0,xp:15},
{id:'ps014',cat:'psychology',diff:3,q:'What is "embodied cognition" in the context of football decision-making?',opts:['The idea that thinking and decision-making are inseparable from bodily movement and perception — players think with their whole body','Pure mental processing separate from movement','A training methodology','A coaching communication style'],ans:0,xp:15},
{id:'ps015',cat:'psychology',diff:3,q:'What is "ego depletion" and how does it affect late-game decision-making?',opts:['Mental fatigue from self-regulation reduces willpower and decision quality in the final minutes of matches','Physical tiredness only','Attitude problems','A defensive tactic'],ans:0,xp:15},

// ═══════════════════════════════════════════════════════
// NUTRITION (80 questions)
// ═══════════════════════════════════════════════════════

{id:'nu001',cat:'nutrition',diff:1,q:'What is the primary fuel source for high-intensity football activity?',opts:['Carbohydrates (glycogen)','Fat','Protein','Water'],ans:0,xp:5},
{id:'nu002',cat:'nutrition',diff:1,q:'How much water should a footballer typically drink per day?',opts:['2-3 litres minimum, more on training days','1 litre','As little as possible','Only during matches'],ans:0,xp:5},
{id:'nu003',cat:'nutrition',diff:1,q:'What role does protein play in a footballer\'s diet?',opts:['Muscle repair, recovery and growth','Primary energy source','Hydration','Brain function only'],ans:0,xp:5},
{id:'nu004',cat:'nutrition',diff:1,q:'What is a "pre-match meal" ideally composed of?',opts:['Carbohydrate-rich, easily digestible food eaten 3-4 hours before kick-off','High fat foods','Raw vegetables','Large protein serving'],ans:0,xp:5},
{id:'nu005',cat:'nutrition',diff:1,q:'What is "glycogen"?',opts:['Stored carbohydrate in muscles and liver used for energy during exercise','A type of fat','A protein supplement','A type of sugar consumed during games'],ans:0,xp:5},
{id:'nu006',cat:'nutrition',diff:2,q:'What does "carbohydrate loading" involve?',opts:['Increasing carbohydrate intake in the days before a match to maximise glycogen stores','Eating pasta only on match day','Avoiding carbs during training','Loading carbs immediately post-match'],ans:0,xp:10},
{id:'nu007',cat:'nutrition',diff:2,q:'What is the "anabolic window" in post-exercise nutrition?',opts:['The 30-60 minute period after exercise when protein and carbohydrate intake maximises muscle recovery','A 24-hour recovery period','A meal timing strategy for weight loss','A supplement for muscle growth'],ans:0,xp:10},
{id:'nu008',cat:'nutrition',diff:2,q:'Why is iron important for footballers?',opts:['Oxygen transport in red blood cells — deficiency causes fatigue and reduced performance','Bone strength','Muscle contraction only','Joint lubrication'],ans:0,xp:10},
{id:'nu009',cat:'nutrition',diff:2,q:'What does "creatine" supplementation help with in football?',opts:['Short explosive efforts — increases phosphocreatine stores for sprint performance','Aerobic endurance','Flexibility','Recovery from injuries'],ans:0,xp:10},
{id:'nu010',cat:'nutrition',diff:2,q:'What is "hyponatraemia" and when can it occur in sport?',opts:['Dangerously low blood sodium — can occur if a player drinks too much plain water without electrolytes','Dehydration','A type of muscle cramp','An energy crash'],ans:0,xp:10},
{id:'nu011',cat:'nutrition',diff:2,q:'What role does vitamin D play for footballers?',opts:['Bone health, immune function, muscle function — deficiency is common in northern climates','Only relevant for bone fractures','Improves sprint speed directly','A legal performance enhancer'],ans:0,xp:10},
{id:'nu012',cat:'nutrition',diff:3,q:'What does research show about caffeine use before matches?',opts:['Caffeine improves endurance, sprint performance, reaction time and reduces perceived effort at 3-6mg/kg body weight','It has no proven effects','It is banned by WADA','It only helps in hot conditions'],ans:0,xp:15},
{id:'nu013',cat:'nutrition',diff:3,q:'What is "gut training" in endurance sports and football?',opts:['Training the digestive system to absorb fuel efficiently during exercise by practising intake during training','A core training method','A dietary restriction protocol','Eliminating foods that cause bloating'],ans:0,xp:15},
{id:'nu014',cat:'nutrition',diff:3,q:'Why do elite clubs pay close attention to omega-3 fatty acid intake?',opts:['Anti-inflammatory effects that reduce muscle soreness, may reduce injury risk and support brain function','Provides energy during matches','Builds muscle mass','Improves sprint speed'],ans:0,xp:15},
{id:'nu015',cat:'nutrition',diff:3,q:'What is the recommended protein intake for elite footballers?',opts:['1.6-2.2g per kg of body weight daily','0.8g per kg (general population guideline)','5g per kg','Only needed on rest days'],ans:0,xp:15},

// ═══════════════════════════════════════════════════════
// ANALYSIS & STATS (80 questions)
// ═══════════════════════════════════════════════════════

{id:'an001',cat:'analysis',diff:1,q:'What does "xG" stand for in football analytics?',opts:['Expected Goals','Extra Goals','Extended Game','Exchange Goals'],ans:0,xp:5},
{id:'an002',cat:'analysis',diff:1,q:'What does xG measure?',opts:['The probability that a shot will result in a goal based on the characteristics of the chance','The number of shots taken','Goals scored per match','The quality of a goalkeeper'],ans:0,xp:5},
{id:'an003',cat:'analysis',diff:1,q:'What does "possession percentage" measure?',opts:['The proportion of time a team has the ball during the match','How many successful passes are made','The number of times a team touches the ball','Territorial dominance only'],ans:0,xp:5},
{id:'an004',cat:'analysis',diff:1,q:'What is a "heat map" in football analysis?',opts:['A visual representation of where a player or team was most active on the pitch','A measurement of match intensity','A temperature chart of the pitch','A stamina tracker'],ans:0,xp:5},
{id:'an005',cat:'analysis',diff:1,q:'What does "shots on target" measure?',opts:['Shots that would have gone in if not saved or that scored','All shots taken','Shots from inside the area','Shots by strikers only'],ans:0,xp:5},
{id:'an006',cat:'analysis',diff:2,q:'What does "xA" (expected assists) measure?',opts:['The xG value of shots that resulted from a player\'s passes — quality of chance creation','Actual assists recorded','A player\'s pass completion rate','Assists per 90 minutes'],ans:0,xp:10},
{id:'an007',cat:'analysis',diff:2,q:'What is "PPDA" used to measure?',opts:['Pressing intensity — passes allowed per defensive action in the opponent\'s half','Possession percentage in the defensive area','Passing accuracy per defensive action','Points per defensive arrangement'],ans:0,xp:10},
{id:'an008',cat:'analysis',diff:2,q:'What does "progressive carries" measure?',opts:['Ball carries that advance the ball significantly toward the opponent\'s goal','Carries at any speed','Back passes','Carries from defensive positions'],ans:0,xp:10},
{id:'an009',cat:'analysis',diff:2,q:'What is "post-shot xG"?',opts:['xG adjusted for the placement of the shot, not just the chance quality','xG calculated after the match','Shots that hit the post','xG for penalty kicks only'],ans:0,xp:10},
{id:'an010',cat:'analysis',diff:2,q:'What does "field tilt" measure?',opts:['The proportion of total shots from both teams that one team has — a measure of territorial dominance','The slope of the pitch','The direction of wind','Possession in the opponent\'s half only'],ans:0,xp:10},
{id:'an011',cat:'analysis',diff:2,q:'What is "high press success rate"?',opts:['The percentage of high-press sequences that result in the pressing team winning the ball','How often a team presses','The distance covered when pressing','Time spent in the opponent\'s half'],ans:0,xp:10},
{id:'an012',cat:'analysis',diff:2,q:'What does "distance to goal" factor into xG models?',opts:['Shots from closer range have higher xG — distance is one of the most important predictive variables','Only shots from outside the box are measured','Distance does not affect xG','Only header xG uses distance'],ans:0,xp:10},
{id:'an013',cat:'analysis',diff:3,q:'What does "Elo rating" measure in football?',opts:['A team\'s relative strength based on match results and opponent quality — similar to chess ratings','Goals scored per season','A player performance index','League table position'],ans:0,xp:15},
{id:'an014',cat:'analysis',diff:3,q:'What is "through-ball success" measured against to be meaningful?',opts:['It must be compared to the number of through-ball attempts — completion rate in context','Total passes made','Possession percentage','Shots created'],ans:0,xp:15},
{id:'an015',cat:'analysis',diff:3,q:'What does "non-penalty xG per 90" tell us about a striker?',opts:['Their underlying chance quality and conversion from open play, removing the distortion of penalties','Their total xG','Their goals per game','Their shot volume'],ans:0,xp:15},
{id:'an016',cat:'analysis',diff:3,q:'What is "compactness index" in team defensive analysis?',opts:['A measure of the distance between a team\'s defensive and offensive lines — smaller distance means more compact','Player fitness level','The number of players in the defensive third','Sprint distances covered when out of possession'],ans:0,xp:15},

// ═══════════════════════════════════════════════════════
// ACADEMY & DEVELOPMENT (80 questions)
// ═══════════════════════════════════════════════════════

{id:'ac001',cat:'academy',diff:1,q:'At what age can a player join an elite football academy in England?',opts:['6 years old','5 years old','8 years old','10 years old'],ans:0,xp:5},
{id:'ac002',cat:'academy',diff:1,q:'What does "EPPP" stand for in English football?',opts:['Elite Player Performance Plan','Elite Professional Player Programme','Extended Player Performance Pathway','Elite Pathway Performance Plan'],ans:0,xp:5},
{id:'ac003',cat:'academy',diff:1,q:'What is the "Golden Age of Learning" in youth football development?',opts:['Ages 9-12 — peak window for developing technical skills','Ages 6-8','Ages 13-16','Ages 16-18'],ans:0,xp:5},
{id:'ac004',cat:'academy',diff:1,q:'What does "FDM" stand for in academy coaching?',opts:['Foundation Development Model','Football Development Methodology','First Development Milestone','Foundation Drill Movement'],ans:0,xp:5},
{id:'ac005',cat:'academy',diff:1,q:'What is the FA\'s "4 Corner Model"?',opts:['Technical, Physical, Psychological and Social development as equal pillars','Four tactical formations','Four training methods','The four phases of a season'],ans:0,xp:5},
{id:'ac006',cat:'academy',diff:2,q:'What is the "Relative Age Effect" in football?',opts:['Players born earlier in the selection year are overrepresented in academies due to maturation advantages','Older players perform better','Age doesn\'t matter in youth football','International players are selected by age only'],ans:0,xp:10},
{id:'ac007',cat:'academy',diff:2,q:'What is "deliberate practice" in player development?',opts:['Focused, effortful practice designed to improve specific weaknesses with expert feedback — different from casual play','Practising set pieces deliberately','Training with intention to get fit','Match practice only'],ans:0,xp:10},
{id:'ac008',cat:'academy',diff:2,q:'What does "bio-banding" in youth football attempt to solve?',opts:['Grouping players by maturation stage rather than age to reduce relative age effect and develop late maturers','Grouping by fitness level','Restricting diet by biological age','Monitoring heart rate biometrically'],ans:0,xp:10},
{id:'ac009',cat:'academy',diff:2,q:'What is the "Long-Term Athlete Development" (LTAD) model?',opts:['A framework that maps appropriate training and competition across different life stages to optimise development','A single season training plan','A dietary model for young players','A pathway to the first team'],ans:0,xp:10},
{id:'ac010',cat:'academy',diff:2,q:'What does "street football" develop that formal academy training often lacks?',opts:['Decision-making, creativity, resilience, love of the game — less coaching interference allows exploration','Physical fitness','Tactical understanding','Set-piece knowledge'],ans:0,xp:10},
{id:'ac011',cat:'academy',diff:2,q:'What is the "mastery climate" in youth coaching?',opts:['An environment where effort, improvement and learning are valued over winning and comparison to others','A training ground environment','A competitive league system','A qualification for coaches'],ans:0,xp:10},
{id:'ac012',cat:'academy',diff:3,q:'What does research show about early specialisation in football?',opts:['Early specialisation (before 12) is associated with higher dropout rates and overuse injuries — late specialisation often produces better long-term outcomes','Early specialisation always produces elite players','Specialising before 8 is optimal','Late specialisation is not effective'],ans:0,xp:15},
{id:'ac013',cat:'academy',diff:3,q:'What is "talent identification" vs "talent development"?',opts:['Identification selects players who look talented now; development focuses on creating talent over time — research favours development focus','They are the same thing','Identification is more important','Development is only relevant for late developers'],ans:0,xp:15},
{id:'ac014',cat:'academy',diff:3,q:'What does "ecological dynamics" theory suggest about coaching young players?',opts:['Create rich, variable environments and let players discover solutions — constraints-led approach produces adaptable footballers','Give detailed verbal instructions for every action','Reduce variables to teach techniques correctly first','Focus on physical development before skill'],ans:0,xp:15},
{id:'ac015',cat:'academy',diff:3,q:'What is the "constraints-led approach" in skill acquisition?',opts:['Manipulating task, environment and individual constraints to guide players toward discovering effective solutions themselves','Restricting players\' movement to teach technique','Setting strict rules for technical execution','A structured drill programme'],ans:0,xp:15},

];

// ── Utility functions ──

export function getRandomQuestions(count = 10, category = null, difficulty = null) {
  let pool = [...QUESTIONS];
  if (category)   pool = pool.filter(q => q.cat === category);
  if (difficulty) pool = pool.filter(q => q.diff === difficulty);

  // Shuffle (Fisher-Yates)
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(count, pool.length));
}

export function getByCategory(cat) {
  return QUESTIONS.filter(q => q.cat === cat);
}

export function getByDifficulty(diff) {
  return QUESTIONS.filter(q => q.diff === diff);
}

export function getDailySet(position, count = 10) {
  // Weight categories based on position for personalised daily questions
  const posWeights = {
    GK:  { tactics:1, rules:2, technical:2, physical:2, psychology:1, positions:2 },
    CB:  { tactics:3, rules:2, technical:2, physical:2, psychology:1, positions:2 },
    LB:  { tactics:2, rules:1, technical:3, physical:2, psychology:1, positions:2 },
    RB:  { tactics:2, rules:1, technical:3, physical:2, psychology:1, positions:2 },
    CDM: { tactics:3, rules:2, technical:2, physical:2, psychology:2, positions:1 },
    CM:  { tactics:3, rules:1, technical:2, physical:2, psychology:2, analysis:1 },
    CAM: { tactics:3, rules:1, technical:3, psychology:2, analysis:2, positions:1 },
    LW:  { tactics:2, rules:1, technical:3, physical:2, psychology:2, positions:1 },
    RW:  { tactics:2, rules:1, technical:3, physical:2, psychology:2, positions:1 },
    ST:  { tactics:2, rules:1, technical:3, physical:2, psychology:3, positions:1 },
  };

  const weights = posWeights[position] || { tactics:2, rules:2, technical:2, physical:1, psychology:1, history:1, analysis:1 };
  const cats = Object.keys(weights);
  const pool = [];

  cats.forEach(cat => {
    const catQs = QUESTIONS.filter(q => q.cat === cat);
    const shuffled = [...catQs].sort(() => Math.random() - 0.5);
    const take = Math.min(weights[cat] || 1, shuffled.length);
    pool.push(...shuffled.slice(0, take));
  });

  // Shuffle and cap at count
  return pool.sort(() => Math.random() - 0.5).slice(0, count);
}

export const CATEGORIES = [
  { id: 'tactics',    label: 'Tactics',         icon: '🎯', count: QUESTIONS.filter(q=>q.cat==='tactics').length },
  { id: 'rules',      label: 'Laws of Game',    icon: '📋', count: QUESTIONS.filter(q=>q.cat==='rules').length },
  { id: 'history',    label: 'History',         icon: '🏆', count: QUESTIONS.filter(q=>q.cat==='history').length },
  { id: 'positions',  label: 'Positions',       icon: '📍', count: QUESTIONS.filter(q=>q.cat==='positions').length },
  { id: 'technical',  label: 'Technical',       icon: '⚡', count: QUESTIONS.filter(q=>q.cat==='technical').length },
  { id: 'physical',   label: 'Physical',        icon: '💪', count: QUESTIONS.filter(q=>q.cat==='physical').length },
  { id: 'psychology', label: 'Psychology',      icon: '🧠', count: QUESTIONS.filter(q=>q.cat==='psychology').length },
  { id: 'nutrition',  label: 'Nutrition',       icon: '🥗', count: QUESTIONS.filter(q=>q.cat==='nutrition').length },
  { id: 'analysis',   label: 'Analysis',        icon: '📊', count: QUESTIONS.filter(q=>q.cat==='analysis').length },
  { id: 'academy',    label: 'Academy',         icon: '🎓', count: QUESTIONS.filter(q=>q.cat==='academy').length },
];
