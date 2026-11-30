// Main game loop, overlays, sound/keyboard controls, and startup
function loop(time){
    const dt=Math.min((time-lastTime)/1000,0.05);
    lastTime=time;
    if(state==='playing') update(dt);
    draw();
    requestAnimationFrame(loop);
}
function togglePause(){
    if(state==='playing'){
        state='paused';
        document.getElementById('pause').classList.remove('hidden');
    }else if(state==='paused'){
        state='playing';
        document.getElementById('pause').classList.add('hidden');
    }
}
function startGame(startWave){
    snd.boot();
    resetGame(startWave);
    state='playing';
    if(wave%5!==0) showBanner('Wave '+wave,'Defend the tower');
    document.getElementById('pauseBtn').classList.remove('hidden');
    document.getElementById('start').classList.add('hidden');
    document.getElementById('over').classList.add('hidden');
    document.getElementById('pause').classList.add('hidden');
}
function endGame(){
    state='over';
    document.getElementById('pauseBtn').classList.add('hidden');
    snd.gameOver();
    let isRecord=false;
    if(score>best){
        best=score;
        isRecord=true;
        try{localStorage.setItem('spellcaster-best',String(best));}catch(e){}
    }
    const totalKeys=okKeys+badKeys;
    const acc=totalKeys>0?Math.round((okKeys/totalKeys)*100):100;
    document.getElementById('overScore').textContent=score;
    document.getElementById('overWave').textContent=wave;
    document.getElementById('overBest').textContent=best;
    document.getElementById('overWords').textContent=wordsCast;
    document.getElementById('overAcc').textContent=acc+'%';
    document.getElementById('overRecord').classList.toggle('hidden',!isRecord || score===0);
    document.getElementById('over').classList.remove('hidden');
}
document.getElementById('startBtn').addEventListener('click',(e)=>{e.currentTarget.blur();startGame(1);});
document.getElementById('bossPreviewBtn').addEventListener('click',(e)=>{e.currentTarget.blur();startGame(5);});
document.getElementById('againBtn').addEventListener('click',(e)=>{e.currentTarget.blur();startGame(1);});
document.getElementById('againBossBtn').addEventListener('click',(e)=>{e.currentTarget.blur();startGame(5);});
document.getElementById('resumeBtn').addEventListener('click',togglePause);
document.getElementById('pauseBtn').addEventListener('click',(e)=>{togglePause();e.currentTarget.blur();});
document.getElementById('muteBtn').addEventListener('click',(e)=>{
    e.currentTarget.blur();
    snd.muted=!snd.muted;
    e.currentTarget.textContent=snd.muted?'SFX: Off':'SFX: On';
});
const mobileKb=document.getElementById('mobileKb');
const kbBtn=document.getElementById('kbBtn');
function buildMobileKeyboard(){
    const rows=[
        'qwertyuiop'.split(''),
        'asdfghjkl'.split(''),
        [...'zxcvbnm'.split(''),'backspace']
    ];
    for(const row of rows){
        const div=document.createElement('div');
        div.className='kb-row';
        for(const k of row){
            const btn=document.createElement('button');
            btn.type='button';
            btn.className='kb-key'+(k==='backspace'?' kb-back':'');
            btn.textContent=k==='backspace'?'\u232B':k;
            btn.addEventListener('pointerdown',(e)=>{
                e.preventDefault();
                snd.boot();
                btn.classList.add('pressed');
                setTimeout(()=>btn.classList.remove('pressed'),90);
                if(state!=='playing') return;
                if(k==='backspace'){
                    target=null;
                    resetTyping();
                    snd.dryClick();
                }else{
                    handleChar(k);
                }
            });
            div.appendChild(btn);
        }
        mobileKb.appendChild(div);
    }
}
function syncKbButton(){
    const shown=!mobileKb.classList.contains('hidden');
    kbBtn.textContent=shown?'Keys: On':'Keys';
}
buildMobileKeyboard();
const isTouchDevice=(window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || window.innerWidth<=860;
if(isTouchDevice) mobileKb.classList.remove('hidden');
syncKbButton();
kbBtn.addEventListener('click',(e)=>{
    e.currentTarget.blur();
    mobileKb.classList.toggle('hidden');
    syncKbButton();
});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden && state==='playing') togglePause();
});
resetGame();
lastTime=performance.now();
requestAnimationFrame(loop);
