import { useMemo, useState } from 'react'
import './App.css'

const featuredPlayers = [
  ['LeBron James', 'Los Angeles Lakers', 23, 'Forward', 'Power creator', 2544, '#552583', 'Rim pressure, transition passing, playoff control'],
  ['Luka Doncic', 'Los Angeles Lakers', 77, 'Guard', 'Pick-and-roll boss', 1629029, '#FDB927', 'Slow-motion footwork, elite reads, stepback shotmaking'],
  ['Stephen Curry', 'Golden State Warriors', 30, 'Guard', 'Deep-range engine', 201939, '#1D428A', 'Relocation shooting, gravity, constant off-ball movement'],
  ['Jimmy Butler', 'Golden State Warriors', 10, 'Forward', 'Playoff closer', 202710, '#FFC72C', 'Methodical drives, foul pressure, late-game control'],
  ['Nikola Jokic', 'Denver Nuggets', 15, 'Center', 'Point center', 203999, '#8B2131', 'Touch passing, post scoring, total offensive orchestration'],
  ['Jamal Murray', 'Denver Nuggets', 27, 'Guard', 'Shotmaking guard', 1627750, '#0E2240', 'Two-man game, tough jumpers, postseason scoring bursts'],
  ['Jayson Tatum', 'Boston Celtics', 0, 'Forward', 'Two-way scorer', 1628369, '#007A33', 'Wing shot creation, switching defense, volume scoring'],
  ['Jaylen Brown', 'Boston Celtics', 7, 'Guard', 'Explosive wing', 1627759, '#BA9653', 'Power drives, transition finishes, physical defense'],
  ['Giannis Antetokounmpo', 'Milwaukee Bucks', 34, 'Forward', 'Paint force', 203507, '#00471B', 'Open-floor pressure, rim defense, downhill scoring'],
  ['Damian Lillard', 'Milwaukee Bucks', 0, 'Guard', 'Logo-range guard', 203081, '#EEE1C6', 'Deep pull-ups, clutch creation, high pick-and-roll scoring'],
  ['Kevin Durant', 'Phoenix Suns', 35, 'Forward', 'Shotmaking wing', 201142, '#E56020', 'High-release jumpers, efficient isolation, length on defense'],
  ['Devin Booker', 'Phoenix Suns', 1, 'Guard', 'Three-level scorer', 1626164, '#1D1160', 'Midrange counters, playmaking growth, smooth scoring rhythm'],
  ['Anthony Edwards', 'Minnesota Timberwolves', 5, 'Guard', 'Explosive scorer', 1630162, '#0C2340', 'Power athleticism, pull-up scoring, point-of-attack defense'],
  ['Rudy Gobert', 'Minnesota Timberwolves', 27, 'Center', 'Paint anchor', 203497, '#236192', 'Rim protection, screening, vertical spacing'],
  ['Shai Gilgeous-Alexander', 'Oklahoma City Thunder', 2, 'Guard', 'Slashing creator', 1628983, '#007AC1', 'Change-of-pace drives, foul pressure, midrange touch'],
  ['Chet Holmgren', 'Oklahoma City Thunder', 7, 'Center', 'Stretch rim protector', 1631096, '#EF3B24', 'Shot blocking, floor spacing, quick processing'],
  ['Jalen Brunson', 'New York Knicks', 11, 'Guard', 'Footwork scorer', 1628973, '#006BB6', 'Paint pivots, pull-up threes, pressure-proof playmaking'],
  ['Karl-Anthony Towns', 'New York Knicks', 32, 'Center', 'Stretch big', 1626157, '#F58426', 'Shooting range, scoring touch, rebounding size'],
  ['Joel Embiid', 'Philadelphia 76ers', 21, 'Center', 'Interior mismatch', 203954, '#006BB6', 'Post scoring, free throws, rim protection'],
  ['Tyrese Maxey', 'Philadelphia 76ers', 0, 'Guard', 'Speed guard', 1630178, '#ED174C', 'Open-court speed, deep shooting, quick decisions'],
  ['Kawhi Leonard', 'LA Clippers', 2, 'Forward', 'Silent stopper', 202695, '#C8102E', 'Midrange strength, wing defense, playoff shotmaking'],
  ['James Harden', 'LA Clippers', 1, 'Guard', 'Isolation passer', 201935, '#1D428A', 'Stepbacks, lob passing, pace manipulation'],
  ['Ja Morant', 'Memphis Grizzlies', 12, 'Guard', 'Aerial playmaker', 1629630, '#5D76A9', 'Rim attacks, hang-time finishes, transition passing'],
  ['Jaren Jackson Jr.', 'Memphis Grizzlies', 13, 'Forward', 'Switching big', 1628991, '#12173F', 'Shot blocking, stretch shooting, weak-side defense'],
  ['Paolo Banchero', 'Orlando Magic', 5, 'Forward', 'Jumbo creator', 1631094, '#0077C0', 'Big-wing handle, paint strength, passing growth'],
  ['Franz Wagner', 'Orlando Magic', 22, 'Forward', 'Flow scorer', 1630532, '#C4CED4', 'Cuts, drives, connective passing, positional size'],
  ['Donovan Mitchell', 'Cleveland Cavaliers', 45, 'Guard', 'Burst scorer', 1628378, '#860038', 'Explosive first step, pull-up threes, playoff scoring'],
  ['Evan Mobley', 'Cleveland Cavaliers', 4, 'Forward', 'Defensive connector', 1630596, '#FDBB30', 'Rim coverage, mobility, short-roll decisions'],
  ['Zion Williamson', 'New Orleans Pelicans', 1, 'Forward', 'Paint bulldozer', 1629627, '#0C2340', 'Strength finishing, quick second jumps, downhill force'],
  ['CJ McCollum', 'New Orleans Pelicans', 3, 'Guard', 'Combo scorer', 203468, '#C8102E', 'Pull-up craft, ball handling, veteran spacing'],
  ['Trae Young', 'Atlanta Hawks', 11, 'Guard', 'Floater maestro', 1629027, '#E03A3E', 'Deep range, lob passing, pick-and-roll creativity'],
  ['Dyson Daniels', 'Atlanta Hawks', 5, 'Guard', 'Defensive guard', 1630700, '#C1D32F', 'Ball pressure, passing lanes, quick connective plays'],
  ['Tyrese Haliburton', 'Indiana Pacers', 0, 'Guard', 'Tempo passer', 1630169, '#002D62', 'Hit-ahead passing, pull-up range, low-turnover creation'],
  ['Pascal Siakam', 'Indiana Pacers', 43, 'Forward', 'Spin-cycle forward', 1627783, '#FDBB30', 'Transition running, post counters, versatile scoring'],
  ['Bam Adebayo', 'Miami Heat', 13, 'Center', 'Switch anchor', 1628389, '#98002E', 'Mobile defense, short-roll passing, midrange touch'],
  ['Tyler Herro', 'Miami Heat', 14, 'Guard', 'Movement scorer', 1629639, '#F9A01B', 'Off-screen shooting, floaters, secondary playmaking'],
  ['LaMelo Ball', 'Charlotte Hornets', 1, 'Guard', 'Creative passer', 1630163, '#1D1160', 'Outlet vision, deep threes, flashy live-dribble passing'],
  ['Brandon Miller', 'Charlotte Hornets', 24, 'Forward', 'Smooth wing', 1641706, '#00788C', 'Tall shooting, transition confidence, improving defense'],
  ['Scottie Barnes', 'Toronto Raptors', 4, 'Forward', 'Point forward', 1630567, '#CE1141', 'Size passing, defensive range, downhill creation'],
  ['RJ Barrett', 'Toronto Raptors', 9, 'Forward', 'Lefty driver', 1629628, '#000000', 'Rim pressure, transition scoring, physical wing play'],
  ['Cade Cunningham', 'Detroit Pistons', 2, 'Guard', 'Tall organizer', 1630595, '#C8102E', 'Pick-and-roll patience, midrange control, passing angles'],
  ['Ausar Thompson', 'Detroit Pistons', 9, 'Forward', 'Athletic disruptor', 1641709, '#1D42BA', 'Deflections, cutting, transition defense'],
  ['Coby White', 'Chicago Bulls', 0, 'Guard', 'Rhythm scorer', 1629632, '#CE1141', 'Pull-up shooting, pace changes, improved playmaking'],
  ['Josh Giddey', 'Chicago Bulls', 3, 'Guard', 'Tall passer', 1630581, '#000000', 'Rebounding guard skills, vision, early offense'],
  ['Victor Wembanyama', 'San Antonio Spurs', 1, 'Center', 'Alien rim protector', 1641705, '#C4CED4', 'Shot blocking, guard skills, impossible release point'],
  ['DeAaron Fox', 'San Antonio Spurs', 4, 'Guard', 'Speed closer', 1628368, '#000000', 'End-to-end speed, clutch drives, midrange burst'],
  ['Alperen Sengun', 'Houston Rockets', 28, 'Center', 'Post playmaker', 1630578, '#CE1141', 'Footwork, handoffs, touch passes from the block'],
  ['Jalen Green', 'Houston Rockets', 4, 'Guard', 'Vertical scorer', 1630224, '#000000', 'Explosive scoring runs, transition lift, tough shotmaking'],
  ['Anthony Davis', 'Dallas Mavericks', 3, 'Center', 'Two-way big', 203076, '#00538C', 'Rim protection, lob finishing, elite defensive range'],
  ['Kyrie Irving', 'Dallas Mavericks', 11, 'Guard', 'Handle artist', 202681, '#B8C4CA', 'Finishing craft, shot creation, late-clock creativity'],
  ['Domantas Sabonis', 'Sacramento Kings', 11, 'Center', 'Handoff hub', 1627734, '#5A2D81', 'Screening, rebounding, passing from the elbows'],
  ['DeMar DeRozan', 'Sacramento Kings', 10, 'Forward', 'Midrange closer', 201942, '#63727A', 'Footwork, pump fakes, late-game composure'],
  ['Lauri Markkanen', 'Utah Jazz', 23, 'Forward', 'Seven-foot shooter', 1628374, '#002B5C', 'Movement shooting, size mismatches, efficient scoring'],
  ['Walker Kessler', 'Utah Jazz', 24, 'Center', 'Drop defender', 1631117, '#F9A01B', 'Rim deterrence, offensive boards, vertical finishing'],
  ['Scoot Henderson', 'Portland Trail Blazers', '00', 'Guard', 'Pressure guard', 1630703, '#E03A3E', 'Burst, downhill passing, paint pressure'],
  ['Shaedon Sharpe', 'Portland Trail Blazers', 17, 'Guard', 'High-rise scorer', 1631101, '#000000', 'Vertical pop, pull-up flashes, open-court finishes'],
  ['Jordan Poole', 'Washington Wizards', 13, 'Guard', 'Heat-check guard', 1629673, '#002B5C', 'Deep shotmaking, loose-handle creativity, scoring bursts'],
  ['Bilal Coulibaly', 'Washington Wizards', 0, 'Forward', 'Long wing defender', 1641731, '#E31837', 'Defensive tools, slashing, transition speed'],
  ['Mikal Bridges', 'Brooklyn Nets', 1, 'Forward', 'Iron wing', 1628969, '#000000', 'Durability, wing defense, spot-up shooting'],
  ['Cam Thomas', 'Brooklyn Nets', 24, 'Guard', 'Pure bucket getter', 1630560, '#777D84', 'Isolation scoring, floaters, fearless shot diet'],
  ['Jalen Williams', 'Oklahoma City Thunder', 8, 'Forward', 'Connector wing', 1631114, '#007AC1', 'Smart drives, defensive versatility, polished secondary creation'],
  ['Desmond Bane', 'Memphis Grizzlies', 22, 'Guard', 'Movement shooter', 1630217, '#5D76A9', 'Strong-frame shooting, quick decisions, efficient perimeter scoring'],
  ['Jarrett Allen', 'Cleveland Cavaliers', 31, 'Center', 'Rim runner', 1628386, '#860038', 'Screening, vertical finishing, rebounding, and steady paint defense'],
  ['Derrick White', 'Boston Celtics', 9, 'Guard', 'Glue guard', 1628401, '#007A33', 'Point-of-attack defense, quick passing, timely shooting, and blocks from the backcourt'],
  ['Aaron Gordon', 'Denver Nuggets', 50, 'Forward', 'Cutting forward', 203932, '#8B2131', 'Dunker-spot timing, switch defense, physical screens, and transition finishing'],
  ['Myles Turner', 'Indiana Pacers', 33, 'Center', 'Stretch blocker', 1626167, '#002D62', 'Three-point spacing, shot blocking, pick-and-pop scoring, and rim deterrence'],
].map(([name, team, number, position, style, id, color, detail]) => ({
  name,
  team,
  number: String(number),
  position,
  style,
  photo: `https://cdn.nba.com/headshots/nba/latest/1040x760/${id}.png`,
  color,
  detail,
}))

const teamDepth = [
  ['Atlanta Hawks', '#E03A3E', ['Kobe Bufkin', 'Bogdan Bogdanovic'], ['Jalen Johnson', 'Zaccharie Risacher'], ['Clint Capela', 'Onyeka Okongwu']],
  ['Boston Celtics', '#007A33', ['Jrue Holiday', 'Payton Pritchard'], ['Sam Hauser', 'Al Horford'], ['Kristaps Porzingis', 'Luke Kornet']],
  ['Brooklyn Nets', '#000000', ['DAngelo Russell', 'Keon Johnson'], ['Cameron Johnson', 'Noah Clowney'], ['Nic Claxton', 'DayRon Sharpe']],
  ['Charlotte Hornets', '#00788C', ['Tre Mann', 'Vasilije Micic'], ['Miles Bridges', 'Cody Martin'], ['Mark Williams', 'Nick Richards']],
  ['Chicago Bulls', '#CE1141', ['Ayo Dosunmu', 'Lonzo Ball'], ['Matas Buzelis', 'Patrick Williams'], ['Nikola Vucevic', 'Jalen Smith']],
  ['Cleveland Cavaliers', '#860038', ['Darius Garland', 'Caris LeVert'], ['Max Strus', 'Dean Wade'], ['Tristan Thompson', 'Damian Jones']],
  ['Dallas Mavericks', '#00538C', ['Klay Thompson', 'Spencer Dinwiddie'], ['PJ Washington', 'Naji Marshall'], ['Daniel Gafford', 'Dereck Lively II']],
  ['Denver Nuggets', '#8B2131', ['Russell Westbrook', 'Christian Braun'], ['Michael Porter Jr.', 'Peyton Watson'], ['DeAndre Jordan', 'Dario Saric']],
  ['Detroit Pistons', '#1D42BA', ['Jaden Ivey', 'Marcus Sasser'], ['Tobias Harris', 'Ron Holland'], ['Jalen Duren', 'Isaiah Stewart']],
  ['Golden State Warriors', '#1D428A', ['Brandin Podziemski', 'Moses Moody'], ['Draymond Green', 'Jonathan Kuminga'], ['Kevon Looney', 'Trayce Jackson-Davis']],
  ['Houston Rockets', '#CE1141', ['Fred VanVleet', 'Amen Thompson'], ['Dillon Brooks', 'Jabari Smith Jr.'], ['Steven Adams', 'Clint Capela']],
  ['Indiana Pacers', '#002D62', ['Andrew Nembhard', 'TJ McConnell'], ['Bennedict Mathurin', 'Obi Toppin'], ['Isaiah Jackson', 'Thomas Bryant']],
  ['LA Clippers', '#C8102E', ['Norman Powell', 'Kris Dunn'], ['Derrick Jones Jr.', 'Nicolas Batum'], ['Ivica Zubac', 'Mo Bamba']],
  ['Los Angeles Lakers', '#552583', ['Austin Reaves', 'Gabe Vincent'], ['Rui Hachimura', 'Jarred Vanderbilt'], ['Jaxson Hayes', 'Christian Wood']],
  ['Memphis Grizzlies', '#5D76A9', ['Marcus Smart', 'Scotty Pippen Jr.'], ['GG Jackson', 'Santi Aldama'], ['Zach Edey', 'Brandon Clarke']],
  ['Miami Heat', '#98002E', ['Terry Rozier', 'Duncan Robinson'], ['Nikola Jovic', 'Haywood Highsmith'], ['KelEl Ware', 'Kevin Love']],
  ['Milwaukee Bucks', '#00471B', ['Kevin Porter Jr.', 'Gary Trent Jr.'], ['Khris Middleton', 'Bobby Portis'], ['Brook Lopez', 'Jericho Sims']],
  ['Minnesota Timberwolves', '#0C2340', ['Mike Conley', 'Donte DiVincenzo'], ['Jaden McDaniels', 'Julius Randle'], ['Naz Reid', 'Luka Garza']],
  ['New Orleans Pelicans', '#0C2340', ['Dejounte Murray', 'Jose Alvarado'], ['Trey Murphy III', 'Herbert Jones'], ['Yves Missi', 'Daniel Theis']],
  ['New York Knicks', '#006BB6', ['Miles McBride', 'Josh Hart'], ['OG Anunoby', 'Precious Achiuwa'], ['Mitchell Robinson', 'Ariel Hukporti']],
  ['Oklahoma City Thunder', '#007AC1', ['Alex Caruso', 'Cason Wallace'], ['Luguentz Dort', 'Aaron Wiggins'], ['Isaiah Hartenstein', 'Jaylin Williams']],
  ['Orlando Magic', '#0077C0', ['Cole Anthony', 'Anthony Black'], ['Jonathan Isaac', 'Tristan da Silva'], ['Wendell Carter Jr.', 'Goga Bitadze']],
  ['Philadelphia 76ers', '#006BB6', ['Kyle Lowry', 'Jared McCain'], ['Paul George', 'Kelly Oubre Jr.'], ['Andre Drummond', 'Adem Bona']],
  ['Phoenix Suns', '#E56020', ['Bradley Beal', 'Tyus Jones'], ['Grayson Allen', 'Royce ONeale'], ['Jusuf Nurkic', 'Mason Plumlee']],
  ['Portland Trail Blazers', '#E03A3E', ['Anfernee Simons', 'Dalano Banton'], ['Deni Avdija', 'Toumani Camara'], ['Deandre Ayton', 'Robert Williams III']],
  ['Sacramento Kings', '#5A2D81', ['Malik Monk', 'Keon Ellis'], ['Keegan Murray', 'Trey Lyles'], ['Jonas Valanciunas', 'Alex Len']],
  ['San Antonio Spurs', '#C4CED4', ['Chris Paul', 'Stephon Castle'], ['Devin Vassell', 'Keldon Johnson'], ['Zach Collins', 'Charles Bassey']],
  ['Toronto Raptors', '#CE1141', ['Immanuel Quickley', 'Gradey Dick'], ['Ochai Agbaji', 'Jonathan Mogbo'], ['Jakob Poeltl', 'Chris Boucher']],
  ['Utah Jazz', '#002B5C', ['Keyonte George', 'Collin Sexton'], ['Brice Sensabaugh', 'Taylor Hendricks'], ['John Collins', 'Kyle Filipowski']],
  ['Washington Wizards', '#002B5C', ['Bub Carrington', 'Malcolm Brogdon'], ['Corey Kispert', 'Kyshawn George'], ['Alex Sarr', 'Marvin Bagley III']],
]

const roleGroups = ['Guard', 'Forward', 'Center']

const headshotIds = {
  "Kobe Bufkin": "1641723",
  "Bogdan Bogdanovic": "203992",
  "Jalen Johnson": "1630552",
  "Zaccharie Risacher": "1642258",
  "Clint Capela": "203991",
  "Onyeka Okongwu": "1630168",
  "Jrue Holiday": "201950",
  "Payton Pritchard": "1630202",
  "Sam Hauser": "1630573",
  "Al Horford": "201143",
  "Kristaps Porzingis": "204001",
  "Luke Kornet": "1628436",
  "DAngelo Russell": "1626156",
  "Keon Johnson": "1630553",
  "Cameron Johnson": "1629661",
  "Noah Clowney": "1641730",
  "Nic Claxton": "1629651",
  "DayRon Sharpe": "1630549",
  "Tre Mann": "1630544",
  "Vasilije Micic": "203995",
  "Miles Bridges": "1628970",
  "Cody Martin": "1628998",
  "Mark Williams": "1631109",
  "Nick Richards": "1630208",
  "Ayo Dosunmu": "1630245",
  "Lonzo Ball": "1628366",
  "Matas Buzelis": "1641824",
  "Patrick Williams": "1630172",
  "Nikola Vucevic": "202696",
  "Jalen Smith": "1630188",
  "Darius Garland": "1629636",
  "Caris LeVert": "1627747",
  "Max Strus": "1629622",
  "Dean Wade": "1629731",
  "Tristan Thompson": "202684",
  "Damian Jones": "1627745",
  "Klay Thompson": "202691",
  "Spencer Dinwiddie": "203915",
  "PJ Washington": "1629023",
  "Naji Marshall": "1630230",
  "Daniel Gafford": "1629655",
  "Dereck Lively II": "1641726",
  "Russell Westbrook": "201566",
  "Christian Braun": "1631128",
  "Michael Porter Jr.": "1629008",
  "Peyton Watson": "1631212",
  "DeAndre Jordan": "201599",
  "Dario Saric": "203967",
  "Jaden Ivey": "1631093",
  "Marcus Sasser": "1631204",
  "Tobias Harris": "202699",
  "Ron Holland": "1641842",
  "Jalen Duren": "1631105",
  "Isaiah Stewart": "1630191",
  "Brandin Podziemski": "1641764",
  "Moses Moody": "1630541",
  "Draymond Green": "203110",
  "Jonathan Kuminga": "1630228",
  "Kevon Looney": "1626172",
  "Trayce Jackson-Davis": "1631218",
  "Fred VanVleet": "1627832",
  "Amen Thompson": "1641708",
  "Dillon Brooks": "1628415",
  "Jabari Smith Jr.": "1631095",
  "Steven Adams": "203500",
  "Andrew Nembhard": "1629614",
  "TJ McConnell": "204456",
  "Bennedict Mathurin": "1631097",
  "Obi Toppin": "1630167",
  "Isaiah Jackson": "1630543",
  "Thomas Bryant": "1628418",
  "Norman Powell": "1626181",
  "Kris Dunn": "1627739",
  "Derrick Jones Jr.": "1627884",
  "Nicolas Batum": "201587",
  "Ivica Zubac": "1627826",
  "Mo Bamba": "1628964",
  "Austin Reaves": "1630559",
  "Gabe Vincent": "1629216",
  "Rui Hachimura": "1629060",
  "Jarred Vanderbilt": "1629020",
  "Jaxson Hayes": "1629637",
  "Christian Wood": "1626174",
  "Marcus Smart": "203935",
  "Scotty Pippen Jr.": "1630590",
  "GG Jackson": "1641713",
  "Santi Aldama": "1630583",
  "Zach Edey": "1641744",
  "Brandon Clarke": "1629634",
  "Terry Rozier": "1626179",
  "Duncan Robinson": "1629130",
  "Nikola Jovic": "1631107",
  "Haywood Highsmith": "1629312",
  "KelEl Ware": "1642276",
  "Kevin Love": "201567",
  "Kevin Porter Jr.": "1629645",
  "Gary Trent Jr.": "1629018",
  "Khris Middleton": "203114",
  "Bobby Portis": "1626171",
  "Brook Lopez": "201572",
  "Jericho Sims": "1630579",
  "Mike Conley": "201144",
  "Donte DiVincenzo": "1628978",
  "Jaden McDaniels": "1630183",
  "Julius Randle": "203944",
  "Naz Reid": "1629675",
  "Luka Garza": "1630568",
  "Dejounte Murray": "1627749",
  "Jose Alvarado": "1630631",
  "Trey Murphy III": "1630530",
  "Herbert Jones": "1630529",
  "Yves Missi": "1642274",
  "Daniel Theis": "1628464",
  "Miles McBride": "1630540",
  "Josh Hart": "1628404",
  "OG Anunoby": "1628384",
  "Precious Achiuwa": "1630173",
  "Mitchell Robinson": "1629011",
  "Ariel Hukporti": "1630574",
  "Alex Caruso": "1627936",
  "Cason Wallace": "1641717",
  "Luguentz Dort": "1629652",
  "Aaron Wiggins": "1630598",
  "Isaiah Hartenstein": "1628392",
  "Jaylin Williams": "1631119",
  "Cole Anthony": "1630175",
  "Anthony Black": "1641710",
  "Jonathan Isaac": "1628371",
  "Tristan da Silva": "1641783",
  "Wendell Carter Jr.": "1628976",
  "Goga Bitadze": "1629048",
  "Kyle Lowry": "200768",
  "Jared McCain": "1642272",
  "Paul George": "202331",
  "Kelly Oubre Jr.": "1626162",
  "Andre Drummond": "203083",
  "Adem Bona": "1641737",
  "Bradley Beal": "203078",
  "Tyus Jones": "1626145",
  "Grayson Allen": "1628960",
  "Royce ONeale": "1626220",
  "Jusuf Nurkic": "203994",
  "Mason Plumlee": "203486",
  "Anfernee Simons": "1629014",
  "Dalano Banton": "1630625",
  "Deni Avdija": "1630166",
  "Toumani Camara": "1641739",
  "Deandre Ayton": "1629028",
  "Robert Williams III": "1629057",
  "Malik Monk": "1628370",
  "Keon Ellis": "1631165",
  "Keegan Murray": "1631099",
  "Trey Lyles": "1626168",
  "Jonas Valanciunas": "202685",
  "Alex Len": "203458",
  "Chris Paul": "101108",
  "Stephon Castle": "1642264",
  "Devin Vassell": "1630170",
  "Keldon Johnson": "1629640",
  "Zach Collins": "1628380",
  "Charles Bassey": "1629646",
  "Immanuel Quickley": "1630193",
  "Gradey Dick": "1641711",
  "Ochai Agbaji": "1630534",
  "Jonathan Mogbo": "1642367",
  "Jakob Poeltl": "1627751",
  "Chris Boucher": "1628449",
  "Keyonte George": "1641718",
  "Collin Sexton": "1629012",
  "Brice Sensabaugh": "1641729",
  "Taylor Hendricks": "1641707",
  "John Collins": "1628381",
  "Kyle Filipowski": "1642271",
  "Bub Carrington": "1642267",
  "Malcolm Brogdon": "1627763",
  "Corey Kispert": "1630557",
  "Kyshawn George": "1642273",
  "Alex Sarr": "1642259",
  "Marvin Bagley III": "1628963"
}

const getInitials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

const depthPlayers = teamDepth.flatMap(([team, color, guards, forwards, centers]) =>
  [guards, forwards, centers].flatMap((names, roleIndex) =>
    names.map((name) => ({
      name,
      team,
      number: '',
      position: roleGroups[roleIndex],
      style: `${roleGroups[roleIndex]} depth`,
      color,
      photo: `https://cdn.nba.com/headshots/nba/latest/1040x760/${headshotIds[name]}.png`,
      detail: `${name} gives ${team} another ${roleGroups[roleIndex].toLowerCase()} option for the rotation.`,
    })),
  ),
)

const players = [...featuredPlayers, ...depthPlayers]

const positions = ['All', 'Guard', 'Forward', 'Center']
const teams = ['All Teams', ...new Set(players.map((player) => player.team))]

function App() {
  const [activePosition, setActivePosition] = useState('All')
  const [activeTeam, setActiveTeam] = useState('All Teams')
  const [query, setQuery] = useState('')
  const [selectedPlayer, setSelectedPlayer] = useState(players[0])

  const filteredPlayers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return players.filter((player) => {
      const matchesPosition = activePosition === 'All' || player.position === activePosition
      const matchesTeam = activeTeam === 'All Teams' || player.team === activeTeam
      const matchesQuery = [player.name, player.team, player.position, player.style, player.detail]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)

      return matchesPosition && matchesTeam && matchesQuery
    })
  }, [activePosition, activeTeam, query])

  const teamCount = new Set(players.map((player) => player.team)).size

  return (
    <main className="site-shell">
      <section className="hero-section" id="top">
        <nav className="topbar" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="NBA player atlas home">
            <span className="brand-mark">NBA</span>
            <span>Player Atlas</span>
          </a>
          <div className="nav-links">
            <a href="#players">Players</a>
            <a href="#teams">Teams</a>
            <a href="#scout">Scout</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Full-court player browser</p>
            <h1>Every team, every role, one sharp NBA player board.</h1>
            <p>
              Search stars, scorers, defenders, bigs, and playmakers with a bold card layout built
              for quick browsing.
            </p>
            <div className="hero-metrics" aria-label="Catalog summary">
              <span><strong>{players.length}</strong> players</span>
              <span><strong>{teamCount}</strong> teams</span>
              <span><strong>3</strong> roles</span>
            </div>
          </div>

          <article className="spotlight-card" style={{ '--team-color': selectedPlayer.color }}>
            <div className="spotlight-topline">
              <span>{selectedPlayer.position}</span>
              <span>{selectedPlayer.number ? `#${selectedPlayer.number}` : selectedPlayer.team}</span>
            </div>
            <div className="spotlight-image">
              {selectedPlayer.photo ? (
                <img src={selectedPlayer.photo} alt={selectedPlayer.name} />
              ) : (
                <span className="spotlight-initials">{getInitials(selectedPlayer.name)}</span>
              )}
              <span className="jersey-number">
                {selectedPlayer.number || selectedPlayer.position[0]}
              </span>
            </div>
            <div className="spotlight-content">
              <p>{selectedPlayer.team}</p>
              <h2>{selectedPlayer.name}</h2>
              <span>{selectedPlayer.style}</span>
            </div>
          </article>
        </div>
      </section>

      <section className="controls-section" id="players">
        <div>
          <p className="section-kicker">Roster browser</p>
          <h2>Choose a player</h2>
        </div>

        <div className="controls">
          <label className="search-box">
            <span>Search</span>
            <input
              type="search"
              placeholder="Name, team, skill, or role"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </label>

          <label className="team-select" id="teams">
            <span>Team</span>
            <select value={activeTeam} onChange={(event) => setActiveTeam(event.target.value)}>
              {teams.map((team) => (
                <option key={team}>{team}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="filter-rail" aria-label="Filter by position">
        {positions.map((position) => (
          <button
            key={position}
            className={activePosition === position ? 'active' : ''}
            type="button"
            onClick={() => setActivePosition(position)}
          >
            {position}
          </button>
        ))}
        <span>{filteredPlayers.length} showing</span>
      </section>

      <section className="player-grid">
        {filteredPlayers.map((player) => (
          <button
            className="player-card"
            key={`${player.name}-${player.team}`}
            type="button"
            onClick={() => setSelectedPlayer(player)}
            style={{ '--team-color': player.color }}
          >
            <span className="card-team">{player.team}</span>
            {player.photo ? (
              <img src={player.photo} alt="" />
            ) : (
              <span className="card-initials">{getInitials(player.name)}</span>
            )}
            <div className="card-body">
              <span className="player-number">{player.number ? `#${player.number}` : player.position}</span>
              <h3>{player.name}</h3>
              <p>{player.position} | {player.style}</p>
            </div>
          </button>
        ))}
      </section>

      <section className="compare-section" id="scout">
        <div className="comparison-panel" style={{ '--team-color': selectedPlayer.color }}>
          <div>
            <p className="section-kicker">Scout card</p>
            <h2>{selectedPlayer.name}</h2>
            <p>{selectedPlayer.detail}</p>
          </div>
          <div className="scout-tags">
            <span>{selectedPlayer.team}</span>
            <span>{selectedPlayer.position}</span>
            <span>{selectedPlayer.style}</span>
            <span>{selectedPlayer.number ? `#${selectedPlayer.number}` : 'Rotation player'}</span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
