// Wave 5+ Dragon Boss encounters, multi-word incantation scroll, and dragon breath attack
const BOSS_PRESETS=[
    {power:'fire',title:'PYROX THE CRIMSON WYRM',phrase:'ignis draconis cadat in cinis'},
    {power:'ice',title:'BOREALIS THE FROST DRAKE',phrase:'glacies aeterna frangit alam'},
    {power:'lightning',title:'FULGURAX THE STORM SOVEREIGN',phrase:'fulgur caeli vincit bestiam'},
    {power:'fire',title:'INFERNUS THE ELDER WYRM',phrase:'flamma magna delet umbram'}
];
function spawnBoss(waveNum){
    const idx=Math.floor(waveNum/5-1)%BOSS_PRESETS.length;
    const preset=BOSS_PRESETS[idx];
    const phraseWords=preset.phrase.split(' ');
    if(waveNum>=10) phraseWords.push('tempestas');
    boss={
        isBoss:true,
        title:preset.title,
        power:preset.power,
        words:phraseWords,
        wordIdx:0,
        word:phraseWords[0],
        typed:0,
        hp:phraseWords.length,
        maxHp:phraseWords.length,
        x:W+150,
        targetX:W-200,
        y:GROUND-175,
        baseY:GROUND-175,
        breath:0,
        breathRate:Math.min(20,12+(waveNum-5)*0.8),
        breathingT:0,
        wingPhase:0,
        shake:0,
        hitFlash:0,
        dying:false
    };
    fruitTimer=Math.min(fruitTimer,4.5);
    showBanner('WAVE '+waveNum+' BOSS',boss.title);
}
function castOnBoss(b){
    const useMega=megaReady;
    mana=Math.max(0,mana-BOSS_MANA_COST);
    b.typed=0;
    b.wordIdx++;
    b.word=b.words[b.wordIdx]||'';
    const col=POWERS[b.power].color;
    const sx=TOWER_X+18;
    const sy=GROUND-198;
    if(useMega){
        megaReady=false;
        megaCharge=0;
        combo++;
        b.breath=Math.max(0,b.breath-55);
        shake=12;
        snd.megaBlast();
        addRing(b.x,b.y,220,'#fff27a');
        makeLineBolt(sx,sy,b.x-30,b.y);
        score+=240;
        addPopup(b.x,b.y-55,'MEGA STAGGER +240','#fff27a');
        damageBoss(b);
    }else{
        advanceCombo();
        b.breath=Math.max(0,b.breath-24);
        snd.cast(b.power);
        if(b.power==='lightning'){
            makeLineBolt(sx,sy,b.x-30,b.y);
            damageBoss(b);
        }else{
            fireballs.push({
                x:sx,
                y:sy,
                enemy:b,
                isBoss:true,
                color:col
            });
        }
    }
}
function damageBoss(b){
    if(!b || b.dying) return;
    b.hp=Math.max(0,b.hp-1);
    b.hitFlash=0.22;
    shake=Math.max(shake,6);
    const col=POWERS[b.power].color;
    burst(b.x-25,b.y,col);
    score+=120;
    addPopup(b.x-20,b.y-25,'+120',col);
    if(b.hp<=0 || b.wordIdx>=b.words.length){
        b.dying=true;
        shake=14;
        snd.megaBlast();
        snd.waveClear();
        for(let i=0;i<3;i++) burst(b.x,b.y,'#ff4d9d');
        for(let i=0;i<2;i++) burst(b.x-20,b.y,'#fff27a');
        addRing(b.x,b.y,260,'#ff4d9d');
        const bonus=500+wave*40;
        score+=bonus;
        if(towerHP<5){
            towerHP++;
            addPopup(TOWER_X,GROUND-210,'+1 ♥','#7bd88f');
        }
        mana=Math.min(MAX_MANA,mana+25);
        addPopup(b.x,b.y-35,'BOSS SLAIN +'+bonus,'#7bd88f');
        boss=null;
        if(target && target.isBoss) target=null;
        wave++;
        kills=wave*8-8;
        showBanner('Wave '+wave,'The wyrm retreats!');
    }
}
function updateBoss(dt){
    if(!boss || boss.dying) return;
    boss.wingPhase+=dt*5.2;
    if(boss.shake>0) boss.shake=Math.max(0,boss.shake-dt);
    if(boss.hitFlash>0) boss.hitFlash=Math.max(0,boss.hitFlash-dt);
    if(boss.x>boss.targetX){
        boss.x=Math.max(boss.targetX,boss.x-165*dt);
        return;
    }
    boss.y=boss.baseY+Math.sin(Date.now()/450)*14;
    if(boss.breathingT>0){
        boss.breathingT-=dt;
        if(Math.random()<dt*45){
            particles.push({
                x:boss.x-76,
                y:boss.y+8,
                vx:-680,
                vy:(GROUND-100-boss.y)*1.1+(Math.random()-0.5)*85,
                life:0.45,
                color:Math.random()<0.5?'#ff5e24':'#ffae38'
            });
        }
    }else{
        boss.breath+=boss.breathRate*dt;
        if(boss.breath>68 && Math.random()<dt*16){
            particles.push({
                x:boss.x-74,
                y:boss.y+6,
                vx:-45-Math.random()*40,
                vy:-22-Math.random()*20,
                life:0.45,
                color:'#8a8194'
            });
        }
        if(boss.breath>=100){
            boss.breath=0;
            boss.breathingT=0.85;
            snd.dragonBreath();
            damageTower(1);
        }
    }
}
function drawBoss(){
    if(!boss || boss.dying) return;
    const b=boss;
    const sx=b.shake>0?Math.sin(Date.now()/20)*5:0;
    const x=b.x+sx;
    const y=b.y;
    const flap=Math.sin(b.wingPhase)*26;
    ctx.save();
    ctx.translate(x,y);
    if(b.breathingT>0){
        const grad=ctx.createLinearGradient(-75,10,-(x-TOWER_X),GROUND-90-y);
        grad.addColorStop(0,'rgba(255,94,36,0.85)');
        grad.addColorStop(0.6,'rgba(255,174,56,0.55)');
        grad.addColorStop(1,'rgba(214,36,110,0.12)');
        ctx.fillStyle=grad;
        ctx.beginPath();
        ctx.moveTo(-72,8);
        ctx.lineTo(-(x-TOWER_X-10),GROUND-160-y);
        ctx.lineTo(-(x-TOWER_X-10),GROUND-30-y);
        ctx.closePath();
        ctx.fill();
    }
    ctx.strokeStyle='#1b1426';
    ctx.lineWidth=2.2;
    ctx.fillStyle='#881337';
    ctx.beginPath();
    ctx.moveTo(8,-14);
    ctx.lineTo(54,-74+flap*0.75);
    ctx.lineTo(82,-22+flap*0.5);
    ctx.lineTo(34,-4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth=5;
    ctx.lineCap='round';
    ctx.beginPath();
    ctx.moveTo(42,10);
    ctx.quadraticCurveTo(96,36+Math.sin(Date.now()/250)*12,118,-12);
    ctx.stroke();
    ctx.lineWidth=2.2;
    ctx.fillStyle=b.hitFlash>0?'#fff6dc':'#9f1239';
    ctx.beginPath();
    ctx.ellipse(10,4,46,26,-0.1,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='#e7d7b9';
    ctx.beginPath();
    ctx.ellipse(4,15,34,11,-0.05,0,Math.PI);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='#d6246e';
    ctx.beginPath();
    ctx.moveTo(-4,-10);
    ctx.lineTo(24,-84+flap);
    ctx.lineTo(64,-36+flap*0.7);
    ctx.lineTo(26,2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle=b.hitFlash>0?'#fff6dc':'#9f1239';
    ctx.beginPath();
    ctx.moveTo(-26,-6);
    ctx.lineTo(-56,-16);
    ctx.lineTo(-78,-4);
    ctx.lineTo(-74,12);
    ctx.lineTo(-44,14);
    ctx.lineTo(-22,14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='#e7d7b9';
    ctx.beginPath();
    ctx.moveTo(-54,-15);
    ctx.lineTo(-38,-32);
    ctx.lineTo(-46,-12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='#fff27a';
    ctx.beginPath();
    ctx.arc(-60,-4,4,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle='rgba(10,8,20,0.35)';
    ctx.beginPath();
    ctx.ellipse(8,GROUND-y+4,64,12,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
}
function drawBossScroll(){
    if(!boss || boss.dying) return;
    const b=boss;
    const sw=Math.min(W-36,600);
    const sh=92;
    const sx=Math.round((W-sw)*0.5);
    const sy=14;
    const col=POWERS[b.power].color;
    const shakeX=b.shake>0?Math.sin(Date.now()/20)*4:0;
    ctx.save();
    ctx.translate(shakeX,0);
    ctx.fillStyle='#1c1917';
    ctx.fillRect(sx+3,sy+3,sw,sh);
    ctx.fillStyle='#faf6ed';
    ctx.strokeStyle='#3b2a1a';
    ctx.lineWidth=2;
    ctx.fillRect(sx,sy,sw,sh);
    ctx.strokeRect(sx,sy,sw,sh);
    ctx.font='16px serif';
    ctx.textAlign='left';
    ctx.textBaseline='middle';
    ctx.fillText(POWERS[b.power].icon,sx+12,sy+18);
    ctx.font='bold 14px "MedievalSharp",serif';
    ctx.fillStyle='#3b2a1a';
    ctx.fillText(b.title,sx+34,sy+18);
    const barW=Math.min(125,sw*0.22);
    const hpX=sx+sw-barW*2-26;
    const brX=sx+sw-barW-12;
    ctx.font='bold 10px monospace';
    ctx.fillStyle='#57534e';
    ctx.fillText('BOSS HP',hpX,sy+11);
    ctx.fillStyle=b.breath>70?'#b91c1c':'#c2410c';
    ctx.fillText('DRAGON BREATH',brX,sy+11);
    ctx.fillStyle='#ebe3d2';
    ctx.fillRect(hpX,sy+18,barW,8);
    ctx.fillStyle='#d6246e';
    ctx.fillRect(hpX,sy+18,barW*(b.hp/b.maxHp),8);
    ctx.strokeStyle='#3b2a1a';
    ctx.lineWidth=1.2;
    ctx.strokeRect(hpX,sy+18,barW,8);
    ctx.fillStyle='#ebe3d2';
    ctx.fillRect(brX,sy+18,barW,8);
    ctx.fillStyle=b.breath>75?'#b91c1c':'#c2410c';
    ctx.fillRect(brX,sy+18,barW*Math.min(1,Math.max(0,b.breath/100)),8);
    ctx.strokeRect(brX,sy+18,barW,8);
    ctx.strokeStyle='rgba(59,42,26,0.25)';
    ctx.beginPath();
    ctx.moveTo(sx+12,sy+34);
    ctx.lineTo(sx+sw-12,sy+34);
    ctx.stroke();
    ctx.font='bold 16px "MedievalSharp",serif';
    const gap=14;
    const widths=b.words.map(w=>ctx.measureText(w).width);
    const totalW=widths.reduce((a,v)=>a+v,0)+gap*(b.words.length-1);
    let curX=sx+(sw-totalW)*0.5;
    const textY=sy+64;
    for(let i=0;i<b.words.length;i++){
        const wd=b.words[i];
        const wLen=widths[i];
        if(i<b.wordIdx){
            ctx.fillStyle='rgba(87,83,78,0.45)';
            ctx.fillText(wd,curX,textY);
            ctx.strokeStyle='#15803d';
            ctx.lineWidth=1.5;
            ctx.beginPath();
            ctx.moveTo(curX-2,textY);
            ctx.lineTo(curX+wLen+2,textY);
            ctx.stroke();
        }else if(i===b.wordIdx){
            const isLocked=target===b;
            ctx.fillStyle=isLocked?'#fff6dc':'#ebe3d2';
            ctx.strokeStyle=isLocked?col:'#3b2a1a';
            ctx.lineWidth=1.8;
            ctx.fillRect(curX-6,textY-13,wLen+12,26);
            ctx.strokeRect(curX-6,textY-13,wLen+12,26);
            const done=wd.slice(0,b.typed);
            const rest=wd.slice(b.typed);
            ctx.fillStyle='#b5670a';
            ctx.fillText(done,curX,textY);
            ctx.fillStyle='#3b2a1a';
            ctx.fillText(rest,curX+ctx.measureText(done).width,textY);
        }else{
            ctx.fillStyle='#57534e';
            ctx.fillText(wd,curX,textY);
        }
        curX+=wLen+gap;
    }
    ctx.restore();
}
