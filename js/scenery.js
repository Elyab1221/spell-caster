function drawBackground(){
    const g=ctx.createLinearGradient(0,0,0,GROUND);
    g.addColorStop(0,'#120f2b');
    g.addColorStop(1,'#3a2a66');
    ctx.fillStyle=g;
    ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#f5f0f0';
    const now=Date.now();
    for(const s of stars){
        ctx.globalAlpha=0.55+Math.sin(now/350+s.x)*0.45;
        ctx.beginPath();
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fill();
    }
    ctx.globalAlpha=1;
    const moon=ctx.createRadialGradient(W-130,70,10,W-130,70,70);
    moon.addColorStop(0,'rgba(255,248,214,0.35)');
    moon.addColorStop(1,'rgba(255,248,214,0)');
    ctx.fillStyle=moon;
    ctx.beginPath();
    ctx.arc(W-130,70,70,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle='#fff6d6';
    ctx.beginPath();
    ctx.arc(W-130,70,26,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle='rgba(205,188,145,0.45)';
    for(const [mx,my,mr] of [[W-138,63,5],[W-121,76,4],[W-126,59,2.5]]){
        ctx.beginPath();
        ctx.arc(mx,my,mr,0,Math.PI*2);
        ctx.fill();
    }
    ctx.fillStyle='#231a45';
    ctx.beginPath();
    ctx.moveTo(0,GROUND);
    for(let x=0;x<=W;x+=30) ctx.lineTo(x,GROUND-45-Math.sin(x/90)*22-Math.sin(x/37)*8);
    ctx.lineTo(W,GROUND);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle='#1f3a2a';
    ctx.fillRect(0,GROUND,W,H-GROUND);
    ctx.fillStyle='#2f5a3c';
    ctx.fillRect(0,GROUND,W,6);
    for(let gx=24;gx<W;gx+=46){
        ctx.beginPath();
        ctx.moveTo(gx,GROUND+2);
        ctx.lineTo(gx-4,GROUND-6);
        ctx.lineTo(gx+1,GROUND+2);
        ctx.lineTo(gx+5,GROUND-8);
        ctx.lineTo(gx+7,GROUND+2);
        ctx.fill();
    }
}
function drawWizard(x,y){
    ctx.fillStyle='#4b3a9e';
    ctx.beginPath();
    ctx.moveTo(x-14,y);
    ctx.lineTo(x-8,y-30);
    ctx.lineTo(x+8,y-30);
    ctx.lineTo(x+14,y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle='#f2c9a0';
    ctx.beginPath();
    ctx.arc(x,y-36,7,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle='#eeeeee';
    ctx.beginPath();
    ctx.moveTo(x-6,y-34);
    ctx.lineTo(x,y-22);
    ctx.lineTo(x+6,y-34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle='#3a2f8a';
    ctx.beginPath();
    ctx.moveTo(x-13,y-41);
    ctx.lineTo(x+13,y-41);
    ctx.lineTo(x+3,y-66);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle='#ffcf5c';
    ctx.fillRect(x-13,y-43,26,3);
    ctx.strokeStyle='#6b4a2a';
    ctx.lineWidth=3;
    ctx.beginPath();
    ctx.moveTo(x+18,y);
    ctx.lineTo(x+18,y-48);
    ctx.stroke();
    const pulse=1+Math.sin(Date.now()/250)*0.2+staffPulse*1.2;
    const orbColor=megaReady?'#fff27a':(target && target.fruit)?'#ff4d9d':(staffPower && POWERS[staffPower])?POWERS[staffPower].color:'#ffe29a';
    const orb=ctx.createRadialGradient(x+18,y-52,2,x+18,y-52,16*pulse);
    orb.addColorStop(0,'rgba(255,245,200,0.95)');
    orb.addColorStop(0.55,orbColor);
    orb.addColorStop(1,'rgba(255,207,92,0)');
    ctx.fillStyle=orb;
    ctx.beginPath();
    ctx.arc(x+18,y-52,16*pulse,0,Math.PI*2);
    ctx.fill();
    if(megaReady){
        const rPulse=10+Math.sin(Date.now()/125)*3.5;
        ctx.strokeStyle='#fff27a';
        ctx.lineWidth=2;
        ctx.beginPath();
        ctx.arc(x+18,y-52,rPulse,0,Math.PI*2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x+18,y-52,rPulse+6,0,Math.PI*2);
        ctx.stroke();
    }
    ctx.fillStyle=orbColor;
    ctx.beginPath();
    ctx.arc(x+18,y-52,5+staffPulse*6,0,Math.PI*2);
    ctx.fill();
}
function drawTower(){
    const x=TOWER_X;
    const top=GROUND-130;
    ctx.fillStyle='#6d6a7c';
    ctx.fillRect(x-40,top,80,130);
    ctx.strokeStyle='rgba(30,28,45,0.45)';
    ctx.lineWidth=1;
    for(let r=0;r<130;r+=16){
        ctx.beginPath();
        ctx.moveTo(x-40,top+r);
        ctx.lineTo(x+40,top+r);
        ctx.stroke();
        const off=(r/16)%2?0:20;
        for(let c=-40+off;c<40;c+=40){
            ctx.beginPath();
            ctx.moveTo(x+c,top+r);
            ctx.lineTo(x+c,top+r+16);
            ctx.stroke();
        }
    }
    ctx.fillStyle='#4b4860';
    for(let i=0;i<4;i++) ctx.fillRect(x-40+i*22,top-16,14,16);
    ctx.fillRect(x-22,top-18,44,4);
    ctx.fillStyle='#ffcf5c';
    ctx.beginPath();
    ctx.arc(x,top+44,9,Math.PI,0);
    ctx.lineTo(x+9,top+62);
    ctx.lineTo(x-9,top+62);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle='#3b2a1a';
    ctx.beginPath();
    ctx.arc(x,GROUND-30,12,Math.PI,0);
    ctx.lineTo(x+12,GROUND);
    ctx.lineTo(x-12,GROUND);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle='#4b4860';
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(x+34,top-16);
    ctx.lineTo(x+34,top-50);
    ctx.stroke();
    ctx.fillStyle='#c94a4a';
    ctx.beginPath();
    ctx.moveTo(x+34,top-48);
    ctx.lineTo(x+52,top-42);
    ctx.lineTo(x+34,top-36);
    ctx.closePath();
    ctx.fill();
    drawWizard(x,top-16);
}