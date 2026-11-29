const MONSTER_PALETTES={
    normal:{body:'#5c8d4c',belly:'#82b86b',horn:'#e6d3a7',eye:'#ffcf5c'},
    fire:{body:'#b83a24',belly:'#e06538',horn:'#ffae42',eye:'#fff27a'},
    ice:{body:'#3b7aa3',belly:'#6baed6',horn:'#d4f2ff',eye:'#ffffff'},
    lightning:{body:'#6347a1',belly:'#8b6ec9',horn:'#fff27a',eye:'#ffffff'}
};
function drawMonster(en){
    const pal=MONSTER_PALETTES[en.power||'normal'];
    const t=en.frozen>0?0:Date.now()/110+en.x*0.08;
    const bob=en.frozen>0?0:Math.abs(Math.sin(t))*3;
    const stride=en.frozen>0?0:Math.sin(t)*5;
    const cx=en.x;
    const cy=en.y-bob;
    ctx.save();
    ctx.fillStyle='rgba(10,8,20,0.38)';
    ctx.beginPath();
    ctx.ellipse(cx,GROUND+2,18,5,0,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle='#1d1528';
    ctx.lineWidth=2;
    ctx.fillStyle=pal.body;
    ctx.beginPath();
    ctx.ellipse(cx-6-stride,cy+15,6,4,0,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx+6+stride,cy+15,6,4,0,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx,cy+1,17,16,0,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle=pal.belly;
    ctx.beginPath();
    ctx.ellipse(cx-3,cy+5,10,9,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle=pal.body;
    ctx.beginPath();
    ctx.moveTo(cx+12,cy-7);
    ctx.lineTo(cx+23,cy-14);
    ctx.lineTo(cx+14,cy-1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle=pal.horn;
    for(const hx of [-7,5]){
        ctx.beginPath();
        ctx.moveTo(cx+hx-4,cy-12);
        ctx.quadraticCurveTo(cx+hx-7,cy-23,cx+hx+1,cy-25);
        ctx.quadraticCurveTo(cx+hx+3,cy-17,cx+hx+3,cy-12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    for(const ex of [cx-8,cx+1]){
        ctx.fillStyle=pal.eye;
        ctx.beginPath();
        ctx.arc(ex,cy-4,3.4,0,Math.PI*2);
        ctx.fill();
        ctx.fillStyle='#1d1528';
        ctx.beginPath();
        ctx.arc(ex-1,cy-4,1.4,0,Math.PI*2);
        ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(cx-13,cy-9);
    ctx.lineTo(cx-4,cy-6);
    ctx.moveTo(cx+5,cy-9);
    ctx.lineTo(cx-2,cy-6);
    ctx.stroke();
    ctx.fillStyle='#fff6dc';
    ctx.beginPath();
    ctx.moveTo(cx-10,cy+4);
    ctx.lineTo(cx-7,cy+1);
    ctx.lineTo(cx-4,cy+4);
    ctx.lineTo(cx-1,cy+1);
    ctx.lineTo(cx+2,cy+4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle='#6b4a2a';
    ctx.beginPath();
    ctx.ellipse(cx-18,cy+3+stride*0.3,4,9,-0.4,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle=pal.body;
    ctx.beginPath();
    ctx.arc(cx-14,cy+6+stride*0.3,4.5,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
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
        drawMonster(en);
        if(en.frozen>0){
            ctx.save();
            ctx.fillStyle='rgba(127,214,255,0.42)';
            ctx.strokeStyle='#c7f0ff';
            ctx.lineWidth=2;
            ctx.beginPath();
            ctx.moveTo(en.x-22,en.y+18);
            ctx.lineTo(en.x-24,en.y-18);
            ctx.lineTo(en.x-10,en.y-28);
            ctx.lineTo(en.x+16,en.y-25);
            ctx.lineTo(en.x+24,en.y-10);
            ctx.lineTo(en.x+22,en.y+18);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle='rgba(255,255,255,0.65)';
            ctx.beginPath();
            ctx.moveTo(en.x-14,en.y-18);
            ctx.lineTo(en.x-4,en.y-4);
            ctx.moveTo(en.x+6,en.y-14);
            ctx.lineTo(en.x+14,en.y+2);
            ctx.stroke();
            ctx.restore();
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
        const a=Math.atan2((fb.enemy.y-30)-fb.y,fb.enemy.x-fb.x);
        const flicker=Math.sin(Date.now()/30+fb.x)*3;
        const glow=ctx.createRadialGradient(fb.x,fb.y,2,fb.x,fb.y,22);
        glow.addColorStop(0,'rgba(255,230,150,0.9)');
        glow.addColorStop(0.45,'rgba(255,122,47,0.6)');
        glow.addColorStop(1,'rgba(255,70,20,0)');
        ctx.fillStyle=glow;
        ctx.beginPath();
        ctx.arc(fb.x,fb.y,22,0,Math.PI*2);
        ctx.fill();
        ctx.save();
        ctx.translate(fb.x,fb.y);
        ctx.rotate(a);
        ctx.fillStyle='#ff5e24';
        ctx.beginPath();
        ctx.moveTo(8,0);
        ctx.quadraticCurveTo(-4,-11,-24-flicker,0);
        ctx.quadraticCurveTo(-4,11,8,0);
        ctx.fill();
        ctx.fillStyle='#ffae38';
        ctx.beginPath();
        ctx.moveTo(7,0);
        ctx.quadraticCurveTo(-2,-6,-15-flicker*0.5,0);
        ctx.quadraticCurveTo(-2,6,7,0);
        ctx.fill();
        ctx.fillStyle='#fff6cc';
        ctx.beginPath();
        ctx.arc(1,0,5,0,Math.PI*2);
        ctx.fill();
        ctx.restore();
    }
    for(const p of particles){
        const ratio=Math.max(p.life/0.6,0);
        ctx.globalAlpha=ratio;
        ctx.fillStyle=p.color;
        ctx.beginPath();
        ctx.arc(p.x,p.y,1.5+ratio*2.5,0,Math.PI*2);
        ctx.fill();
    }
    for(const b of bolts){
        ctx.save();
        ctx.lineCap='round';
        ctx.lineJoin='round';
        ctx.globalAlpha=Math.max(b.life/0.3,0);
        ctx.beginPath();
        b.pts.forEach((p,i)=>{if(i) ctx.lineTo(p.x,p.y); else ctx.moveTo(p.x,p.y);});
        ctx.strokeStyle='rgba(255,242,122,0.4)';
        ctx.lineWidth=11;
        ctx.stroke();
        ctx.strokeStyle='#fff27a';
        ctx.lineWidth=4.5;
        ctx.stroke();
        ctx.strokeStyle='#ffffff';
        ctx.lineWidth=1.8;
        ctx.stroke();
        ctx.restore();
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
