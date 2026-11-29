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
            const pulse=1+Math.sin(Date.now()/150)*0.08;
            const r=56*pulse;
            const glow=ctx.createRadialGradient(en.x,en.y-12,8,en.x,en.y-12,r);
            glow.addColorStop(0,'rgba(255,207,92,0.75)');
            glow.addColorStop(0.6,'rgba(255,207,92,0.35)');
            glow.addColorStop(1,'rgba(255,207,92,0)');
            ctx.fillStyle=glow;
            ctx.beginPath();
            ctx.arc(en.x,en.y-12,r,0,Math.PI*2);
            ctx.fill();
            ctx.strokeStyle='rgba(255,230,150,0.9)';
            ctx.lineWidth=2;
            ctx.beginPath();
            ctx.arc(en.x,en.y-12,34,0,Math.PI*2);
            ctx.stroke();
        }
            if(en.power){
            const p=POWERS[en.power];
            ctx.globalAlpha=0.3+Math.sin(Date.now()/200)*0.12;
            ctx.fillStyle=p.color;
            ctx.beginPath();
            ctx.arc(en.x,en.y-12,40,0,Math.PI*2);
            ctx.fill();
            ctx.globalAlpha=1;
            ctx.strokeStyle=p.color;
            ctx.lineWidth=3;
            ctx.beginPath();
            ctx.arc(en.x,en.y-12,40,0,Math.PI*2);
            ctx.stroke();
        }
        ctx.textAlign='center';
        ctx.font='44px serif';
        ctx.fillText('👹',en.x,en.y+10);
        if(en.frozen>0){
            ctx.fillStyle='rgba(127,214,255,0.45)';
            ctx.beginPath();
            ctx.arc(en.x,en.y-12,30,0,Math.PI*2);
            ctx.fill();
        }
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
        ctx.fillStyle=en===target?'#ffffff':(en.power?POWERS[en.power].color:'#c9c2e6');        ctx.fillText(en.word.slice(en.typed),left+typedW,en.y-44);
        if(en.power){
            ctx.font='20px serif';
            ctx.fillText(POWERS[en.power].icon,left-22,en.y-44);
        }
    }
}
function drawEffects(){
    for(const b of blasts){
        const t=1-b.life/0.5;
        const r=140*t;
        const g=ctx.createRadialGradient(b.x,b.y,r*0.3,b.x,b.y,r);
        g.addColorStop(0,'rgba(255,200,80,0)');
        g.addColorStop(0.7,'rgba(255,122,47,'+(0.55*(1-t))+')');
        g.addColorStop(1,'rgba(255,60,20,0)');
        ctx.fillStyle=g;
        ctx.beginPath();
        ctx.arc(b.x,b.y,r,0,Math.PI*2);
        ctx.fill();
        ctx.strokeStyle='rgba(255,160,60,'+(1-t)+')';
        ctx.lineWidth=4;
        ctx.beginPath();
        ctx.arc(b.x,b.y,r,0,Math.PI*2);
        ctx.stroke();
    }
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
    for(const b of bolts){
        ctx.globalAlpha=Math.max(b.life/0.3,0);
        ctx.strokeStyle='#fff27a';
        ctx.lineWidth=4;
        ctx.beginPath();
        b.pts.forEach((p,i)=>{if(i) ctx.lineTo(p.x,p.y); else ctx.moveTo(p.x,p.y);});
        ctx.stroke();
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
    drawFruits();
    drawEffects();
    drawHUD();
}
