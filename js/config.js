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

const POWERS={
        fire:{icon:'\u{1F525}', color:'#ff7a2f',words:[]},
    ice:{icon: '\u2744\uFE0F',color:'#7fd6ff',words:[]},
    lightning:{icon:'\u26A1',color:'#fff27a',words:[]}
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
