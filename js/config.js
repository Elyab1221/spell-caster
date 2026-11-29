const canvas=document.getElementById('game');
const ctx=canvas.getContext('2d');
const W=canvas.width;
const H=canvas.height;
const GROUND=H-70;
const TOWER_X=150;

const MAX_MANA=100;
const MANA_COST=9;
const WARDED_MANA_COST=12;
const BOSS_MANA_COST=10;
const FRUIT_MANA_GAIN=38;
const MEGA_STEP=5;

const Words=[
    'ignis', 'flamma', 'umbra', 'lux', 'ventus', 'terra', 'aqua', 'fulgur',
  'nox', 'sol', 'luna', 'ferrum', 'arcus', 'vox', 'mors', 'vita',
  'draco', 'gladius', 'fortis', 'caelum', 'silva', 'tempus', 'ardens',
  'tenebris', 'sanguis', 'magicus', 'lumina', 'infernus'
];
const HARD_WORDS=[
    'incendium', 'conflagro', 'crystallum', 'congelare', 'tempestas',
    'fulminare', 'tonitruum', 'pyromantia', 'obscuritas', 'glacialis'
];
const POWERS={
        fire:{icon:'🔥', color:'#ff7a2f',words:['jong','roku','zuko','vulcanus']},
    ice:{icon: '❄️',color:'#7fd6ff',words:['katara','gelu','frigus','glacius']},
    lightning:{icon:'⚡',color:'#fff27a',words:['aang','ozai','mako','azula','tonitrus']}
}
let state='start';
let enemies,fireballs,particles,bolts,blasts,fruits,popups,rings;
let target,boss;
let towerHP,score,wave,kills,spawnTimer,flash,lastTime,fruitTimer,wordsCast,okKeys,badKeys;
let mana,combo,megaCharge,megaReady,shake,lowManaTimer,staffPower,staffPulse;
let best=0;
try{
    best=Number(localStorage.getItem('spellcaster-best'))||0;
}catch(e){}
const stars=Array.from({length:70},()=>({
    x:Math.random()*W,
    y:Math.random()*(GROUND-40),
    r:Math.random()*1.5+0.4
}));
