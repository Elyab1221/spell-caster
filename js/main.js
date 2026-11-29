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
const kbProxy=document.getElementById('kbProxy');
document.getElementById('kbBtn').addEventListener('click',()=>{kbProxy.focus();});
kbProxy.addEventListener('input',()=>{
    const val=kbProxy.value;
    kbProxy.value='';
    for(const ch of val.toLowerCase()){
        if(/^[a-z]$/.test(ch)) handleChar(ch);
    }
});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden && state==='playing') togglePause();
});
resetGame();
lastTime=performance.now();
requestAnimationFrame(loop);
