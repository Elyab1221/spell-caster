// Core game logic, monster spawning, input handling, Mega Blast, and update loop
function resetGame(startWave){
    const wv=startWave||1;
    enemies=[];
    fireballs=[];
    particles=[];
    bolts=[];
    blasts=[];
    fruits=[];
    popups=[];
    rings=[];
    target=null;
    boss=null;
    towerHP=5;
    score=0;
    wave=wv;
    kills=(wv-1)*8;
    spawnTimer=1;
    flash=0;
    fruitTimer=wv%5===0?4.5:7.5;
    wordsCast=0;
    okKeys=0;
    badKeys=0;
    mana=MAX_MANA;
    combo=0;
    megaCharge=0;
    megaReady=false;
    shake=0;
    lowManaTimer=-1;
    staffPower='fire';
    staffPulse=0;
    if(wv%5===0) spawnBoss(wv);
}
function pickWord(source){
    const base=source||Words;
    const maxLen=4+wave;
    const usedLetters=enemies.map(e=>e.word[0]).concat(fruits.map(f=>f.word[0]));
    if(boss && !boss.dying && boss.word) usedLetters.push(boss.word[0]);
    const pool=base.filter(w=>w.length<=maxLen);
    const list=pool.length?pool:base;
    const fresh=list.filter(w=>!usedLetters.includes(w[0]));
    const finalPool=fresh.length?fresh:list;
    return finalPool[Math.floor(Math.random()*finalPool.length)];
}
function spawnEnemy(){
    const r=Math.random();
    let type='goblin';
    if(wave===1) type=r<0.55?'goblin':r<0.82?'bat':'slime';
    else type=r<0.30?'goblin':r<0.58?'skeleton':r<0.80?'bat':'slime';
    let power=null;
    if(Math.random()<0.2 && !enemies.some(e=>e.power)){
        const names=Object.keys(POWERS);
        power=names[Math.floor(Math.random()*names.length)];
    }
    const wardChance=wave>=2?Math.min(0.35,0.12+(wave-2)*0.05):0;
    const warded=!power && (type==='skeleton' || type==='slime') && Math.random()<wardChance;
    const word=pickWord(power?POWERS[power].words:(warded?HARD_WORDS:null));
    if(!word) return;
    const baseY=GROUND-150-Math.random()*110;
    const baseSpd={goblin:42,bat:38,skeleton:30,slime:24}[type];
    enemies.push({
        x:W+40,
        y:type==='bat'?baseY:GROUND-20,
        baseY:baseY,
        type:type,
        warded:warded,
        cost:warded?WARDED_MANA_COST:MANA_COST,
        word:word,
        typed:0,
        speed:(baseSpd+wave*5+Math.random()*12)*(warded?0.9:1),
        phase:Math.random()*Math.PI*2,
        doomed:false,
        power:power
    });
}
function registerHitKey(){
    okKeys++;
    staffPulse=0.25;
    snd.keyTap(combo);
    syncHud();
}
function registerTypo(ref){
    badKeys++;
    flash=0.25;
    combo=0;
    megaCharge=0;
    megaReady=false;
    snd.typo();
    if(ref) ref.shake=0.3;
    syncHud();
}
function advanceCombo(){
    combo++;
    if(!megaReady){
        megaCharge++;
        if(megaCharge>=MEGA_STEP){
            megaCharge=MEGA_STEP;
            megaReady=true;
            showBanner('MEGA BLAST READY','Next spell chains across foes!');
            snd.waveClear();
        }
    }
}
function handleChar(key){
    if(state!=='playing') return;
    if(!target){
        const fruitMatch=fruits.filter(f=>f.word[0]===key).sort((a,b)=>b.y-a.y)[0];
        const enemyMatch=enemies.filter(en=>!en.doomed && en.word[0]===key).sort((a,b)=>a.x-b.x)[0];
        const bossMatch=boss && !boss.dying && boss.word && boss.word[0]===key?boss:null;
        if(fruitMatch && (mana<22 || (!enemyMatch && !bossMatch))){
            target=fruitMatch;
            target.typed=1;
            registerHitKey();
            checkComplete();
            return;
        }
        if(enemyMatch){
            if(mana<enemyMatch.cost){
                if(fruitMatch){
                    target=fruitMatch;
                    target.typed=1;
                    registerHitKey();
                    checkComplete();
                    return;
                }
                pulseManaWarning();
                return;
            }
            target=enemyMatch;
            staffPower=enemyMatch.power||'fire';
            target.typed=1;
            registerHitKey();
            checkComplete();
            return;
        }
        if(bossMatch){
            if(mana<BOSS_MANA_COST){
                if(fruitMatch){
                    target=fruitMatch;
                    target.typed=1;
                    registerHitKey();
                    checkComplete();
                    return;
                }
                pulseManaWarning();
                return;
            }
            target=bossMatch;
            staffPower=bossMatch.power;
            target.typed=1;
            registerHitKey();
            checkComplete();
            return;
        }
        if(fruitMatch){
            target=fruitMatch;
            target.typed=1;
            registerHitKey();
            checkComplete();
            return;
        }
        registerTypo(null);
        return;
    }
    if(target.word[target.typed]===key){
        if(!target.fruit && target.typed+1>=target.word.length){
            const cost=target.isBoss?BOSS_MANA_COST:target.cost;
            if(mana<cost){
                pulseManaWarning();
                return;
            }
        }
        target.typed++;
        registerHitKey();
        checkComplete();
    }else{
        registerTypo(target);
    }
}
document.addEventListener('keydown',(e)=>{
    if(e.key==='Enter' && (state==='start' || state==='over')){startGame();return;}
    if(e.key==='Escape'){togglePause();return;}
    if(state!=='playing') return;
    if(e.key==='Backspace'){target=null; resetTyping(); snd.dryClick(); return;}
    if(!/^[a-z]$/i.test(e.key)) return;
    handleChar(e.key.toLowerCase());
});
function resetTyping(){
    enemies.forEach(en=>{if(!en.doomed) en.typed=0;});
    fruits.forEach(f=>{f.typed=0});
    if(boss) boss.typed=0;
}
function checkComplete(){
    if(target && target.typed>=target.word.length){
        wordsCast++;
        const ref=target;
        target=null;
        if(ref.fruit) collectFruit(ref);
        else if(ref.isBoss) castOnBoss(ref);
        else castSpell(ref);
        syncHud();
    }
}
function castSpell(enemy){
    mana=Math.max(0,mana-enemy.cost);
    if(megaReady){
        megaReady=false;
        megaCharge=0;
        combo++;
        shake=11;
        snd.megaBlast();
        const extras=enemies.filter(o=>!o.doomed && !o.dead && o!==enemy).sort((a,b)=>a.x-b.x).slice(0,3);
        const sx=TOWER_X+18;
        const sy=GROUND-198;
        addRing(sx,sy,240,'#fff27a');
        addRing(enemy.x,enemy.y-20,190,enemy.power?POWERS[enemy.power].color:'#ffcf5c');
        makeLineBolt(sx,sy,enemy.x,enemy.y-20,'#fff27a');
        let prev=enemy;
        for(const ex of extras){
            ex.doomed=true;
            makeLineBolt(prev.x,prev.y-20,ex.x,ex.y-20,ex.power?POWERS[ex.power].color:'#ffcf5c');
            killEnemy(ex,'#fff27a',50);
            prev=ex;
        }
        enemy.doomed=true;
        killEnemy(enemy,'#fff27a',50);
        addPopup(enemy.x,enemy.y-52,'MEGA BLAST x'+(1+extras.length),'#fff27a');
        return;
    }
    advanceCombo();
    snd.cast(enemy.power);
    enemy.doomed=true;
    fireballs.push({
        x:TOWER_X+18,
        y:GROUND-198,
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
function killEnemy(en,color,bonus){
    if(en.dead) return;
    en.dead=true;
    burst(en.x,en.y-20,color);
    addRing(en.x,en.y-20,bonus?75:46,color);
    const mult=1+Math.min(2,Math.floor(combo/5)*0.25);
    const basePts=(en.warded?en.word.length*15:en.word.length*10);
    const pts=Math.round(basePts*mult)+(bonus||0);
    score+=pts;
    addPopup(en.x,en.y-42,'+'+pts+(mult>1?' x'+mult:''),color);
    kills++;
    if(kills%8===0 && !boss){
        wave++;
        mana=Math.min(MAX_MANA,mana+15);
        snd.waveClear();
        if(wave%5===0) spawnBoss(wave);
        else showBanner('Wave '+wave);
    }
    if(target===en) target=null;
}
function makeBolt(x,y){
    const pts=[{x:x,y:0}];
    for(let py=40;py<y;py+=40) pts.push({x:x+(Math.random()-0.5)*40,y:py});
    pts.push({x:x,y:y});
    bolts.push({pts:pts,life:0.3,color:'#fff27a'});
}
function makeLineBolt(x1,y1,x2,y2,color){
    const pts=[{x:x1,y:y1}];
    const segs=6;
    for(let i=1;i<segs;i++){
        const p=i/segs;
        pts.push({
            x:x1+(x2-x1)*p+(Math.random()-0.5)*26,
            y:y1+(y2-y1)*p+(Math.random()-0.5)*26
        });
    }
    pts.push({x:x2,y:y2});
    bolts.push({pts:pts,life:0.32,color:color||'#fff27a'});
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
function damageTower(dmg){
    towerHP=Math.max(0,towerHP-(dmg||1));
    flash=0.4;
    shake=Math.max(shake,9);
    combo=0;
    megaCharge=0;
    megaReady=false;
    snd.towerHit();
    addPopup(TOWER_X+12,GROUND-140,'-'+(dmg||1)+' \u2665','#ff5555');
}
function update(dt){
    if(!boss){
        spawnTimer-=dt;
        if(spawnTimer<=0){
            spawnEnemy();
            spawnTimer=Math.max(0.8,2.8-wave*0.2);
        }
    }
    const minCost=boss?BOSS_MANA_COST:MANA_COST;
    if(mana<minCost && fruits.length===0){
        if(lowManaTimer<0) lowManaTimer=0.52;
        lowManaTimer-=dt;
        if(lowManaTimer<=0){
            spawnFruit();
            lowManaTimer=-1;
        }
    }else{
        lowManaTimer=-1;
    }
    const now=Date.now();
    for(const en of enemies){
        if(en.frozen>0){en.frozen-=dt;continue;}
        if(!en.doomed){
            en.x-=en.speed*dt;
            if(en.type==='bat') en.y=en.baseY+Math.sin(now/180+en.phase)*18;
            else if(en.type==='slime') en.y=(GROUND-20)-Math.abs(Math.sin(now/200+en.phase))*12;
        }
    }
    for(const en of enemies){
        if(!en.doomed && en.x<TOWER_X+40){
            damageTower(1);
            burst(en.x,en.y,'#ff5555');
            en.dead=true;
            if(target===en) target=null;
        }
    }
    for(const fb of fireballs){
        const ty=fb.isBoss?fb.enemy.y:fb.enemy.y-20;
        const tx=fb.isBoss?fb.enemy.x-30:fb.enemy.x;
        const dx=tx-fb.x;
        const dy=ty-fb.y;
        const dist=Math.hypot(dx,dy);
        const step=700*dt;
        if(dist<=step){
            fb.hit=true;
            if(fb.isBoss){
                snd.hit(fb.enemy.power);
                damageBoss(fb.enemy);
            }else if(!fb.enemy.dead){
                snd.hit(fb.enemy.power);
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
    updateBoss(dt);
    updateFruits(dt);
    updateUI(dt);
    if(flash>0) flash-=dt;
    if(towerHP<=0) endGame();
}
