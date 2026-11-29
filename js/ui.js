let banner=null;
const hudELs={
    score:document.getElementById('hudScore'),
    wave:document.getElementById('hudWave'),
    hp:document.getElementById('hudHP'),
    best:document.getElementById('hudBest')
};
function setText(el,v){
    if(el.textContent!==String(v)) el.textContent=v;
}
function syncHud(){
    setText(hudELs.score,score);
    setText(hudELs.wave,wave);
    setText(hudELs.hp,'♥'.repeat(Math.max(towerHP,0)));
    setText(hudELs.best,best);
}
function showBanner(text,sub){
    banner={text:text,sub:sub||'',t:2.2};
}
function updateUI(dt){
    if(banner){
        banner.t-=dt;
        if(banner.t<=0) banner=null;
    }
    for(const en of enemies) if(en.shake>0) en.shake-=dt;
    for(const f of fruits) if(f.shake>0) f.shake-=dt;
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