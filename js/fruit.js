const FRUIT_WORDS=['pitaya','pitahaya','dragon','scales','nectar','ember','wyvern','hoard'];
function pickFruitWord(){
    const used=enemies.map(e=>e.word[0]).concat(fruits.map(f=>f.word[0]));
    const free=FRUIT_WORDS.filter(W=>!used.includes(W[0]));
    if(!free.length) return null;
    return free[Math.floor(Math.random()*free.length)];
}
function spawnFruit(){
    const word=pickFruitWord();
    if(!word) return;
    fruits.push({
        x:TOWER_X+160+Math.random()*(W-TOWER_X-260),
        y:-30,
        word:word,
        typed:0,
        speed:50+wave*4,
        fruit:true
    });
}
function collectFruit(f){
    fruits=fruits.filter(x=>x!==f);
    if(towerHP<5) towerHP++;
    else score+=50;
    burst(f.x,f.y,'#ff4d9d');
    burst(f.x,f.y,'#7bd88f');
}
function updateFruits(dt){
    fruitTimer-=dt;
    if(fruitTimer<=0 && fruits.length===0){
        spawnFruit();
        fruitTimer=14+Math.random()*8;
    }
    for(const f of fruits){
        f.y+=f.speed*dt;
        if(f.y>GROUND-10){
            f.gone=true;
            if(target===f) target=null;
        }
    }
    fruits=fruits.filter(f=>!f.gone);
}
function drawFruits(){
    for(const f of fruits){
        if(f===target){
            const glow=ctx.createRadialGradient(f.x,f.y,6,f.x,f.y,52);
            glow.addColorStop(0,'rgba(255,207,92,0.75)');
            glow.addColorStop(1,'rgba(255,207,92,0)');
            ctx.fillStyle=glow;
            ctx.beginPath();
            ctx.arc(f.x,f.y,52,0,Math.PI*2);
            ctx.fill();
        }
        ctx.fillStyle='#d6246e';
        ctx.beginPath();
        ctx.ellipse(f.x,f.y,18,24,0,0,Math.PI*2);
        ctx.fill();
        ctx.fillStyle='#4ea65a';
        for(const side of [-1,1]){
            for(let i=-1;i<=1;i++){
                ctx.beginPath();
                ctx.moveTo(f.x+side*16,f.y+i*12);
                ctx.lineTo(f.x+side*28,f.y+i*12-6);
                ctx.lineTo(f.x+side*20,f.y+i*12+6);
                ctx.fill();
            }
        }
        ctx.font='22px "MedievalSharp",serif';
        const full=ctx.measureText(f.word).width;
        const left=f.x-full/2+(f.shake>0?Math.sin(Date.now()/20)*5:0);
        const typedPart=f.word.slice(0,f.typed);
        const typedW=ctx.measureText(typedPart).width;
        ctx.fillStyle='rgba(18,15,43,0.85)';
        ctx.fillRect(left-6,f.y-60,full+12,28);
        ctx.textAlign='left';
        ctx.fillStyle='#ffcf5c';
        ctx.fillText(typedPart,left,f.y-38);
        ctx.fillStyle=f.shake>0?'#ff6b6b':f===target?'#ffffff':'#ff9fc9';
        ctx.fillText(f.word.slice(f.typed),left+typedW,f.y-38);
    }
}