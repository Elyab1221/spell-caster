// Procedural Web Audio API sound effects (no external audio assets required)
const snd={
    ctx:null,
    muted:false,
    boot(){
        try{
            if(!this.ctx){
                const AC=window.AudioContext||window.webkitAudioContext;
                if(AC) this.ctx=new AC();
            }
            if(this.ctx && this.ctx.state==='suspended') this.ctx.resume();
        }catch(e){}
    },
    tone(f1,f2,dur,type,vol,delay){
        if(this.muted) return;
        this.boot();
        if(!this.ctx) return;
        try{
            const now=this.ctx.currentTime+(delay||0);
            const osc=this.ctx.createOscillator();
            const gain=this.ctx.createGain();
            osc.type=type||'triangle';
            osc.frequency.setValueAtTime(f1,now);
            osc.frequency.exponentialRampToValueAtTime(Math.max(24,f2),now+dur);
            gain.gain.setValueAtTime(vol||0.06,now);
            gain.gain.exponentialRampToValueAtTime(0.0008,now+dur);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now+dur);
        }catch(e){}
    },
    noise(dur,freq,q,vol,delay){
        if(this.muted) return;
        this.boot();
        if(!this.ctx) return;
        try{
            const len=Math.max(1,Math.floor(this.ctx.sampleRate*dur));
            const buf=this.ctx.createBuffer(1,len,this.ctx.sampleRate);
            const data=buf.getChannelData(0);
            for(let i=0;i<len;i++) data[i]=Math.random()*2-1;
            const src=this.ctx.createBufferSource();
            src.buffer=buf;
            const flt=this.ctx.createBiquadFilter();
            flt.type='bandpass';
            flt.frequency.value=freq;
            flt.Q.value=q;
            const gain=this.ctx.createGain();
            const now=this.ctx.currentTime+(delay||0);
            gain.gain.setValueAtTime(vol,now);
            gain.gain.exponentialRampToValueAtTime(0.0008,now+dur);
            src.connect(flt);
            flt.connect(gain);
            gain.connect(this.ctx.destination);
            src.start(now);
        }catch(e){}
    },
    keyTap(c){
        const pitch=520+Math.min(c||0,15)*18;
        this.tone(pitch,pitch*0.72,0.045,'triangle',0.055);
        this.noise(0.025,2200,2.2,0.02);
    },
    typo(){
        this.tone(150,72,0.12,'square',0.065);
    },
    dryClick(){
        this.tone(240,170,0.05,'sine',0.06);
        this.noise(0.03,950,3.0,0.04);
    },
    cast(power){
        if(power==='fire'){
            this.tone(280,110,0.18,'sawtooth',0.065);
            this.noise(0.18,620,1.0,0.08);
        }else if(power==='ice'){
            this.tone(1040,1560,0.14,'sine',0.065);
            this.tone(1420,920,0.16,'triangle',0.05,0.03);
        }else if(power==='lightning'){
            this.tone(920,260,0.11,'sawtooth',0.07);
            this.noise(0.11,2600,0.9,0.08);
        }else{
            this.tone(360,580,0.14,'triangle',0.065);
            this.noise(0.1,1100,1.4,0.04);
        }
    },
    hit(power){
        if(power==='lightning') this.tone(860,210,0.15,'sawtooth',0.07);
        else if(power==='ice') this.tone(740,420,0.18,'sine',0.07);
        else if(power==='fire') this.noise(0.22,420,0.8,0.1);
        else this.tone(190,70,0.14,'triangle',0.06);
    },
    fruitHarvest(){
        this.noise(0.08,1900,1.6,0.05);
        this.tone(660,880,0.13,'sine',0.075,0);
        this.tone(880,1320,0.18,'triangle',0.07,0.06);
    },
    megaBlast(){
        this.tone(170,42,0.42,'sawtooth',0.12);
        this.tone(520,780,0.25,'triangle',0.08,0.04);
        this.noise(0.35,500,0.7,0.12);
    },
    dragonBreath(){
        this.tone(115,58,0.6,'sawtooth',0.1);
        this.noise(0.65,360,0.85,0.13);
    },
    towerHit(){
        this.tone(130,48,0.24,'sawtooth',0.1);
        this.noise(0.18,320,1.0,0.09);
    },
    waveClear(){
        [440,554,659,880].forEach((hz,idx)=>{
            this.tone(hz,hz*1.01,0.2,'triangle',0.065,idx*0.075);
        });
    },
    gameOver(){
        this.tone(260,185,0.22,'triangle',0.08,0);
        this.tone(185,110,0.36,'triangle',0.08,0.18);
    }
};
