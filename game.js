const canvas=document.getElementById('game');
const ctx=canvas.getContext('2d');
const W=canvas.width;
const H=canvas.height;
const GROUND=H-70;
const TOWER_X=150;

const Words=[
    'ignis', 'flamma', 'umbra', 'lux', 'ventus', 'terra', 'aqua', 'fulgur',
  'nox', 'sol', 'luna', 'ferrum', 'arcus', 'vox', 'mors', 'vita',
  'draco', 'gladius', 'fortis', 'caelum', 'silva', 'tempus', 'ardens',
  'tenebris', 'sanguis', 'magicus', 'lumina', 'infernus'
];
let state='start';
let enemies,fireballs,particles;
let target;
let towerHP,score,wave,kills,spawnTimer,flash,lastTime;
let best=0;
try{
    best=Number(localStorage.getItem('spellcaster-best'))||0;
}catch(e){}
const stars=Array.from({length:70},()=>({
    x:Math.random()*W,
    y:Math.random()*(GROUND-40),
    r:Math.random()*1.5+0.4
}));
function resetGame(){
    enemies=[];
    fireballs=[];
    particles=[];
    target=null;
    towerHP=5;
    score=0;
    wave=1;
    kills=0;
    spawnTimer=1;
    flash=0;
}
function pickWord(){
    const maxLen=4+wave;
    const usedLetters=enemies.map(e=>e.word[0]);
    const pool=Words.filter(w=>w.length<=maxLen);
    const list=pool.length?pool:Words;
    const fresh=list.filter(w=>!usedLetters.includes(w[0]));
    const finalPool=fresh.length?fresh:list;
    return finalPool[Math.floor(Math.random()*finalPool.length)];
}
function spawnEnemy(){
    const word=pickWord();
    if(!word) return;
    enemies.push({
        x:W+40,
        y:GROUND-20,
        word:word,
        typed:0,
        speed:28+wave*6+Math.random()*14,
        doomed:false
    });
}
document.addEventListener('keydown',(e)=>{
    if(e.key==='Escape'){togglePause();return;}
    if(state!=='playing') return;
    if(e.key==='Backspace'){target=null; resetTyping(); return;}
    if(!/^[a-z]$/i.test(e.key)) return;
    const key=e.key.toLowerCase();
    if(!target){
        const candidates=enemies.filter(en=>!en.doomed && en.word[0]===key)
        .sort((a,b)=>a.x-b.x);
        if(candidates.length){
            target=candidates[0];
            target.typed=1;
            checkComplete();
        }else{flash=0.25;}
        return;
    }
    if(target.word[target.typed]===key){
        target.typed++;
        checkComplete();
    }else{
        flash=0.25;
    }
});
function resetTyping(){
    enemies.forEach(en=>{if(!en.doomed) en.typed=0;});
}
function checkComplete(){
    if(target && target.typed>=target.word.length){
        castSpell(target);
        target=null;
    }
}
function castSpell(enemy){
    enemy.doomed=true;
    fireballs.push({
        x:TOWER_X+20,
        y:GROUND-150,
        enemy
    });
}
function burst(x,y,color){
    for(let i=0;i<18;i++){
        const a=Math.random()*Math.PI*2;
        const s=40+Math.random()*140;
        particles.push({
            x,
            y,
            vx:Math.cos(a)*s,
            vy:Math.sin(a)*s,
            life:0.6,
            color
        });
    }
}
function update(dt){
    spawnTimer-=dt;
    if(spawnTimer<=0){
        spawnEnemy();
        spawnTimer=Math.max(0.8,2.8-wave*0.2);
    }
    for(const en of enemies){
        if(!en.doomed) en.x-=en.speed*dt;
    }
    for(const en of enemies){
        if(!en.doomed && en.x<TOWER_X+40){
            towerHP--;
            flash=0.4;
            burst(en.x,en.y,'#ff5555');
            en.dead=true;
            if(target===en) target=null;
        }
    }
    for(const fb of fireballs){
        const dx=fb.enemy.x-fb.x;
        const dy=(fb.enemy.y-30)-fb.y;
        const dist=Math.hypot(dx,dy);
        const step=700*dt;
        if(dist<=step){
            fb.hit=true;
            if(!fb.enemy.dead){
                fb.enemy.dead=true;
                burst(fb.enemy.x,fb.enemy.y-30,'#ffb347');
                score+=fb.enemy.word.length*10;
                kills++;
                if(kills%8===0) wave++;
            }
        }else{
            fb.x+=(dx/dist)*step;
            fb.y+=(dy/dist)*step;
        }
    }
    fireballs=fireballs.filter(fb=>!fb.hit);
    enemies=enemies.filter(en=>!en.dead);
    for(const p of particles){
        p.x+=p.vx*dt;
        p.y+=p.vy*dt;
        p.life-=dt;
    }
    particles=particles.filter(p=>p.life>0);
    if(flash>0) flash-=dt;
    if(towerHP<=0) endGame();
}
function drawBackground(){
    const g=ctx.createLinearGradient(0,0,0,GROUND);
    g.addColorStop(0,'#120f2b');
    g.addColorStop(1,'#3a2a66');
    ctx.fillStyle=g;
    ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#f5f0d0';
    for(const s of stars){
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fill();
    }
    ctx.fillStyle='#1f3a2a';
    ctx.fillRect(0,GROUND,W,H-GROUND);
}
function drawTower(){
    ctx.fillStyle='#6d6a7c';
    ctx.fillRect(TOWER_X-40,GROUND-130,80,130);
    ctx.fillStyle='#4b4860';
    for(let i=0;i<4;i++) ctx.fillRect(TOWER_X-40+i*22,GROUND-146,14,16);
    ctx.fillStyle='#ffcf5c';
    ctx.fillRect(TOWER_X-8,GROUND-90,16,24);
    ctx.font='40px serif';
    ctx.textAlign='center';
    ctx.fillText('🧙',TOWER_X,GROUND-150);
}
function drawEnemies(){
    const order=[...enemies].sort((a,b)=>(a===target)-(b===target));
    for(const en of order){
        if(en===target){
            ctx.save();
            ctx.strokeStyle='#ffcf5c';
            ctx.lineWidth=3;
            ctx.shadowColor='#ffcf5c';
            ctx.shadowBlur=14+Math.sin(Date.now()/150)*6;
            ctx.beginPath();
            ctx.arc(en.x,en.y-12,34,0,Math.PI*2);
            ctx.stroke();
            ctx.restore();
        }
        ctx.textAlign='center';
        ctx.font='44px serif';
        ctx.fillText('👹',en.x,en.y+10);
        ctx.font='22px "MedievalSharp",serif';
        const full=ctx.measureText(en.word).width;
        const left=en.x-full/2;
        const typedPart=en.word.slice(0,en.typed);
        const typedW=ctx.measureText(typedPart).width;
        ctx.fillStyle='rgba(18,15,43,0.85)';
        ctx.fillRect(left-6,en.y-66,full+12,28);
        ctx.textAlign='left';
        ctx.fillStyle='#ffcf5c';
        ctx.fillText(typedPart,left,en.y-44);
        ctx.fillStyle=en===target?'#ffffff':'#c9c2e6';
        ctx.fillText(en.word.slice(en.typed),left+typedW,en.y-44);
    }
}
function drawEffects(){
    for(const fb of fireballs){
        ctx.fillStyle='#ff7a2f';
        ctx.beginPath();
        ctx.arc(fb.x,fb.y,9,0,Math.PI*2);
        ctx.fill();
        ctx.fillStyle='#ffe29a';
        ctx.beginPath();
        ctx.arc(fb.x,fb.y,4,0,Math.PI*2);
        ctx.fill();
    }
    for(const p of particles){
        ctx.globalAlpha=Math.max(p.life/0.6,0);
        ctx.fillStyle=p.color;
        ctx.fillRect(p.x,p.y,4,4);
    }
    ctx.globalAlpha=1;
}
function drawHUD(){
    ctx.textAlign='left';
    ctx.font='22px "MedievalSharp",serif';
    ctx.fillStyle='#f1e2bd';
    ctx.fillText('score '+score,16,32);
    ctx.fillText('Wave '+wave,16,60);
    ctx.textAlign='right';
    ctx.fillText('Best '+best,W-16,32);
    ctx.fillText('Tower '+'♥'.repeat(Math.max(towerHP,0)),W-16,60);
    if(flash>0){
        ctx.fillStyle='rgba(255,60,60,'+(flash*0.6)+')';
        ctx.fillRect(0,0,W,H);
    }
}
function draw(){
    drawBackground();
    drawTower();
    drawEnemies();
    drawEffects();
    drawHUD();
}
function loop(time){
    const dt=Math.min((time-lastTime)/1000,0.05);
    lastTime=time;
    if(state==='playing') update(dt);
    draw();
    requestAnimationFrame(loop);
}
function togglePause(){
    if(state==='playing'){
        state = 'paused';
        document.getElementById('pause').classList.remove('hidden');
    }else if(state==='paused'){
        state='playing';
        document.getElementById('pause').classList.add('hidden');
    }
}
function startGame(){
    resetGame();
    state='playing';
    document.getElementById('pauseBtn').classList.remove('hidden')
    document.getElementById('start').classList.add('hidden');
    document.getElementById('over').classList.add('hidden');
}
function endGame(){
    state='over';
    document.getElementById('pauseBtn').classList.add('hidden');
    if(score>best){
        best=score;
        try{localStorage.setItem('spellcaster-best',String(best));}catch(e){}
    }
    document.getElementById('result').textContent='Score '+score+' .Wave '+wave+' .Best '+best;
    document.getElementById('over').classList.remove('hidden');
}
document.getElementById('startBtn').addEventListener('click',startGame);
document.getElementById('againBtn').addEventListener('click',startGame);
document.getElementById('resumeBtn').addEventListener('click',togglePause);
document.getElementById('pauseBtn').addEventListener('click',(e)=>{togglePause();e.currentTarget.blur();});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden && state==='playing') togglePause();
})
resetGame();
lastTime=performance.now();
requestAnimationFrame(loop);
