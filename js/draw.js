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
        drawPlaque(en.x,en.y-38,en.word,en.typed,{border:en.power?POWERS[en.power].color:'#6b5a3a',icon:en.power?POWERS[en.power].icon:null,active:en===target,shake:en.shake});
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
    syncHud();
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
    drawBanner();
}
