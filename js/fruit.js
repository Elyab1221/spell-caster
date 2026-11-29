const FRUIT_WORDS=['pitaya','pitahaya','dragon','scales','nectar','ember','wyvern','hoard'];
function pickFruitWord(){
    let used=enemies.map(e=>e.word[0]).concat(fruits.map(f=>f.word[0]));
    if(boss && !boss.dying && boss.word) used.push(boss.word[0]);
    const free=FRUIT_WORDS.filter(W=>!used.includes(W[0]));
    if(!free.length) return null;
    return free[Math.floor(Math.random()*free.length)];
}
function spawnFruit(){
    if(fruits.length>=2) return;
    const word=pickFruitWord();
    if(!word) return;
    fruits.push({
        x:TOWER_X+160+Math.random()*(W-TOWER_X-260),
        y:-30,
        word:word,
        typed:0,
        speed:42+wave*3,
        fruit:true
    });
}
function collectFruit(f){
    fruits=fruits.filter(x=>x!==f);
    const gain=Math.min(MAX_MANA-mana,FRUIT_MANA_GAIN);
    mana=Math.min(MAX_MANA,mana+FRUIT_MANA_GAIN);
    score+=40;
    advanceCombo();
    snd.fruitHarvest();
    makeLineBolt(TOWER_X+18,GROUND-198,f.x,f.y,'#ff4d9d');
    if(towerHP<5){
        towerHP++;
        addPopup(f.x,f.y-36,'+1 ♥ & +'+(gain||FRUIT_MANA_GAIN)+' MANA','#7bd88f');
    }else{
        score+=50;
        addPopup(f.x,f.y-24,'+'+(gain||FRUIT_MANA_GAIN)+' MANA & +90','#ff9fc9');
    }
    burst(f.x,f.y,'#ff4d9d');
    burst(f.x,f.y,'#faf6ed');
    burst(f.x,f.y,'#7bd88f');
}
function updateFruits(dt){
    fruitTimer-=dt;
    if(fruitTimer<=0 && fruits.length<2){
        if(mana<88 || fruits.length===0) spawnFruit();
        fruitTimer=boss?5.5:Math.max(5.5,11-wave*0.4);
    }
    for(const f of fruits){
        f.y+=f.speed*dt;
        if(f.y>GROUND-10){
            f.gone=true;
            if(target===f) target=null;
        }
    }
    fruits=fruits.filter(f=>!f.gone);
}
function drawFruits(){
    for(const f of fruits){
        const fy=f.y+Math.sin(Date.now()/220+f.x)*2;
        if(f===target){
            const glow=ctx.createRadialGradient(f.x,fy,6,f.x,fy,52);
            glow.addColorStop(0,'rgba(255,207,92,0.75)');
            glow.addColorStop(1,'rgba(255,207,92,0)');
            ctx.fillStyle=glow;
            ctx.beginPath();
            ctx.arc(f.x,fy,52,0,Math.PI*2);
            ctx.fill();
        }
        ctx.save();
        ctx.strokeStyle='#2c1824';
        ctx.lineWidth=2;
        ctx.fillStyle='#5eb868';
        ctx.beginPath();
        ctx.moveTo(f.x-5,fy-20);
        ctx.quadraticCurveTo(f.x-10,fy-32,f.x-2,fy-29);
        ctx.quadraticCurveTo(f.x,fy-36,f.x+4,fy-28);
        ctx.quadraticCurveTo(f.x+11,fy-31,f.x+5,fy-20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='#4ea65a';
        for(const side of [-1,1]){
            for(let i=-1;i<=1;i++){
                ctx.beginPath();
                ctx.moveTo(f.x+side*15,fy+i*10);
                ctx.quadraticCurveTo(f.x+side*29,fy+i*10-8,f.x+side*25,fy+i*10-2);
                ctx.quadraticCurveTo(f.x+side*22,fy+i*10+6,f.x+side*15,fy+i*10+6);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }
        }
        ctx.fillStyle='#d6246e';
        ctx.beginPath();
        ctx.ellipse(f.x,fy,18,23,0,0,Math.PI*2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='rgba(255,205,230,0.4)';
        ctx.beginPath();
        ctx.ellipse(f.x-6,fy-7,5,10,-0.3,0,Math.PI*2);
        ctx.fill();
        ctx.fillStyle='#8c1244';
        for(const [sx,sy] of [[-4,4],[6,-3],[2,9],[-7,-5],[8,6]]){
            ctx.beginPath();
            ctx.arc(f.x+sx,fy+sy,1.4,0,Math.PI*2);
            ctx.fill();
        }
        ctx.restore();
        drawPlaque(f.x,fy-32,f.word,f.typed,{border:'#d6246e',icon:null,active:f===target,shake:f.shake});
    }
}