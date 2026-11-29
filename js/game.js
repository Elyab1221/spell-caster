function resetGame(){
    enemies=[];
    fireballs=[];
    particles=[];
    bolts=[];
    blasts=[];
    fruits=[];
    target=null;
    towerHP=5;
    score=0;
    wave=1;
    kills=0;
    spawnTimer=1;
    flash=0;
    fruitTimer=12;
}
function pickWord(source){
    const base=source||Words;
    const maxLen=4+wave;
    const usedLetters=enemies.map(e=>e.word[0]).concat(fruits.map(f=>f.word[0]));
    const pool=base.filter(w=>w.length<=maxLen);
    const list=pool.length?pool:base;
    const fresh=list.filter(w=>!usedLetters.includes(w[0]));
    const finalPool=fresh.length?fresh:list;
    return finalPool[Math.floor(Math.random()*finalPool.length)];
}
function spawnEnemy(){
     let power=null;
    if(Math.random()<0.18 && !enemies.some(e=>e.power)){
        const names=Object.keys(POWERS);
        power=names[Math.floor(Math.random()*names.length)];
    }
    const word=pickWord(power?POWERS[power].words:null);
    if(!word) return;
    enemies.push({
        x:W+40,
        y:GROUND-20,
        word:word,
        typed:0,
        speed:28+wave*6+Math.random()*14,
        doomed:false,
        power:power
    });
}
document.addEventListener('keydown',(e)=>{
    if(e.key==='Enter' && (state==='start' || state==='over')){startGame();return;}
    if(e.key==='Escape'){togglePause();return;}
    if(state!=='playing') return;
    if(e.key==='Backspace'){target=null; resetTyping(); return;}
    if(!/^[a-z]$/i.test(e.key)) return;
    const key=e.key.toLowerCase();
    if(!target){
        const candidates=enemies.filter(en=>!en.doomed && en.word[0]===key)
        .concat(fruits.filter(f=>f.word[0]===key))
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
        flash=0.25; target.shake=0.3
    }
});
function resetTyping(){
    enemies.forEach(en=>{if(!en.doomed) en.typed=0;});
    fruits.forEach(f=>{f.typed=0});
}
function checkComplete(){
    if(target && target.typed>=target.word.length){
        if(target.fruit) collectFruit(target);
        else castSpell(target);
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
function killEnemy(en,color){
    if(en.dead) return;
    en.dead=true;
    burst(en.x,en.y-30,color);
    score+=en.word.length*10;
    kills++;
    if(kills%8===0) {wave++;showBanner('Wave '+wave);};
    if(target===en) target=null;
}
function makeBolt(x,y){
    const pts=[{x:x,y:0}];
    for(let py=40;py<y;py+=40) pts.push({x:x+(Math.random()-0.5)*40,y:py});
    pts.push({x:x,y:y});
    bolts.push({pts:pts,life:0.3});
}
function triggerPower(en){
    if(en.power==='fire'){
        blasts.push({x:en.x,y:en.y-12,life:0.5});
        for(let i=0;i<3;i++) burst(en.x,en.y-30,'#ff7a2f');
        for(const other of enemies){
            if(other!==en && Math.hypot(other.x-en.x,other.y-en.y)<140){
                killEnemy(other,'#ff7a2f');
            }
        }
    }
    if(en.power==='ice'){
        for(const other of enemies){
            if(other!==en && !other.dead){
                other.frozen=3;
                burst(other.x,other.y-30,'#7fd6ff');
            }
        }
    }
    if(en.power==='lightning'){
        makeBolt(en.x,en.y-30);
        const pool=enemies.filter(o=>o!==en && !o.dead);
        pool.sort(()=>Math.random()-0.5);
        const n=2+Math.floor(Math.random()*3);
        for(const o of pool.slice(0,n)){
            makeBolt(o.x,o.y-30);
            killEnemy(o,'#fff27a');
        }
    }
}
function update(dt){
    spawnTimer-=dt;
    if(spawnTimer<=0){
        spawnEnemy();
        spawnTimer=Math.max(0.8,2.8-wave*0.2);
    }
    for(const en of enemies){
        if(en.frozen>0){en.frozen-=dt;continue;}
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
                killEnemy(fb.enemy,'#ffb347');
                triggerPower(fb.enemy);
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
    for(const b of bolts) b.life-=dt;
    bolts=bolts.filter(b=>b.life>0);
    for(const b of blasts) b.life-=dt;
    blasts=blasts.filter(b=>b.life>0);
    updateFruits(dt);
    updateUI(dt);
    if(flash>0) flash-=dt;
    if(towerHP<=0) endGame();
}
