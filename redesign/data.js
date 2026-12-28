// Project content for the prototypes, taken from the live homepage.
const A='../assets/';
const seq=(dir,name,n)=>Array.from({length:n},(_,i)=>`${dir}/${String(i+1).padStart(2,'0')}-${name}-wip.jpg`);
const WORK=[
{id:'hammerhead',name:'AFM-42 Hammerhead',group:'Competition',type:'Original vehicle',role:'3D modeler, designer',date:'2024 – 2025',
 text:'Original design for Badimo’s seasonal Jailbreak competition. Top-voted vehicle of the cycle, picked by the developers to ship in the live game.',
 link:['Reddit post','https://www.reddit.com/r/JailbreakCreations/comments/198j1g2/s20_grand_prize_behold'],
 img:['Hammerhead 2.jpg','Hammerhead 4.jpg','Hammerhead 3.jpg','rocket-hammerhead-poster.jpg']},
{id:'razor',name:'Razor-88',group:'Competition',type:'Original vehicle',role:'3D modeler, designer',date:'Sep 2024',
 text:'Retro-futuristic drop-top drawing on the C4 Corvette, Callaway Sledgehammer, Ferrari Testarossa and Cyberpunk’s Quadra Turbo R.',
 link:['Reddit post','https://www.reddit.com/r/JailbreakCreations/comments/1fdbstg/s23_the_razor88_retro_droptop_popups/'],
 img:['Razor-88 (4).jpg','Razor-88 (3).jpg','Razor-88 (2).jpg']},
{id:'wheelie',name:'Wheelie District',group:'Commissions',type:'Game vehicles',role:'3D modeler',date:'Jun – Aug 2026',
 text:'Recurring commissions for a live multiplayer game with 80M+ plays. Hypercars, police vehicles and dirt bikes, built to the studio’s in-game spec.',
 link:['Play the game','https://www.roblox.com/games/89490838554710/Wheelie-District'],
 img:['bugatti-chiron-super-sport.jpg','police-charger.jpg','police-explorer.jpg','mclaren-765lt.jpg','Screenshot 2026-05-19 154751.jpg','Screenshot 2026-05-19 155137.jpg']},
{id:'amp',name:'AMP Mansion',group:'Commissions',type:'Environment',role:'3D modeler, builder',date:'Oct 2024 – May 2025',
 text:'A 200+ hour recreation of a celebrity’s mansion for a client, with a complete interior, optimized for game engines.',
 img:['amp-mansion-1.jpg','amp-mansion-4.jpg','amp-mansion-5.jpg','amp-mansion-8.jpg','amp-mansion-3.jpg']},
{id:'buggy',name:'Ramp Buggy',group:'Commissions',type:'Vehicle',
 text:'One-off commission based on the Ramp Buggy from Grand Theft Auto V.',
 img:['Ramp Buggy.jpg','Ramp Buggy (2).jpg','Ramp Buggy (3).jpg']},
{id:'tourbillon',name:'Bugatti Tourbillon',group:'Passion projects',type:'Vehicle',
 text:'Recreation of Bugatti’s V16 hybrid hypercar.',
 img:['Tourbillon.jpg','Tourbillon (2).jpg','Tourbillon (4).jpg']},
{id:'ducati',name:'Ducati Panigale V4',group:'Passion projects',type:'Motorcycle',
 text:'Stylized low-poly Panigale V4 in Ducati red, on a reflective studio floor.',
 img:['ducati.jpg','ducati 2.jpg','ducatis.jpg']},
{id:'house',name:'Modern Residence',group:'Passion projects',type:'Architecture',
 text:'A modern home with a glass-walled car gallery, floating staircase, marble living space and poolside terrace.',
 img:['house exterior.jpg','Interior 4.jpg','Interior 3.jpg','rear 2.jpg']},
{id:'renders',name:'Vehicle renders',group:'Passion projects',type:'Scenes',
 text:'The Tumbler, a Cybertruck in the dunes, a Bentley in a showroom and a Countach in a cyberpunk-style city.',
 img:['batmobile 3.jpg','Cybertruck Dunes rear.jpg','Bentley Casino.jpg','HEAT.jpg']}];
const BUILDS={
 hammerhead:{name:'Hammerhead',frames:[...seq('build-log/hammerhead','hammerhead',17)],
  stages:[[0,'Start'],[2,'Chassis'],[5,'Rocket prototype'],[8,'Redesign'],[15,'Final'],[16,'In game']]},
 razor:{name:'Razor-88',frames:[...seq('build-log/razor-88','razor-88',10),'Razor-88 (3).jpg','Razor-88 (4).jpg'],stages:[[0,'Work in progress'],[10,'Final']]}};
