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
        addPopup(f.x,f.y-36,'+1 \u2665 & +'+(gain||FRUIT_MANA_GAIN)+' MANA','#7bd88f');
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
        const fy=f.y+Math.sin(Date.now()/220+f.x)*2.5;
        const flap=Math.sin(Date.now()/160+f.x)*4.5;
        const aura=ctx.createRadialGradient(f.x,fy,6,f.x,fy,f===target?56:38);
        aura.addColorStop(0,f===target?'rgba(255,207,92,0.8)':'rgba(170,210,245,0.34)');
        aura.addColorStop(0.6,f===target?'rgba(255,207,92,0.3)':'rgba(215,175,240,0.18)');
        aura.addColorStop(1,'rgba(255,207,92,0)');
        ctx.fillStyle=aura;
        ctx.beginPath();
        ctx.arc(f.x,fy,f===target?56:38,0,Math.PI*2);
        ctx.fill();
        ctx.save();
        ctx.translate(f.x,fy);
        ctx.strokeStyle='#2c1824';
        ctx.lineWidth=1.8;
        ctx.lineJoin='round';
        ctx.fillStyle='#8c1747';
        ctx.beginPath();
        ctx.moveTo(-4,-5);
        ctx.lineTo(-16,-28+flap);
        ctx.lineTo(-4,-20+flap*0.6);
        ctx.lineTo(2,-10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='#789b2b';
        ctx.beginPath();
        ctx.moveTo(-16,-28+flap);
        ctx.lineTo(-19,-32+flap);
        ctx.lineTo(-10,-24+flap*0.8);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle='#c42260';
        ctx.beginPath();
        ctx.moveTo(2,-3);
        ctx.lineTo(24,-29+flap);
        ctx.lineTo(20,-18+flap*0.7);
        ctx.lineTo(26,-15+flap*0.5);
        ctx.lineTo(18,-7);
        ctx.lineTo(13,2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='#96b532';
        for(const [tx,ty,bx,by] of [[24,-29+flap,19,-22+flap*0.8],[26,-15+flap*0.5,20,-15+flap*0.6]]){
            ctx.beginPath();
            ctx.moveTo(tx+4,ty-3);
            ctx.lineTo(bx,by-4);
            ctx.lineTo(bx+2,by+2);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle='#f7eff3';
        ctx.beginPath();
        ctx.moveTo(4,-4);
        ctx.lineTo(20,-22+flap*0.85);
        ctx.lineTo(16,-8);
        ctx.lineTo(11,0);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle='#1f161c';
        for(const [sx,sy] of [[10,-7],[14,-11],[17,-16+flap*0.5],[12,-3],[15,-7]]){
            ctx.beginPath();
            ctx.arc(sx,sy,1.15,0,Math.PI*2);
            ctx.fill();
        }
        ctx.fillStyle='#a11b4f';
        ctx.beginPath();
        ctx.moveTo(10,6);
        ctx.quadraticCurveTo(25,8,23,19);
        ctx.quadraticCurveTo(18,28,4,25);
        ctx.quadraticCurveTo(12,21,15,15);
        ctx.quadraticCurveTo(16,10,8,9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='#789b2b';
        for(const [tx,ty] of [[22,13],[22,20],[13,26]]){
            ctx.beginPath();
            ctx.moveTo(tx,ty);
            ctx.lineTo(tx+6,ty+2);
            ctx.lineTo(tx-2,ty+5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle='#c82462';
        ctx.beginPath();
        ctx.ellipse(2,5,13,10,-0.25,0,Math.PI*2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='#911847';
        ctx.beginPath();
        ctx.ellipse(4,8,8,5.5,-0.2,0,Math.PI);
        ctx.fill();
        ctx.fillStyle='#96b532';
        ctx.beginPath();
        ctx.moveTo(-4,-3);
        ctx.lineTo(0,-9);
        ctx.lineTo(3,-3);
        ctx.lineTo(8,-8);
        ctx.lineTo(9,-1);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle='#d63370';
        ctx.beginPath();
        ctx.ellipse(-11,9,9,6.5,0.3,0,Math.PI*2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='#f7eff3';
        ctx.beginPath();
        ctx.ellipse(-6,2,3,5.5,-0.3,0,Math.PI*2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='#1f161c';
        for(const [dx,dy] of [[-6,1],[-5,4]]){
            ctx.beginPath();
            ctx.arc(dx,dy,0.9,0,Math.PI*2);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(-11,8,2,0,Math.PI*2);
        ctx.fill();
        ctx.fillStyle='#fff';
        ctx.beginPath();
        ctx.arc(-11.6,7.4,0.7,0,Math.PI*2);
        ctx.fill();
        ctx.fillStyle='#701034';
        for(const [nx,ny,nr] of [[-17,11,1.1],[-14,12.5,1]]){
            ctx.beginPath();
            ctx.arc(nx,ny,nr,0,Math.PI*2);
            ctx.fill();
        }
        ctx.fillStyle='#b22058';
        for(const [lx,ly] of [[-12,16],[-3,15]]){
            ctx.beginPath();
            ctx.ellipse(lx,ly,3.5,2.2,0.2,0,Math.PI*2);
            ctx.fill();
            ctx.stroke();
        }
        ctx.restore();
        drawPlaque(f.x,fy-38,f.word,f.typed,{border:'#d6246e',icon:null,active:f===target,shake:f.shake});
    }
}