function loop(time){
    const dt=Math.min((time-lastTime)/1000,0.05);
    lastTime=time;
    if(state==='playing') update(dt);
    draw();
    requestAnimationFrame(loop);
}
function togglePause(){
    if(state==='playing'){
        state = 'paused';
        document.getElementById('pause').classList.remove('hidden');
    }else if(state==='paused'){
        state='playing';
        document.getElementById('pause').classList.add('hidden');
    }
}
function startGame(){
    resetGame();
    state='playing';
    showBanner('Wave 1','defend the tower');
    document.getElementById('pauseBtn').classList.remove('hidden')
    document.getElementById('start').classList.add('hidden');
    document.getElementById('over').classList.add('hidden');
}
function endGame(){
    state='over';
    document.getElementById('pauseBtn').classList.add('hidden');
    if(score>best){
        best=score;
        try{localStorage.setItem('spellcaster-best',String(best));}catch(e){}
    }
    document.getElementById('result').textContent='Score '+score+' .Wave '+wave+' .Best '+best;
    document.getElementById('over').classList.remove('hidden');
}
document.getElementById('startBtn').addEventListener('click',startGame);
document.getElementById('againBtn').addEventListener('click',startGame);
document.getElementById('resumeBtn').addEventListener('click',togglePause);
document.getElementById('pauseBtn').addEventListener('click',(e)=>{togglePause();e.currentTarget.blur();});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden && state==='playing') togglePause();
})
resetGame();
lastTime=performance.now();
requestAnimationFrame(loop);
