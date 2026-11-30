// Canvas rendering for monsters (goblin, skeleton, bat, slime), effects, and frame composition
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
    ctx.ellipse(cx,GROUND+2,en.type==='slime'?20:18,5,0,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle='#1d1528';
    ctx.lineWidth=2;
    if(en.type==='bat'){
        const flap=en.frozen>0?0:Math.sin(Date.now()/70+en.phase)*13;
        ctx.fillStyle=en.power?pal.body:'#3a2d4d';
        ctx.beginPath();
        ctx.moveTo(cx,cy-4);
        ctx.lineTo(cx-24,cy-12+flap);
        ctx.lineTo(cx-15,cy+8);
        ctx.lineTo(cx,cy+4);
        ctx.lineTo(cx+15,cy+8);
        ctx.lineTo(cx+24,cy-12+flap);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx,cy-2,9,0,Math.PI*2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx-6,cy-8);
        ctx.lineTo(cx-9,cy-17);
        ctx.lineTo(cx-2,cy-10);
        ctx.moveTo(cx+6,cy-8);
        ctx.lineTo(cx+9,cy-17);
        ctx.lineTo(cx+2,cy-10);
        ctx.fill();
        ctx.stroke();
        for(const ex of [cx-4,cx+3]){
            ctx.fillStyle=pal.eye;
            ctx.beginPath();
            ctx.arc(ex,cy-3,2.5,0,Math.PI*2);
            ctx.fill();
        }
        ctx.restore();
        return;
    }
    if(en.type==='slime'){
        const squash=en.frozen>0?0:Math.sin(Date.now()/140+en.phase)*2.5;
        ctx.fillStyle=en.power?pal.belly:'#6bc48d';
        ctx.beginPath();
        ctx.moveTo(cx-19-squash,cy+17);
        ctx.quadraticCurveTo(cx-20,cy-14+squash,cx,cy-15+squash);
        ctx.quadraticCurveTo(cx+20,cy-14+squash,cx+19+squash,cy+17);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle=pal.body;
        ctx.beginPath();
        ctx.arc(cx-2,cy+4,6.5,0,Math.PI*2);
        ctx.fill();
        ctx.stroke();
        for(const ex of [cx-9,cx-1]){
            ctx.fillStyle='#1d1528';
            ctx.beginPath();
            ctx.arc(ex,cy-2,2.5,0,Math.PI*2);
            ctx.fill();
        }
        ctx.fillStyle='rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.ellipse(cx+6,cy-6,4,2.5,-0.5,0,Math.PI*2);
        ctx.fill();
        ctx.restore();
        return;
    }
    if(en.type==='skeleton'){
        ctx.fillStyle='#ede6d6';
        ctx.beginPath();
        ctx.moveTo(cx-5,cy+6);
        ctx.lineTo(cx-7-stride,cy+18);
        ctx.moveTo(cx+5,cy+6);
        ctx.lineTo(cx+7+stride,cy+18);
        ctx.stroke();
        ctx.fillRect(cx-7,cy-7,14,15);
        ctx.strokeRect(cx-7,cy-7,14,15);
        ctx.beginPath();
        ctx.moveTo(cx-7,cy-2);
        ctx.lineTo(cx+7,cy-2);
        ctx.moveTo(cx-7,cy+3);
        ctx.lineTo(cx+7,cy+3);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx,cy-15,9,0,Math.PI*2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle='#1d1528';
        for(const ex of [cx-5,cx+1]){
            ctx.beginPath();
            ctx.arc(ex,cy-16,2.3,0,Math.PI*2);
            ctx.fill();
        }
        ctx.strokeStyle=en.power?pal.eye:(en.warded?'#ffcf5c':'#b8b5c4');
        ctx.lineWidth=3;
        ctx.beginPath();
        ctx.moveTo(cx-10,cy+1);
        ctx.lineTo(cx-23,cy-10+stride*0.3);
        ctx.stroke();
        ctx.restore();
        return;
    }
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
function drawIdleReticle(x,y){
    ctx.save();
    ctx.strokeStyle='rgba(255,207,92,0.5)';
    ctx.lineWidth=1.5;
    ctx.setLineDash([5,4]);
    ctx.beginPath();
    ctx.arc(x,y-8,28+Math.sin(Date.now()/180)*3,0,Math.PI*2);
    ctx.stroke();
    ctx.restore();
}
function drawEnemies(){
    if(state==='playing' && !target && enemies.length>0){
        const closest=enemies.filter(en=>!en.doomed).sort((a,b)=>a.x-b.x)[0];
        if(closest) drawIdleReticle(closest.x,closest.y);
    }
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
        if(en.warded){
            ctx.save();
            ctx.strokeStyle='#ffcf5c';
            ctx.lineWidth=2;
            ctx.setLineDash([4,4]);
            ctx.beginPath();
            ctx.arc(en.x,en.y-4,26,0,Math.PI*2);
            ctx.stroke();
            ctx.restore();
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
        drawPlaque(en.x,en.y-38,en.word,en.typed,{
            border:en.power?POWERS[en.power].color:(en.warded?'#b45309':'#6b5a3a'),
            icon:en.power?POWERS[en.power].icon:null,
            active:en===target,
            shake:en.shake,
            warded:en.warded
        });
    }
}
function drawEffects(){
    drawRings();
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
        const ty=fb.isBoss?fb.enemy.y:fb.enemy.y-20;
        const tx=fb.isBoss?fb.enemy.x-30:fb.enemy.x;
        const a=Math.atan2(ty-fb.y,tx-fb.x);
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
        ctx.strokeStyle=b.color||'#fff27a';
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
    ctx.save();
    if(shake>0.2){
        ctx.translate((Math.random()-0.5)*shake,(Math.random()-0.5)*shake);
    }
    drawBackground();
    drawTower();
    drawEnemies();
    drawBoss();
    drawFruits();
    drawEffects();
    drawPopups();
    drawHUD();
    drawBossScroll();
    const minCost=boss?BOSS_MANA_COST:MANA_COST;
    if(state==='playing' && mana<minCost){
        drawAlertBanner('LOW MANA \u2014 TYPE DRAGON FRUIT','#d6246e',TOWER_X+150,36);
    }else if(state==='playing' && megaReady){
        drawAlertBanner('MEGA BLAST READY','#b45309',TOWER_X+96,36);
    }
    drawBanner();
    ctx.restore();
}
