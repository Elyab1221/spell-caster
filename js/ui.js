let banner=null;
const hudELs={
    score:document.getElementById('hudScore'),
    wave:document.getElementById('hudWave'),
    hp:document.getElementById('hudHP'),
    best:document.getElementById('hudBest'),
    comboBox:document.getElementById('hudComboBox'),
    combo:document.getElementById('hudCombo'),
    pips:Array.from(document.querySelectorAll('#hudPips .pip')),
    manaWrap:document.getElementById('hudManaWrap'),
    manaFill:document.getElementById('hudManaFill'),
    manaNum:document.getElementById('hudMana')
};
function setText(el,v){
    if(el && el.textContent!==String(v)) el.textContent=v;
}
function syncHud(){
    setText(hudELs.score,score);
    setText(hudELs.wave,wave);
    setText(hudELs.hp,'\u2665'.repeat(Math.max(towerHP,0)));
    setText(hudELs.best,Math.max(best,score));
    setText(hudELs.combo,combo);
    if(hudELs.comboBox) hudELs.comboBox.classList.toggle('mega-ready',megaReady);
    hudELs.pips.forEach((pip,i)=>{
        pip.classList.toggle('on',megaReady || i<megaCharge);
    });
    const mPct=Math.max(0,Math.min(100,(mana/MAX_MANA)*100));
    if(hudELs.manaFill) hudELs.manaFill.style.width=mPct+'%';
    setText(hudELs.manaNum,Math.round(mana));
}
function pulseManaWarning(){
    snd.dryClick();
    if(!hudELs.manaWrap) return;
    hudELs.manaWrap.classList.remove('shake');
    void hudELs.manaWrap.offsetWidth;
    hudELs.manaWrap.classList.add('shake');
}
function showBanner(text,sub){
    banner={text:text,sub:sub||'',t:2.2};
}
function addPopup(x,y,text,color){
    popups.push({x,y,text,color:color||'#ffcf5c',t:1.0,max:1.0});
}
function addRing(x,y,maxR,color){
    rings.push({x,y,r:10,maxR:maxR||80,color:color||'#ffcf5c',t:0.35,max:0.35});
}
function updateUI(dt){
    if(banner){
        banner.t-=dt;
        if(banner.t<=0) banner=null;
    }
    if(shake>0) shake=Math.max(0,shake-dt*26);
    if(staffPulse>0) staffPulse=Math.max(0,staffPulse-dt);
    for(const en of enemies) if(en.shake>0) en.shake-=dt;
    for(const f of fruits) if(f.shake>0) f.shake-=dt;
    for(const p of popups){
        p.y-=34*dt;
        p.t-=dt;
    }
    popups=popups.filter(p=>p.t>0);
    for(const r of rings){
        r.t-=dt;
        r.r+=(r.maxR-r.r)*8*dt;
    }
    rings=rings.filter(r=>r.t>0);
}
function drawBanner(){
    if(!banner) return;
    const a=Math.min(1,banner.t/0.5,(2.2-banner.t)/0.3);
    const w=360;
    const h=banner.sub?90:64;
    const x=W/2-w/2;
    const y=110;
    ctx.save();
    ctx.globalAlpha=Math.max(a,0);
    ctx.fillStyle='#ebe3d2';
    ctx.fillRect(x,y,w,h);
    ctx.strokeStyle='#3b2a1a';
    ctx.lineWidth=4;
    ctx.strokeRect(x,y,w,h);
    ctx.fillStyle='#3b2a1a';
    ctx.textAlign='center';
    ctx.font='34px "MedievalSharp",serif';
    ctx.fillText(banner.text,W/2,y+(banner.sub?40:42));
    if(banner.sub){
        ctx.font='18px "MedievalSharp",serif';
        ctx.fillText(banner.sub,W/2,y+70);
    }
    ctx.restore();
}
function drawPlaque(x,y,word,typed,o){
    ctx.font='22px "MedievalSharp",serif';
    const iconW=o.icon?26:0;
    const full=ctx.measureText(word).width;
    const w=full+iconW+16;
    const left=x-w/2+(o.shake>0?Math.sin(Date.now()/20)*5:0);
    const top=y-28;
    if(o.warded){
        ctx.save();
        ctx.font='bold 9px "MedievalSharp",serif';
        const rw=56;
        ctx.fillStyle=o.border;
        ctx.fillRect(left+(w-rw)*0.5,top-12,rw,12);
        ctx.strokeStyle='#1c1917';
        ctx.lineWidth=1;
        ctx.strokeRect(left+(w-rw)*0.5,top-12,rw,12);
        ctx.fillStyle='#faf6ed';
        ctx.textAlign='center';
        ctx.fillText('WARDED',left+w*0.5,top-3);
        ctx.restore();
    }
    ctx.fillStyle=o.active?'#fff6dc':'#ebe3d2';
    ctx.fillRect(left,top,w,28);
    ctx.strokeStyle='#3b2a1a';
    ctx.lineWidth=2;
    ctx.strokeRect(left,top,w,28);
    ctx.strokeStyle=o.shake>0?'#d33':o.border;
    ctx.lineWidth=3;
    ctx.strokeRect(left+3,top+3,w-6,22);
    ctx.textAlign='left';
    let tx=left+8;
    if(o.icon){
        ctx.font='18px serif';
        ctx.fillText(o.icon,tx,y-7);
        tx+=iconW;
        ctx.font='22px "MedievalSharp",serif';
    }
    const typedW=ctx.measureText(word.slice(0,typed)).width;
    ctx.fillStyle='#b5670a';
    ctx.fillText(word.slice(0,typed),tx,y-7);
    ctx.fillStyle=o.shake>0?'#c62828':'#3b2a1a';
    ctx.fillText(word.slice(typed),tx+typedW,y-7);
}
function drawPopups(){
    ctx.save();
    ctx.textAlign='center';
    ctx.font='bold 18px "MedievalSharp",serif';
    for(const p of popups){
        ctx.globalAlpha=Math.max(p.t/p.max,0);
        ctx.strokeStyle='#120f2b';
        ctx.lineWidth=4;
        ctx.strokeText(p.text,p.x,p.y);
        ctx.fillStyle=p.color;
        ctx.fillText(p.text,p.x,p.y);
    }
    ctx.restore();
}
function drawRings(){
    for(const r of rings){
        ctx.save();
        ctx.globalAlpha=Math.max(r.t/r.max,0)*0.85;
        ctx.strokeStyle=r.color;
        ctx.lineWidth=3;
        ctx.beginPath();
        ctx.arc(r.x,r.y,r.r,0,Math.PI*2);
        ctx.stroke();
        ctx.restore();
    }
}
function drawAlertBanner(text,color,cx,y){
    ctx.save();
    ctx.font='bold 13px monospace';
    const w=ctx.measureText(text).width+22;
    const x=Math.max(12,Math.min(W-w-12,cx-w*0.5));
    ctx.fillStyle='#120f2b';
    ctx.fillRect(x+2,y+2,w,24);
    ctx.fillStyle=color;
    ctx.strokeStyle='#1c1917';
    ctx.lineWidth=1.5;
    ctx.fillRect(x,y,w,24);
    ctx.strokeRect(x,y,w,24);
    ctx.fillStyle='#faf6ed';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.fillText(text,x+w*0.5,y+12.5);
    ctx.restore();
}