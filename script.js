/* ═══════════════════════════════════════════
   ROOTS & HERITAGE — main script
═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    const rand  = (a,b) => Math.random()*(b-a)+a;
    const pick  = arr  => arr[Math.floor(Math.random()*arr.length)];
    const fitC  = c    => { c.width=c.offsetWidth||c.parentElement?.offsetWidth||innerWidth; c.height=c.offsetHeight||c.parentElement?.offsetHeight||innerHeight; };
    
    /* Responsive Scale Factor for Canvas Elements */
    const getSF = () => window.innerWidth < 768 ? 0.55 : 1;

    /* ── Preloader ── */
    window.addEventListener('load', () => {
        const l=document.getElementById('loader');
        if(l){ l.style.opacity='0'; setTimeout(()=>l.style.display='none',500); }
    });

    /* ── Contact video ── */
    const vid = document.getElementById('bg-video');
    let vidStarted=false;
    const startVid=()=>{
        if(!vid||vidStarted)return;
        vidStarted=true; vid.muted=false; vid.currentTime=0;
        vid.play().catch(()=>{vid.muted=true;vid.play().catch(()=>{});});
        updateMuteIcon();
    };
    const muteBtn  = document.getElementById('mute-btn');
    const muteIcon = document.getElementById('mute-icon');
    const updateMuteIcon=()=>{ if(muteIcon&&vid) muteIcon.textContent=vid.muted?'🔇':'🔊'; };
    if(muteBtn&&vid) muteBtn.addEventListener('click',()=>{vid.muted=!vid.muted;updateMuteIcon();});

    /* ── Tab routing ── */
    const inited={};
    const ANIMFNS={
        about:   ()=>initIdentity(),
        culture: ()=>initCulture(),
        gallery: ()=>initGallery(),
        contact: ()=>initContact(),
        translate:()=>initChatbot(),
        timeline:()=>initTimeline(),
        map:     ()=>initMap(),
        story:   ()=>initStory(),
        music:   ()=>initMusic(),
    };
    const ensureAnim=tab=>{
        if(inited[tab])return;
        inited[tab]=true;
        if(ANIMFNS[tab]) ANIMFNS[tab]();
    };

    const tabLinks  = document.querySelectorAll('.tab-link');
    const tabPanes  = document.querySelectorAll('.tab-pane');
    const hamburger = document.querySelector('.hamburger');
    const navLinks  = document.querySelector('.nav-links');

    tabLinks.forEach(link=>{
        link.addEventListener('click',()=>{
            const t=link.getAttribute('data-tab');
            tabLinks.forEach(l=>l.classList.remove('active'));
            tabPanes.forEach(p=>p.classList.remove('active'));
            link.classList.add('active');
            document.getElementById(t)?.classList.add('active');
            navLinks.querySelectorAll('.tab-link').forEach(l=>l.classList.remove('active'));
            navLinks.querySelector(`.tab-link[data-tab="${t}"]`)?.classList.add('active');
            window.scrollTo({top:0,behavior:'smooth'});
            if(navLinks.classList.contains('active')) navLinks.classList.remove('active');
            if(ANIMFNS.hasOwnProperty(t)) ensureAnim(t);
            if(t==='contact') startVid();
        });
    });

    /* Sub-tabs */
    document.querySelectorAll('.sub-tab-link').forEach(l=>{
        l.addEventListener('click',()=>{
            const t=l.getAttribute('data-subtab');
            document.querySelectorAll('.sub-tab-link').forEach(x=>x.classList.remove('active'));
            document.querySelectorAll('.sub-tab-pane').forEach(x=>x.classList.remove('active'));
            l.classList.add('active');
            document.getElementById(t)?.classList.add('active');
        });
    });

    hamburger.addEventListener('click',()=>navLinks.classList.toggle('active'));

    /* ── Gallery filter ── */
    const gfBtns=document.querySelectorAll('.gf-btn');
    const gItems=document.querySelectorAll('.gallery-item');
    const gCount=document.getElementById('gallery-count');
    gfBtns.forEach(btn=>{
        btn.addEventListener('click',()=>{
            const f=btn.getAttribute('data-filter');
            gfBtns.forEach(b=>b.classList.remove('active'));
            btn.classList.add('active');
            let vis=0;
            gItems.forEach(item=>{
                const m=f==='all'||item.getAttribute('data-cat')===f;
                item.classList.toggle('hidden',!m);
                if(m)vis++;
            });
            if(gCount) gCount.textContent=`Showing ${vis} photograph${vis!==1?'s':''} in ${f==='all'?'all':'"'+btn.textContent+'"'}`;
            let d=0;
            gItems.forEach(item=>{
                if(!item.classList.contains('hidden')){
                    item.style.opacity='0'; item.style.transform='translateY(16px)';
                    item.style.transition=`opacity .45s ${d}ms ease,transform .45s ${d}ms ease`;
                    setTimeout((el=>()=>{el.style.opacity='1';el.style.transform='translateY(0)';})(item),30);
                    d+=60;
                }
            });
        });
    });
    const staggerGallery=()=>{
        gItems.forEach((item,i)=>{
            item.style.opacity='0'; item.style.transform='translateY(20px)';
            item.style.transition=`opacity .5s ${i*70}ms ease,transform .5s ${i*70}ms ease`;
            setTimeout(()=>{item.style.opacity='1';item.style.transform='translateY(0)';},100);
        });
    };

    /* ── Lightbox ── */
    const lb=document.getElementById('lightbox');
    const lbImg=document.getElementById('lightbox-img');
    const lbCap=document.getElementById('lightbox-caption');
    const lbClose=document.querySelector('.close-lightbox');
    const lbPrev=document.getElementById('lb-prev');
    const lbNext=document.getElementById('lb-next');
    let lbIdx=0, lbArr=[];
    const openLB=(arr,idx)=>{ lbArr=arr;lbIdx=idx;showLB(); lb.style.display='flex'; setTimeout(()=>lb.classList.add('show'),10); };
    const showLB=()=>{ const item=lbArr[lbIdx]; lbImg.src=item.querySelector('img').src; const c=item.querySelector('.gallery-caption p'); if(lbCap) lbCap.textContent=c?c.textContent:''; };
    const closeLB=()=>{ lb.classList.remove('show'); setTimeout(()=>lb.style.display='none',300); };
    gItems.forEach(item=>item.addEventListener('click',()=>{ const vis=Array.from(gItems).filter(i=>!i.classList.contains('hidden')); openLB(vis,vis.indexOf(item)||0); }));
    lbPrev?.addEventListener('click',e=>{e.stopPropagation();lbIdx=(lbIdx-1+lbArr.length)%lbArr.length;showLB();});
    lbNext?.addEventListener('click',e=>{e.stopPropagation();lbIdx=(lbIdx+1)%lbArr.length;showLB();});
    lbClose?.addEventListener('click',closeLB);
    lb?.addEventListener('click',e=>{if(e.target===lb)closeLB();});
    document.addEventListener('keydown',e=>{ if(!lb?.classList.contains('show'))return; if(e.key==='ArrowLeft'){lbIdx=(lbIdx-1+lbArr.length)%lbArr.length;showLB();} if(e.key==='ArrowRight'){lbIdx=(lbIdx+1)%lbArr.length;showLB();} if(e.key==='Escape')closeLB(); });

    /* ═══════════════════════════════════════
       HOME — REALISTIC RAIN (canvas)
    ═══════════════════════════════════════ */
    const createRain=()=>{
        const rc=document.getElementById('rain-container');
        if(!rc)return;
        const rc2=document.createElement('canvas');
        rc2.style.cssText='position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;';
        rc.appendChild(rc2);
        const ctx=rc2.getContext('2d');
        const resize=()=>{ rc2.width=rc.offsetWidth||innerWidth; rc2.height=rc.offsetHeight||innerHeight; };
        resize(); window.addEventListener('resize',resize);
        const sf = getSF();
        const drops=Array.from({length:220},()=>({ x:rand(0,rc2.width*1.4)-rc2.width*0.2, y:rand(-rc2.height,rc2.height), len:rand(10,32)*sf, speed:rand(6,15), op:rand(0.08,0.33), w:rand(0.2,0.7) }));
        let windPh=0;
        const drawR=()=>{
            ctx.clearRect(0,0,rc2.width,rc2.height);
            windPh+=0.003;
            const ang=0.22+Math.sin(windPh)*0.06;
            drops.forEach(d=>{
                const dx=Math.sin(ang)*d.len, dy=Math.cos(ang)*d.len;
                const gr=ctx.createLinearGradient(d.x,d.y,d.x-dx,d.y-dy);
                gr.addColorStop(0,`rgba(180,210,240,${d.op})`);
                gr.addColorStop(1,'rgba(140,180,210,0)');
                ctx.beginPath(); ctx.moveTo(d.x,d.y); ctx.lineTo(d.x-dx,d.y-dy);
                ctx.strokeStyle=gr; ctx.lineWidth=d.w; ctx.stroke();
                d.x+=Math.sin(ang)*d.speed; d.y+=Math.cos(ang)*d.speed;
                if(d.y>rc2.height+d.len||d.x>rc2.width+80){ d.x=rand(-rc2.width*0.1,rc2.width*1.1); d.y=-d.len-rand(0,60); }
            });
            requestAnimationFrame(drawR);
        };
        drawR();
    };
    setTimeout(createRain,800);

    /* ═══════════════════════════════════════
       HOME — REALISTIC LIGHTNING
    ═══════════════════════════════════════ */
    const createLightning=()=>{
        const canvas=document.getElementById('lightning-canvas');
        if(!canvas)return;
        const ctx=canvas.getContext('2d');
        const resize=()=>{ canvas.width=canvas.offsetWidth; canvas.height=canvas.offsetHeight; };
        window.addEventListener('resize',resize); resize();
        const midPts=(x1,y1,x2,y2,rough,depth)=>{
            if(!depth)return[[x1,y1],[x2,y2]];
            const mx=(x1+x2)/2+(Math.random()-.5)*rough, my=(y1+y2)/2+(Math.random()-.5)*rough*0.3;
            return [...midPts(x1,y1,mx,my,rough*.55,depth-1),...midPts(mx,my,x2,y2,rough*.55,depth-1).slice(1)];
        };
        const drawBolt=(sx,ex,ey,alpha)=>{
            const pts=midPts(sx,0,ex,ey,120,7);
            [[10,'rgba(160,200,255,0.15)'],[4,'rgba(200,225,255,0.35)'],[1.2,'rgba(240,248,255,0.95)']].forEach(([lw,col])=>{
                ctx.beginPath(); pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
                ctx.strokeStyle=col.replace(/[\d.]+\)$/,a=>alpha>=1?a:(parseFloat(a)*alpha)+')');
                ctx.lineWidth=lw; ctx.shadowBlur=lw===1.2?18:0; ctx.shadowColor='rgba(180,210,255,.9)'; ctx.stroke();
            });
            ctx.shadowBlur=0;
            for(let b=0;b<rand(2,5);b++){
                const si=Math.floor(rand(pts.length*.2,pts.length*.75));
                const [bx,by]=pts[si]; const bl=rand(40,140), ba=rand(-.8,.8)+Math.PI/2;
                const bpts=midPts(bx,by,bx+Math.cos(ba)*bl,by+Math.sin(ba)*bl,40,5);
                ctx.beginPath(); bpts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
                ctx.strokeStyle=`rgba(220,235,255,${alpha*.5})`; ctx.lineWidth=0.7; ctx.stroke();
            }
        };
        const flash=(v)=>{ const ov=document.querySelector('.hero-overlay'); if(!ov)return; ov.style.transition='background-color 0ms'; ov.style.backgroundColor=`rgba(200,220,255,${v})`; setTimeout(()=>{ ov.style.transition='background-color 180ms ease-out'; ov.style.backgroundColor=''; },60); };
        const strike=()=>{
            const sx=rand(canvas.width*.15,canvas.width*.85), ex=sx+rand(-120,120), ey=rand(canvas.height*.55,canvas.height*.88);
            flash(rand(.12,.28)); ctx.clearRect(0,0,canvas.width,canvas.height); drawBolt(sx,ex,ey,1);
            const r1=Math.random()<.55, r2=Math.random()<.25;
            setTimeout(()=>{ ctx.clearRect(0,0,canvas.width,canvas.height); if(r1){flash(rand(.06,.14));drawBolt(sx,ex+rand(-15,15),ey+rand(-10,10),rand(.6,.85));} },rand(60,120));
            setTimeout(()=>{ ctx.clearRect(0,0,canvas.width,canvas.height); if(r2){flash(rand(.03,.08));drawBolt(sx,ex+rand(-20,20),ey+rand(-15,15),rand(.3,.55));} },rand(180,300));
            setTimeout(()=>ctx.clearRect(0,0,canvas.width,canvas.height),r2?420:r1?260:140);
        };
        const plan=()=>setTimeout(()=>{strike();if(Math.random()<.3)setTimeout(strike,rand(400,800));plan();},rand(3500,11000));
        setTimeout(plan,rand(1500,4000));
    };
    setTimeout(createLightning,1200);

    /* ═══════════════════════════════════════
       SHARED butterfly/flower/sparkle helpers
    ═══════════════════════════════════════ */
    const makeBF=(ctx,canvas,palette,init)=>{
        const sf=getSF(), p=pick(palette),s=rand(12,34)*sf;
        let x=rand(0,canvas.width),y=init?rand(0,canvas.height):canvas.height+40;
        let vx=(Math.random()-.5)*1.2,vy=-rand(.3,1.0);
        let wA=rand(25,85)*sf,wF=rand(.008,.028),wP=rand(0,Math.PI*2);
        let flap=rand(0,Math.PI*2),fS=rand(.06,.19),bob=rand(0,Math.PI*2),bS=rand(.01,.04);
        let alpha=0,bX=x,t=0;
        return {
            update(){
                t++;flap+=fS;bob+=bS;
                x=bX+Math.sin(t*wF+wP)*wA; y+=vy+Math.sin(bob)*.35; bX+=vx*.35;
                const e=Math.min(y,canvas.height-y,x+80,canvas.width-x+80);
                alpha=Math.min(1,alpha+.015,e/60);
                if(y<-60||x<-110||x>canvas.width+110){bX=rand(0,canvas.width);x=bX;y=canvas.height+40;alpha=0;t=0;}
            },
            draw(){
                const fs=Math.abs(Math.cos(flap));
                ctx.save(); ctx.translate(x,y); ctx.globalAlpha=alpha*.9;
                [false,true].forEach(m=>{
                    ctx.save(); if(m)ctx.scale(-1,1); ctx.scale(fs,1);
                    ctx.beginPath(); ctx.moveTo(0,0); ctx.bezierCurveTo(s*1.1,-s*.5,s*1.6,s*.8,s*.2,s*.9); ctx.closePath();
                    ctx.fillStyle=p.w1; ctx.globalAlpha=alpha*.85; ctx.fill();
                    ctx.beginPath(); ctx.moveTo(0,s*.2); ctx.bezierCurveTo(s*.9,s*.6,s,s*1.7,s*.1,s*1.4); ctx.closePath();
                    ctx.fillStyle=p.w2; ctx.globalAlpha=alpha*.75; ctx.fill();
                    ctx.restore();
                });
                ctx.globalAlpha=alpha; ctx.fillStyle=p.body;
                ctx.beginPath(); ctx.ellipse(0,s*.5,s*.09,s*.65,0,0,Math.PI*2); ctx.fill();
                [1,-1].forEach(d=>{ ctx.strokeStyle=p.body;ctx.lineWidth=.8;ctx.globalAlpha=alpha*.8;ctx.beginPath();ctx.moveTo(0,-s*.1);ctx.quadraticCurveTo(d*s*.3,-s*.8,d*s*.5,-s*1.1);ctx.stroke();ctx.fillStyle=p.body;ctx.beginPath();ctx.arc(d*s*.5,-s*1.1,s*.07,0,Math.PI*2);ctx.fill(); });
                ctx.restore();
            }
        };
    };
    const makeFL=(ctx,canvas,palette,init)=>{
        const sf=getSF(), c=pick(palette),s=rand(6,19)*sf,np=Math.floor(rand(4,7));
        let x=rand(0,canvas.width),y=init?rand(0,canvas.height*.6):-40;
        let rot=rand(0,Math.PI*2),rS=(Math.random()-.5)*.025;
        let vy=rand(.35,1.25),vx=(Math.random()-.5)*.7;
        let swA=rand(10,38)*sf,swF=rand(.007,.022),swP=rand(0,Math.PI*2);
        let alpha=0,t=0,bX=x;
        return {
            update(){
                t++;rot+=rS;y+=vy;x=bX+Math.sin(t*swF+swP)*swA;bX+=vx*.25;
                alpha=Math.min(.9,alpha+.022);
                if(y>canvas.height*.82)alpha=Math.max(0,alpha-.03);
                if(y>canvas.height+40){x=rand(0,canvas.width);bX=x;y=-40;alpha=0;t=0;}
            },
            draw(){
                ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=alpha;
                for(let j=0;j<np;j++){ctx.save();ctx.rotate((Math.PI*2/np)*j);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(s*.6,-s*.4,s*.6,-s*1.6,0,-s*1.8);ctx.bezierCurveTo(-s*.6,-s*1.6,-s*.6,-s*.4,0,0);ctx.closePath();ctx.fillStyle=c[0];ctx.fill();ctx.restore();}
                ctx.beginPath();ctx.arc(0,0,s*.42,0,Math.PI*2);ctx.fillStyle=c[2];ctx.fill();
                ctx.beginPath();ctx.arc(0,0,s*.2,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fill();
                ctx.restore();
            }
        };
    };
    const makeSP=(ctx,canvas)=>{
        const sf=getSF();
        return {
        x:rand(0,canvas.width),y:rand(0,canvas.height),r:rand(.4,2.2)*sf,
        alpha:Math.random(),dA:(rand(.004,.015))*(Math.random()<.5?1:-1),
        color:`hsl(${rand(20,80)},100%,${rand(60,90)}%)`,
        vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,
        update(){this.x+=this.vx;this.y+=this.vy;this.alpha+=this.dA;if(this.alpha>1){this.alpha=1;this.dA*=-1;}if(this.alpha<0){this.x=rand(0,canvas.width);this.y=rand(0,canvas.height);this.alpha=0;this.dA=Math.abs(this.dA);}},
        draw(){ctx.save();ctx.globalAlpha=this.alpha*.65;ctx.fillStyle=this.color;ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fill();ctx.restore();}
    }};

    /* ═══════════════════════════════════════
       IDENTITY — Deep Space & Realistic Comets
    ═══════════════════════════════════════ */
    const initIdentity=()=>{
        const canvas=document.getElementById('identity-canvas');
        if(!canvas)return;
        const ctx=canvas.getContext('2d');
        fitC(canvas); window.addEventListener('resize',()=>fitC(canvas));
        const sf=getSF();

        /* Twinkling Starfield */
        const stars = Array.from({length: 250}, () => ({
            x: rand(0, canvas.width),
            y: rand(0, canvas.height),
            r: rand(0.2, 1.8)*sf,
            a: rand(0.1, 0.9),
            da: rand(0.002, 0.012) * (Math.random() < 0.5 ? 1 : -1),
            color: Math.random() < 0.15 ? '#b8d4ff' : (Math.random() < 0.1 ? '#ffd1b8' : '#ffffff')
        }));

        /* Realistic Comet Class */
        class Comet {
            constructor() {
                this.reset();
                this.delay = rand(0, 400); // Stagger initial spawn
            }
            reset() {
                this.x = rand(canvas.width * 0.2, canvas.width * 1.5);
                this.y = rand(-200, canvas.height * 0.4);
                const speed = rand(3, 8);
                const angle = Math.PI/4 + rand(-0.15, 0.15); // Shooting down-left
                this.vx = -Math.cos(angle) * speed;
                this.vy = Math.sin(angle) * speed;
                this.r = rand(1.5, 3.5)*sf; // Core head size
                this.tailLen = rand(150, 450)*sf;
                this.particles = [];
                // Icy blue/cyan or rare fiery orange
                this.hue = Math.random() < 0.8 ? pick([190, 200, 210]) : pick([25, 35]); 
                this.delay = rand(100, 600); // Wait before respawning
            }
            update() {
                if(this.delay > 0) { this.delay--; return; }
                this.x += this.vx;
                this.y += this.vy;
                
                // Shed glowing particles
                if(Math.random() < 0.6) {
                    this.particles.push({
                        x: this.x + rand(-this.r, this.r),
                        y: this.y + rand(-this.r, this.r),
                        vx: this.vx * 0.15 + rand(-0.5, 0.5),
                        vy: this.vy * 0.15 + rand(-0.5, 0.5),
                        life: 1
                    });
                }
                // Update particles
                this.particles.forEach(p => { p.x += p.vx; p.y += p.vy; p.life -= 0.03; });
                this.particles = this.particles.filter(p => p.life > 0);

                // Reset if off screen
                if (this.y > canvas.height + 200 || this.x < -this.tailLen) {
                    this.reset();
                }
            }
            draw() {
                if(this.delay > 0) return;
                
                const speedTotal = Math.hypot(this.vx, this.vy);
                const tx = this.x - this.vx * (this.tailLen / speedTotal);
                const ty = this.y - this.vy * (this.tailLen / speedTotal);
                
                ctx.save();
                // Tail Gradient
                const grad = ctx.createLinearGradient(this.x, this.y, tx, ty);
                grad.addColorStop(0, `hsla(${this.hue}, 100%, 85%, 0.9)`);
                grad.addColorStop(0.15, `hsla(${this.hue}, 90%, 65%, 0.4)`);
                grad.addColorStop(1, `hsla(${this.hue}, 80%, 20%, 0)`);
                
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(tx, ty);
                ctx.strokeStyle = grad;
                ctx.lineWidth = this.r * 1.8;
                ctx.lineCap = 'round';
                ctx.stroke();

                // Comet Core (Head)
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
                ctx.fillStyle = '#ffffff';
                ctx.shadowColor = `hsl(${this.hue}, 100%, 75%)`;
                ctx.shadowBlur = 18;
                ctx.fill();
                ctx.shadowBlur = 0;

                // Dust Particles
                this.particles.forEach(p => {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, this.r * 0.6 * p.life, 0, Math.PI*2);
                    ctx.fillStyle = `hsla(${this.hue}, 100%, 80%, ${p.life * 0.6})`;
                    ctx.fill();
                });
                ctx.restore();
            }
        }

        const comets = Array.from({length: 7}, () => new Comet());

        const loop=()=>{ 
            ctx.clearRect(0,0,canvas.width,canvas.height); 
            
            /* Draw Stars */
            stars.forEach(s => {
                s.a += s.da;
                if(s.a > 1) { s.a = 1; s.da *= -1; }
                if(s.a < 0.1) { s.a = 0.1; s.da *= -1; }
                ctx.fillStyle = s.color;
                ctx.globalAlpha = s.a;
                ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill();
            });
            ctx.globalAlpha = 1;

            /* Draw Comets */
            comets.forEach(c => { c.update(); c.draw(); });
            requestAnimationFrame(loop); 
        };
        loop();
    };

    /* ═══════════════════════════════════════
       CULTURE — fireflies, lanterns, festival BFs
    ═══════════════════════════════════════ */
    const initCulture=()=>{
        const canvas=document.getElementById('culture-canvas');
        if(!canvas)return;
        const ctx=canvas.getContext('2d');
        fitC(canvas); window.addEventListener('resize',()=>fitC(canvas));
        const sf=getSF();
        const fBFpal=[{w1:'#FF4500',w2:'#FFD700',body:'#8B1A00'},{w1:'#FF1493',w2:'#FF69B4',body:'#8B0045'},{w1:'#7B2FBE',w2:'#FF8C00',body:'#4A0080'},{w1:'#00FF7F',w2:'#FFD700',body:'#006644'},{w1:'#00BFFF',w2:'#FF6347',body:'#004080'},{w1:'#FF6600',w2:'#FFFF00',body:'#8B3300'},{w1:'#DA70D6',w2:'#FFB6C1',body:'#8B008B'},{w1:'#40E0D0',w2:'#FF4500',body:'#006060'}];
        const fFlPal=[['#FF4500','#FF8C00','#FFD700'],['#FF1493','#FF69B4','#FFC0CB'],['#7B2FBE','#DA70D6','#E6CFFF'],['#00FF7F','#7FFF00','#CCFFCC'],['#FF6600','#FFAA00','#FFEECC'],['#00BFFF','#87CEFA','#CCF0FF']];
        const fireflies=Array.from({length:35},()=>{
            let x=rand(0,canvas.width),y=rand(0,canvas.height),r=rand(1.5,4.5)*sf,vx=(Math.random()-.5)*.8,vy=-rand(.1,.5),alpha=0,gP=rand(0,Math.PI*2),gS=rand(.02,.06),color=`hsl(${rand(40,100)},100%,70%)`;
            return {update(){x+=vx+Math.sin(gP*.5)*.4;y+=vy;gP+=gS;alpha=Math.min(.9,alpha+.01);if(y<-10||x<-10||x>canvas.width+10){x=rand(0,canvas.width);y=canvas.height+10;alpha=0;}},draw(){const g=.5+.5*Math.sin(gP),a=alpha*g;const gr=ctx.createRadialGradient(x,y,0,x,y,r*4);gr.addColorStop(0,color.replace('hsl','hsla').replace(')',`,${a})`));gr.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.beginPath();ctx.arc(x,y,r*4,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=a;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,r*.5,0,Math.PI*2);ctx.fill();ctx.restore();}};
        });
        const lanterns=Array.from({length:10},(_,i)=>{
            let x=rand(0,canvas.width),y=i<7?rand(0,canvas.height):canvas.height+60,w=rand(14,36)*sf,h_=0,vx=(Math.random()-.5)*.5,vy=-rand(.15,.55),sway=0,swS=rand(.008,.022),alpha=0,hue=rand(0,60),gP=rand(0,Math.PI*2),gS=rand(.01,.04);
            h_=w*1.6;
            return {update(){sway+=swS;x+=vx+Math.sin(sway)*.5;y+=vy;gP+=gS;alpha=Math.min(.85,alpha+.008);if(y<-80){x=rand(0,canvas.width);y=canvas.height+60;alpha=0;}},draw(){const g=.7+.3*Math.sin(gP),a=alpha*g,hw=w/2,hh=h_/2;ctx.save();ctx.translate(x,y);ctx.globalAlpha=a;const gr=ctx.createRadialGradient(0,0,0,0,0,w*2.2);gr.addColorStop(0,`hsla(${hue},100%,75%,${a*.5})`);gr.addColorStop(1,'rgba(0,0,0,0)');ctx.beginPath();ctx.arc(0,0,w*2.2,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.beginPath();ctx.moveTo(-hw,-hh*.5);ctx.bezierCurveTo(-hw*1.2,-hh*.1,-hw*1.2,hh*.1,-hw,hh*.5);ctx.lineTo(-hw*.7,hh);ctx.lineTo(hw*.7,hh);ctx.lineTo(hw,hh*.5);ctx.bezierCurveTo(hw*1.2,hh*.1,hw*1.2,-hh*.1,hw,-hh*.5);ctx.lineTo(hw*.7,-hh);ctx.lineTo(-hw*.7,-hh);ctx.closePath();ctx.fillStyle=`hsla(${hue},100%,55%,.85)`;ctx.fill();ctx.beginPath();ctx.ellipse(0,0,hw*.55,hh*.45,0,0,Math.PI*2);ctx.fillStyle=`hsla(${hue+20},100%,90%,.6)`;ctx.fill();ctx.fillStyle=`hsla(${hue},80%,35%,.9)`;ctx.fillRect(-hw*.6,-hh-h_*.08,hw*1.2,h_*.08);ctx.fillRect(-hw*.6,hh,hw*1.2,h_*.08);ctx.restore();}};
        });
        const fbfs=Array.from({length:14},(_,i)=>makeBF(ctx,canvas,fBFpal,i<8));
        const ffls=Array.from({length:22},(_,i)=>makeFL(ctx,canvas,fFlPal,i<15));
        const sps=Array.from({length:60},()=>makeSP(ctx,canvas));
        const loop=()=>{ ctx.clearRect(0,0,canvas.width,canvas.height); sps.forEach(s=>{s.update();s.draw();}); ffls.forEach(f=>{f.update();f.draw();}); fireflies.forEach(f=>{f.update();f.draw();}); fbfs.forEach(b=>{b.update();b.draw();}); lanterns.forEach(l=>{l.update();l.draw();}); requestAnimationFrame(loop); };
        loop();
    };

    /* ═══════════════════════════════════════
       GALLERY — Sacred Ember & Loom
    ═══════════════════════════════════════ */
    const initGallery=()=>{
        const canvas=document.getElementById('gallery-canvas');
        if(!canvas)return;
        const ctx=canvas.getContext('2d');
        fitC(canvas); window.addEventListener('resize',()=>fitC(canvas));
        const sf=getSF();
        staggerGallery();
        const SYMS=['diamond','hexagon','cross','spiral','starflower','triangle'];
        const embers=Array.from({length:90},()=>{
            let x=rand(canvas.width*.15,canvas.width*.85),y=rand(canvas.height*.5,canvas.height+30),r=rand(1,3.5)*sf,vx=(Math.random()-.5)*.9,vy=-rand(.6,2.2),life=1,decay=rand(.004,.012),hue=rand(15,45),sway=rand(0,Math.PI*2),swayS=rand(.02,.06);
            return {update(){sway+=swayS;x+=vx+Math.sin(sway)*.5;y+=vy;life-=decay;if(life<=0||y<-10){x=rand(canvas.width*.15,canvas.width*.85);y=rand(canvas.height*.5,canvas.height+30);life=1;}},draw(){const a=life*.85,gr=ctx.createRadialGradient(x,y,0,x,y,r*2.5);gr.addColorStop(0,`hsla(${hue+10},100%,88%,${a})`);gr.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.beginPath();ctx.arc(x,y,r*2.5,0,Math.PI*2);ctx.fillStyle=gr;ctx.fill();ctx.globalAlpha=a;ctx.fillStyle=`hsl(${hue+20},100%,92%)`;ctx.beginPath();ctx.arc(x,y,r*.45,0,Math.PI*2);ctx.fill();ctx.restore();}};
        });
        const symbols=Array.from({length:14},(_,i)=>{
            let x=rand(0,canvas.width),y=i<10?rand(0,canvas.height):canvas.height+60,size=rand(22,60)*sf,rot=rand(0,Math.PI*2),rotS=(Math.random()-.5)*.006,vx=(Math.random()-.5)*.3,vy=-rand(.1,.35),alpha=0,hue=rand(28,52),type=pick(SYMS),pulseP=rand(0,Math.PI*2),pulseS=rand(.01,.03);
            return {update(){rot+=rotS;x+=vx;y+=vy;pulseP+=pulseS;alpha=Math.min(.55,alpha+.006);if(y<-80||x<-80||x>canvas.width+80){x=rand(0,canvas.width);y=canvas.height+60;alpha=0;}},draw(){const s=size*(1+.06*Math.sin(pulseP)),a=alpha;ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle=`hsla(${hue},90%,65%,${a})`;ctx.lineWidth=1.2;ctx.shadowBlur=12;ctx.shadowColor=`hsla(${hue},100%,70%,${a*.8})`;if(type==='diamond'){ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s*.6,0);ctx.lineTo(0,s);ctx.lineTo(-s*.6,0);ctx.closePath();ctx.stroke();ctx.beginPath();ctx.moveTo(0,-s*.5);ctx.lineTo(s*.3,0);ctx.lineTo(0,s*.5);ctx.lineTo(-s*.3,0);ctx.closePath();ctx.stroke();}else if(type==='hexagon'){ctx.beginPath();for(let i=0;i<6;i++){const a2=(Math.PI/3)*i-Math.PI/6;i?ctx.lineTo(s*Math.cos(a2),s*Math.sin(a2)):ctx.moveTo(s*Math.cos(a2),s*Math.sin(a2));}ctx.closePath();ctx.stroke();for(let i=0;i<6;i++){const a2=(Math.PI/3)*i-Math.PI/6;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*Math.cos(a2),s*Math.sin(a2));ctx.stroke();}}else if(type==='cross'){[-s,0,s].forEach(o=>{ctx.beginPath();ctx.moveTo(o,-s+Math.abs(o)*.5);ctx.lineTo(o,s-Math.abs(o)*.5);ctx.stroke();[-s,0,s].forEach(oo=>{ctx.beginPath();ctx.moveTo(-s+Math.abs(oo)*.5,o);ctx.lineTo(s-Math.abs(oo)*.5,o);ctx.stroke();});});}else if(type==='spiral'){ctx.beginPath();for(let t2=0;t2<Math.PI*4;t2+=.12){const r2=s*(t2/(Math.PI*4));ctx.lineTo(r2*Math.cos(t2),r2*Math.sin(t2));}ctx.stroke();ctx.beginPath();ctx.arc(0,0,s,0,Math.PI*2);ctx.stroke();}else if(type==='starflower'){for(let i=0;i<8;i++){const a2=(Math.PI/4)*i;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(s*Math.cos(a2),s*Math.sin(a2));ctx.stroke();ctx.beginPath();ctx.arc(s*.65*Math.cos(a2),s*.65*Math.sin(a2),s*.18,0,Math.PI*2);ctx.stroke();}ctx.beginPath();ctx.arc(0,0,s*.28,0,Math.PI*2);ctx.stroke();}else{ctx.beginPath();ctx.moveTo(0,-s);ctx.lineTo(s*.87,s*.5);ctx.lineTo(-s*.87,s*.5);ctx.closePath();ctx.stroke();}ctx.restore();}};
        });
        const threads=Array.from({length:12},()=>{
            let x=-50,y=rand(0,canvas.height),len=rand(80,220)*sf,speed=rand(2.5,5.5),alpha=0,hue=rand(25,55),w=rand(.5,1.8)*sf,active=false;
            setTimeout(()=>{active=true;},rand(200,6000));
            return {update(){if(!active)return;x+=speed;alpha=Math.min(.6,alpha+.04);if(x>canvas.width+60){active=false;alpha=0;setTimeout(()=>{x=-50;y=rand(0,canvas.height);active=true;},rand(800,4000));}},draw(){if(!active)return;const gr=ctx.createLinearGradient(x,y,x-len,y);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.3,`hsla(${hue},100%,70%,${alpha})`);gr.addColorStop(.7,`hsla(${hue},100%,55%,${alpha*.5})`);gr.addColorStop(1,'rgba(0,0,0,0)');ctx.save();ctx.strokeStyle=gr;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-len,y);ctx.stroke();ctx.restore();}};
        });
        const dfPal=[{body:'#00FFEE',wing:'rgba(0,255,238,.25)',tail:'#007A70'},{body:'#FF6EFF',wing:'rgba(255,110,255,.22)',tail:'#8B008B'},{body:'#FFD700',wing:'rgba(255,215,0,.22)',tail:'#8B6900'},{body:'#7FFF00',wing:'rgba(127,255,0,.22)',tail:'#2E6B00'}];
        const dragons=Array.from({length:5},()=>{
            let x=rand(-80,canvas.width+80),y=rand(canvas.height*.05,canvas.height*.55),p=pick(dfPal),s=rand(18,32)*sf,vx=(x<canvas.width/2?1:-1)*rand(2.5,5),vy=(Math.random()-.5)*.8,wingP=rand(0,Math.PI*2),wingS=rand(.18,.32),bobP=rand(0,Math.PI*2),bobS=rand(.03,.06),alpha=0;
            return {update(){x+=vx;y+=vy+Math.sin(bobP)*.5;bobP+=bobS;wingP+=wingS;alpha=Math.min(.88,alpha+.018);if(x>canvas.width+100||x<-100){x=pick([-80,canvas.width+80]);y=rand(canvas.height*.05,canvas.height*.55);vx=(x<canvas.width/2?1:-1)*rand(2.5,5);alpha=0;}},draw(){const fs=.4+.6*Math.abs(Math.cos(wingP));ctx.save();ctx.translate(x,y);if(vx<0)ctx.scale(-1,1);ctx.globalAlpha=alpha;ctx.fillStyle=p.body;ctx.beginPath();ctx.ellipse(0,0,s*.12,s*.55,0,0,Math.PI*2);ctx.fill();for(let i=1;i<=4;i++){ctx.beginPath();ctx.ellipse(0,s*.55+s*i*.22,s*.1*(1-i*.15),s*.18,0,0,Math.PI*2);ctx.fillStyle=i%2?p.tail:p.body;ctx.fill();}ctx.fillStyle=p.body;ctx.beginPath();ctx.arc(0,-s*.55,s*.18,0,Math.PI*2);ctx.fill();ctx.save();ctx.scale(fs,1);[[0,-s*.1,s*1.6,-s*.5],[0,-s*.1,s*1.2,s*.3],[0,-s*.1,-s*1.6,-s*.5],[0,-s*.1,-s*1.2,s*.3]].forEach(([x1,y1,x2,y2])=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.quadraticCurveTo((x1+x2)*.6,(y1+y2)*.5,x2,y2);ctx.quadraticCurveTo((x1+x2)*.4,(y1+y2)*.6,x1,y1);ctx.fillStyle=p.wing;ctx.fill();});ctx.restore();ctx.restore();}};
        });
        const leafPal=[['#E2B04A','#C15B3D'],['#F59E0B','#8A3A22'],['#FDCB6E','#E17055'],['#FFC107','#FF6D00']];
        const leaves=Array.from({length:20},(_,i)=>{
            const c=pick(leafPal);let x=rand(0,canvas.width),y=i<14?rand(0,canvas.height*.5):-30,s=rand(8,20)*sf,rot=rand(0,Math.PI*2),rS=(Math.random()-.5)*.03,vy=rand(.4,1.3),vx=(Math.random()-.5)*.8,swA=rand(15,40)*sf,swF=rand(.01,.025),swP=rand(0,Math.PI*2),alpha=0,t=0,bX=x;
            return {update(){t++;rot+=rS;y+=vy;x=bX+Math.sin(t*swF+swP)*swA;bX+=vx*.2;alpha=Math.min(.8,alpha+.02);if(y>canvas.height*.85)alpha=Math.max(0,alpha-.025);if(y>canvas.height+30){x=rand(0,canvas.width);bX=x;y=-30;alpha=0;t=0;}},draw(){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=alpha;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(s*.8,-s*.3,s*.8,s*.8,0,s*1.4);ctx.bezierCurveTo(-s*.8,s*.8,-s*.8,-s*.3,0,0);ctx.closePath();const gr=ctx.createLinearGradient(0,0,0,s*1.4);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);ctx.fillStyle=gr;ctx.fill();ctx.restore();}};
        });
        const loop=()=>{ ctx.clearRect(0,0,canvas.width,canvas.height); threads.forEach(t=>{t.update();t.draw();}); embers.forEach(e=>{e.update();e.draw();}); leaves.forEach(l=>{l.update();l.draw();}); symbols.forEach(s=>{s.update();s.draw();}); dragons.forEach(d=>{d.update();d.draw();}); requestAnimationFrame(loop); };
        loop();
    };

    /* ═══════════════════════════════════════
       CONTACT — stars, meteors, petals
    ═══════════════════════════════════════ */
    const initContact=()=>{
        const canvas=document.getElementById('contact-canvas');
        if(!canvas)return;
        const ctx=canvas.getContext('2d');
        fitC(canvas); window.addEventListener('resize',()=>fitC(canvas));
        const sf=getSF();
        const stars=Array.from({length:120},()=>{let x=rand(0,canvas.width),y=rand(0,canvas.height),r=rand(.3,1.8)*sf,alpha=Math.random(),dA=(rand(.002,.008))*(Math.random()<.5?1:-1),color=Math.random()<.7?'#ffffff':Math.random()<.5?'#FFD580':'#A8D8FF';return {update(){alpha+=dA;if(alpha>.95){alpha=.95;dA*=-1;}if(alpha<.05){alpha=.05;dA*=-1;}},draw(){ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();if(r>1.1){ctx.globalAlpha=alpha*.25;ctx.beginPath();ctx.arc(x,y,r*3,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();}ctx.restore();}};});
        const meteors=Array.from({length:5},()=>{
            let x=rand(-canvas.width*.25,canvas.width*1.5),y=-30,len=rand(60,160)*sf,speed=rand(4,9),angle=Math.PI/4+(Math.random()-.5)*.3,alpha=0,active=false;
            setTimeout(()=>{active=true;},rand(500,8000));
            return {update(){if(!active)return;x+=Math.cos(angle)*speed;y+=Math.sin(angle)*speed;alpha=Math.min(.9,alpha+.07);if(y>canvas.height+40||x>canvas.width+40){active=false;alpha=0;setTimeout(()=>{x=rand(-canvas.width*.25,canvas.width*1.5);y=-30;active=true;},rand(2000,7000));}},draw(){if(!active)return;const tx=x-Math.cos(angle)*len,ty=y-Math.sin(angle)*len;const gr=ctx.createLinearGradient(x,y,tx,ty);gr.addColorStop(0,`rgba(255,255,200,${alpha})`);gr.addColorStop(.3,`rgba(255,220,100,${alpha*.4})`);gr.addColorStop(1,'rgba(255,220,100,0)');ctx.save();ctx.strokeStyle=gr;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(tx,ty);ctx.stroke();ctx.restore();}};
        });
        const rPal=[['#FF2D55','#FF6B8A'],['#FF9500','#FFCC44'],['#AF52DE','#DA8FFF'],['#FF3B30','#FF7F7F'],['#FF6EBA','#FFB3D9']];
        const petals=Array.from({length:28},(_,i)=>{const c=pick(rPal);let x=rand(0,canvas.width),y=i<18?rand(0,canvas.height):-30,s=rand(6,20)*sf,rot=rand(0,Math.PI*2),rS=(Math.random()-.5)*.03,vy=rand(.25,.9),vx=(Math.random()-.5)*.6,swA=rand(8,28)*sf,swF=rand(.006,.018),swP=rand(0,Math.PI*2),alpha=0,t=0,bX=x;return {update(){t++;rot+=rS;y+=vy;x=bX+Math.sin(t*swF+swP)*swA;bX+=vx*.2;alpha=Math.min(.85,alpha+.02);if(y>canvas.height*.88)alpha=Math.max(0,alpha-.025);if(y>canvas.height+30){x=rand(0,canvas.width);bX=x;y=-30;alpha=0;t=0;}},draw(){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=alpha;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(s*.9,-s*.5,s*.9,s*.9,0,s*1.5);ctx.bezierCurveTo(-s*.9,s*.9,-s*.9,-s*.5,0,0);ctx.closePath();ctx.fillStyle=c[0];ctx.fill();ctx.beginPath();ctx.moveTo(0,s*.2);ctx.bezierCurveTo(s*.4,s*.2,s*.4,s*.9,0,s*1.3);ctx.bezierCurveTo(-s*.4,s*.9,-s*.4,s*.2,0,s*.2);ctx.closePath();ctx.fillStyle=c[1];ctx.globalAlpha=alpha*.6;ctx.fill();ctx.restore();}};});
        const dBFpal=[{w1:'#FF2D55',w2:'#FF9500',body:'#8B001A'},{w1:'#AF52DE',w2:'#5AC8FA',body:'#5B0080'},{w1:'#FF3B30',w2:'#FFCC00',body:'#7A0000'},{w1:'#34C759',w2:'#FFD700',body:'#006622'},{w1:'#007AFF',w2:'#FF375F',body:'#003080'}];
        const dbfs=Array.from({length:10},(_,i)=>makeBF(ctx,canvas,dBFpal,i<6));
        const loop=()=>{ ctx.clearRect(0,0,canvas.width,canvas.height); stars.forEach(s=>{s.update();s.draw();}); meteors.forEach(m=>{m.update();m.draw();}); petals.forEach(p=>{p.update();p.draw();}); dbfs.forEach(b=>{b.update();b.draw();}); requestAnimationFrame(loop); };
        loop();
    };

    /* ═══════════════════════════════════════
       CHATBOT
    ═══════════════════════════════════════ */
    const initChatbot=()=>{
        const canvas=document.getElementById('chat-canvas');
        const sf=getSF();
        if(canvas){
            const ctx=canvas.getContext('2d');
            fitC(canvas); window.addEventListener('resize',()=>fitC(canvas));
            const RUNE=['ब','ड़','ो','ग','स','न','म','र','ल','क','ह','ज','त','प','φ','Σ','Ω','ψ'];
            const np=Array.from({length:85},()=>{let x=rand(0,canvas.width),y=rand(0,canvas.height),r=rand(.5,2.8)*sf,vx=(Math.random()-.5)*.3,vy=-rand(.15,.6),alpha=0,maxA=rand(.12,.5),hue=rand(250,320),ph=rand(0,Math.PI*2),phS=rand(.008,.025);return{update(){ph+=phS;x+=vx+Math.sin(ph)*.2;y+=vy;alpha=Math.min(maxA,alpha+.006);if(y<-10){x=rand(0,canvas.width);y=canvas.height+10;alpha=0;}},draw(){ctx.save();ctx.globalAlpha=alpha;ctx.fillStyle=`hsl(${hue},80%,70%)`;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.restore();}};});
            const runes=Array.from({length:20},()=>{let x=rand(0,canvas.width),y=rand(0,canvas.height),char=pick(RUNE),sz=rand(14,36)*sf,vy=rand(.2,.7),vx=(Math.random()-.5)*.4,rot=rand(0,Math.PI*2),rotS=(Math.random()-.5)*.012,alpha=0,maxA=rand(.05,.18),hue=rand(250,320),ph=rand(0,Math.PI*2),phS=rand(.008,.02);return{update(){ph+=phS;x+=vx+Math.sin(ph)*.3;y+=vy;rot+=rotS;alpha=Math.min(maxA,alpha+.004);if(y>canvas.height+40){x=rand(0,canvas.width);y=-50;alpha=0;}},draw(){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=alpha;ctx.fillStyle=`hsl(${hue},70%,75%)`;ctx.font=`${sz}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(char,0,0);ctx.restore();}};});
            const drawWeb=ps=>{for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const d=Math.hypot(ps[i].x-ps[j].x,ps[i].y-ps[j].y);if(d<85){ctx.beginPath();ctx.strokeStyle=`rgba(167,139,250,${.055*(1-d/85)})`;ctx.lineWidth=.5;ctx.moveTo(ps[i].x,ps[i].y);ctx.lineTo(ps[j].x,ps[j].y);ctx.stroke();}}};
            const loop=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);drawWeb(np);np.forEach(p=>{p.update();p.draw();});runes.forEach(r=>{r.update();r.draw();});requestAnimationFrame(loop);};
            loop();
        }
        const SYS=`You are Boro AI, a friendly and knowledgeable cultural guide for the Bodo (Boro) people of Assam, India. Be warm, enthusiastic, culturally proud. Use occasional Bodo words. Share rich details. Keep responses conversational.

Knowledge: Bodo history (Tibeto-Burman origins, Bodoland Territorial Council, 2020 peace accord), language (Devanagari script, SOV grammar), vocabulary (nwng=you, ang=I, gwsw=good, janw=water, mw=rice, mai=mother, baba=father, gwdan=home, bwisagu=spring festival), festivals (Bwisagu April harvest, Kherai Puja, Domashi), food (napham fermented fish, maibra rice beer, bamboo shoots), textiles (Dokhona wrap, GI-tagged cloth, natural dyes, geometric patterns), music (Kham drum, Sifung flute, Bagurumba dance), religion (Bathou Bwrai supreme god, five-leafed bamboo), geography (Assam, BTR: Kokrajhar, Chirang, Baksa, Udalguri).`;
        const history=[]; let isThinking=false, apiKey='';
        const msgEl=document.getElementById('chat-messages');
        const inputEl=document.getElementById('chat-input');
        const sendBtn=document.getElementById('chat-send-btn');
        const clearBtn=document.getElementById('chat-clear-all');
        const suggEl=document.getElementById('chat-suggestions');
        const inputBar=document.getElementById('chat-inputbar');
        const avatar=document.getElementById('chat-avatar');
        const botSt=document.getElementById('chat-bot-status');
        const gateEl=document.getElementById('apikey-gate');
        const keyInput=document.getElementById('apikey-input');
        const keyBtn=document.getElementById('apikey-btn');
        const now=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
        const scrollB=()=>setTimeout(()=>msgEl&&(msgEl.scrollTop=msgEl.scrollHeight),50);
        const setThink=on=>{
            isThinking=on; if(sendBtn) sendBtn.disabled=on;
            if(on){avatar?.classList.add('thinking');if(botSt){botSt.classList.add('thinking');botSt.innerHTML='<span class="status-dot" style="background:#38bdf8;box-shadow:0 0 6px rgba(56,189,248,.8)"></span>Thinking…';}}
            else{avatar?.classList.remove('thinking');if(botSt){botSt.classList.remove('thinking');botSt.innerHTML='<span class="status-dot"></span>Online';}}
        };
        const appendMsg=(role,text)=>{
            if(!msgEl)return null;
            const wrap=document.createElement('div'); wrap.className=`msg ${role}`;
            const icon=document.createElement('div'); icon.className='msg-icon'; icon.textContent=role==='user'?'U':'ब';
            const col=document.createElement('div'); col.style.cssText='display:flex;flex-direction:column;gap:3px;max-width:calc(100% - 40px);';
            const bub=document.createElement('div'); bub.className='msg-bubble';
            const inner=document.createElement('div'); inner.innerHTML=text.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\n/g,'<br>');
            bub.appendChild(inner);
            const t=document.createElement('div'); t.className='msg-time'; t.textContent=now();
            col.appendChild(bub); col.appendChild(t);
            wrap.appendChild(icon); wrap.appendChild(col);
            msgEl.appendChild(wrap); scrollB();
            return bub;
        };
        const typewrite=(bub,text)=>{
            const plain=text.replace(/\*\*(.+?)\*\*/g,'$1').replace(/\*(.+?)\*/g,'$1');
            bub.querySelector('div').innerHTML=''; let i=0;
            const spd=Math.max(10,Math.min(30,2000/plain.length));
            const iv=setInterval(()=>{ i++; bub.querySelector('div').innerHTML=plain.slice(0,i).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\n/g,'<br>'); scrollB(); if(i>=plain.length)clearInterval(iv); },spd);
        };
        const showTyping=()=>{ if(!msgEl)return; const w=document.createElement('div');w.className='msg bot';w.id='typing-ind';const ic=document.createElement('div');ic.className='msg-icon';ic.textContent='ब';const b=document.createElement('div');b.className='msg-bubble';b.innerHTML='<div class="typing-bubble"><span></span><span></span><span></span></div>';w.appendChild(ic);w.appendChild(b);msgEl.appendChild(w);scrollB(); };
        const rmTyping=()=>document.getElementById('typing-ind')?.remove();
        const sendMsg=async text=>{
            if(!text.trim()||isThinking)return;
            if(suggEl) suggEl.style.display='none';
            appendMsg('user',text.trim()); history.push({role:'user',content:text.trim()});
            setThink(true); showTyping();
            try{
                const res=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:1000,system:SYS,messages:history})});
                const data=await res.json();
                if(data.error)throw new Error(data.error.message);
                const reply=data.content?.[0]?.text?.trim()||'Mwgwn bai…';
                history.push({role:'assistant',content:reply}); rmTyping();
                const bub=appendMsg('bot',''); typewrite(bub,reply);
            }catch(e){ rmTyping(); appendMsg('bot','⚠️ Could not reach Boro AI. Check your API key and try again.'); console.error(e); }
            finally{ setThink(false); }
        };
        const unlock=key=>{ apiKey=key.trim(); if(gateEl)gateEl.style.display='none'; if(msgEl)msgEl.style.display='flex'; if(suggEl)suggEl.style.display='flex'; if(inputBar)inputBar.style.display='flex'; seedWelcome(); if(inputEl)inputEl.focus(); };
        keyBtn?.addEventListener('click',()=>{ const v=keyInput?.value.trim(); if(!v||!v.startsWith('sk-ant')){let err=gateEl?.querySelector('.apikey-error');if(!err){err=document.createElement('p');err.className='apikey-error';gateEl?.querySelector('.apikey-inner')?.appendChild(err);}if(err)err.textContent='Please enter a valid Anthropic API key (starts with sk-ant…)';return;} unlock(v); });
        keyInput?.addEventListener('keydown',e=>{if(e.key==='Enter')keyBtn?.click();});
        sendBtn?.addEventListener('click',()=>{ const t=inputEl?.value.trim(); if(inputEl)inputEl.value=''; autoResize(); sendMsg(t); });
        inputEl?.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();const t=inputEl.value.trim();inputEl.value='';autoResize();sendMsg(t);} });
        const autoResize=()=>{ if(!inputEl)return; inputEl.style.height='auto'; inputEl.style.height=Math.min(inputEl.scrollHeight,130)+'px'; };
        inputEl?.addEventListener('input',autoResize);
        document.querySelectorAll('.csugg').forEach(b=>b.addEventListener('click',()=>sendMsg(b.getAttribute('data-q'))));
        clearBtn?.addEventListener('click',()=>{ history.length=0; if(msgEl)msgEl.innerHTML=''; if(suggEl)suggEl.style.display='flex'; seedWelcome(); });
        const seedWelcome=()=>{ const bub=appendMsg('bot',''); if(bub) typewrite(bub,`**Namaste! Nwng phangw gwsw!** 🙏\n\nI'm **Boro AI**, your guide to the rich world of the **Bodo (Boro) people** of Assam, India.\n\nAsk me anything — history, festivals, language, food, music, textiles, or the vibrant culture of the Boro community. I'm here to share our heritage with you! ✨`); };
    };

    /* ═══════════════════════════════════════
       TIMELINE
    ═══════════════════════════════════════ */
    const initTimeline=()=>{
        /* ── background starfield ── */
        const bgC=document.getElementById('tl-canvas');
        if(bgC){
            const ctx=bgC.getContext('2d'); fitC(bgC); window.addEventListener('resize',()=>fitC(bgC));
            const stars=Array.from({length:200},()=>({x:rand(0,bgC.width),y:rand(0,bgC.height),r:rand(.2,1.6),alpha:rand(.1,.7),dA:(rand(.001,.006))*(Math.random()<.5?1:-1),hue:rand(30,60)}));
            const loop=()=>{ ctx.clearRect(0,0,bgC.width,bgC.height); stars.forEach(s=>{s.alpha+=s.dA;if(s.alpha>.8){s.alpha=.8;s.dA*=-1;}if(s.alpha<.05){s.alpha=.05;s.dA*=-1;}ctx.save();ctx.globalAlpha=s.alpha;ctx.fillStyle=`hsl(${s.hue},80%,75%)`;ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fill();ctx.restore();}); requestAnimationFrame(loop); };
            loop();
        }

        /* ── era data ── */
        const ERAS=[
            {year:'~2000 BCE',title:'Ancient Origins',icon:'🌿',color:'#4ade80',short:'Tibeto-Burman ancestors settle the Brahmaputra plains.',detail:'The ancestors of the Bodo people, part of the Tibeto-Burman language family, migrated from the foothills of the Himalayas and settled in the fertile Brahmaputra valley of what is today Assam. They were among the earliest inhabitants of the region, developing rich traditions of wet rice cultivation, fishing, and forest living.'},
            {year:'~1000 BCE',title:'Vedic Contact',icon:'📜',color:'#facc15',short:'First contact with Vedic civilisation; cultural exchange begins.',detail:'As Vedic civilisation expanded eastward, the Bodo people began an era of cultural exchange that would shape both communities. The Bodo maintained their distinct Tibeto-Burman language and Bathou religious practices even as they absorbed some aspects of Indic culture. Their sacred bamboo grove rituals predated and persisted alongside any external religious influence.'},
            {year:'7th–11th CE',title:'Boro Kingdom',icon:'👑',color:'#f97316',short:'Independent Boro chiefdoms flourish across Assam.',detail:'Historical records from this era document thriving Boro chiefdoms ruling large swathes of Assam. These were sophisticated polities with organised governance, trade networks, and vibrant artistic traditions. Weaving, music, and the Bathou faith reached new heights. The Dokhona textile — still worn today — became a symbol of Bodo cultural identity during this period.'},
            {year:'11th–18th CE',title:'Kachari Kingdom',icon:'🏯',color:'#a78bfa',short:'Kachari (Bodo) kings build a powerful regional state.',detail:'The Kachari Kingdom, ruled by Bodo kings, became one of the most powerful states in northeastern India. With its capital at Dimapur (later Maibang), the kingdom maintained diplomatic and military relations with the Ahom kingdom and other regional powers. Remarkable stone ruins at Dimapur, including the famous mushroom pillars, still stand as testament to Kachari architectural sophistication.'},
            {year:'1826',title:'British Colonial Era',icon:'🏴',color:'#ef4444',short:'Treaty of Yandabo: Assam comes under British control.',detail:'The Treaty of Yandabo ended the First Anglo-Burmese War and brought Assam — including Bodo-inhabited territories — under British East India Company control. Colonial policies disrupted traditional land ownership, as vast tracts were converted to tea plantations using migrant labour. Despite this, the Bodo people maintained their cultural practices, and early colonial anthropologists documented Bodo traditions, inadvertently preserving records of a rich heritage.'},
            {year:'1947',title:'Independence & Change',icon:'🇮🇳',color:'#38bdf8',short:'India gains independence; Bodo people face new challenges.',detail:'Indian independence brought new political realities for the Bodo people. As Assam was integrated into the Indian Union, questions of land rights, political representation, and cultural preservation became urgent. The Bodo language, though spoken by millions, lacked official recognition, and economic marginalisation deepened in many areas. This period saw the first stirrings of organised Bodo cultural and political movements.'},
            {year:'1987–2003',title:'Bodoland Movement',icon:'✊',color:'#fb923c',short:'Demand for a separate Bodoland state; years of turbulence.',detail:'The All Bodo Students Union (ABSU) launched a formal agitation for a separate state of Bodoland in 1987. The following decades saw intense political negotiation, armed conflict, and significant loss of life. The movement reflected deep frustration with political marginalisation and the erosion of Bodo lands and cultural spaces. Bodo women, wearing their traditional Dokhona, marched at the forefront of many demonstrations — a powerful symbol of cultural resistance.'},
            {year:'2003 & 2020',title:'Peace & Recognition',icon:'🕊️',color:'#34d399',short:'BTR established; 2020 Peace Accord grants broader rights.',detail:'The 2003 Bodoland Territorial Council (BTC) accord created an autonomous self-governing territory — the Bodoland Territorial Region (BTR) — covering four districts: Kokrajhar, Chirang, Baksa, and Udalguri. In January 2020, a comprehensive Peace Accord was signed, bringing an end to armed conflict and expanding the scope of Bodo political autonomy. Bodo is now an official language of India, and GI-tagged Bodo textiles have gained national recognition. A new era of cultural renaissance has begun.'},
        ];

        const track=document.getElementById('tl-track');
        const panel=document.getElementById('tl-panel');
        const panelBody=document.getElementById('tl-panel-body');
        const panelClose=document.getElementById('tl-panel-close');
        const wrap=document.getElementById('tl-wrap');
        if(!track)return;

        ERAS.forEach((era,i)=>{
            const node=document.createElement('div');
            node.className='tl-node';
            node.style.setProperty('--era-color',era.color);
            node.innerHTML=`
                ${i>0?`<div class="tl-connector"></div>`:''}
                <div class="tl-dot" style="background:${era.color};box-shadow:0 0 12px ${era.color}88"></div>
                <div class="tl-card">
                    <div class="tl-card-icon">${era.icon}</div>
                    <div class="tl-card-year" style="color:${era.color}">${era.year}</div>
                    <div class="tl-card-title">${era.title}</div>
                    <div class="tl-card-short">${era.short}</div>
                </div>`;
            node.addEventListener('click',()=>{
                if(!panelBody||!panel)return;
                panelBody.innerHTML=`<div class="tl-detail-icon">${era.icon}</div><div class="tl-detail-year" style="color:${era.color}">${era.year}</div><div class="tl-detail-title" style="color:${era.color}">${era.title}</div><div class="tl-detail-text">${era.detail}</div>`;
                panel.style.display='block';
                setTimeout(()=>panel.classList.add('open'),10);
            });
            track.appendChild(node);
        });

        panelClose?.addEventListener('click',()=>{ panel?.classList.remove('open'); setTimeout(()=>{if(panel)panel.style.display='none';},400); });

        /* drag-to-scroll */
        if(wrap){
            let isDown=false,startX=0,scrollL=0;
            wrap.addEventListener('mousedown',e=>{isDown=true;startX=e.pageX-wrap.offsetLeft;scrollL=wrap.scrollLeft;});
            wrap.addEventListener('mouseleave',()=>isDown=false);
            wrap.addEventListener('mouseup',()=>isDown=false);
            wrap.addEventListener('mousemove',e=>{if(!isDown)return;e.preventDefault();wrap.scrollLeft=scrollL-(e.pageX-wrap.offsetLeft-startX);});
            /* entry animation */
            const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.style.opacity='1';e.target.style.transform='translateY(0)';}});},{threshold:.1});
            document.querySelectorAll('.tl-node').forEach((n,i)=>{n.style.cssText+=`opacity:0;transform:translateY(30px);transition:opacity .5s ${i*80}ms ease,transform .5s ${i*80}ms ease;`;obs.observe(n);});
        }
    };

    /* ═══════════════════════════════════════
       MAP
    ═══════════════════════════════════════ */
    const initMap=()=>{
        /* animated terrain canvas */
        const bgC=document.getElementById('map-bg-canvas');
        if(bgC){
            const ctx=bgC.getContext('2d'); fitC(bgC); window.addEventListener('resize',()=>fitC(bgC));
            const particles=Array.from({length:60},()=>({x:rand(0,bgC.width),y:rand(0,bgC.height),r:rand(.5,2),vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,alpha:rand(.05,.25),hue:rand(100,160)}));
            const loop=()=>{ ctx.clearRect(0,0,bgC.width,bgC.height); particles.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>bgC.width)p.vx*=-1;if(p.y<0||p.y>bgC.height)p.vy*=-1;ctx.save();ctx.globalAlpha=p.alpha;ctx.fillStyle=`hsl(${p.hue},70%,50%)`;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();ctx.restore();}); requestAnimationFrame(loop); };
            loop();
        }
        /* draw terrain map on main canvas */
        const mc=document.getElementById('map-draw-canvas');
        if(!mc)return;
        const ctx=mc.getContext('2d');
        const drawMap=()=>{
            mc.width=mc.offsetWidth; mc.height=mc.offsetHeight;
            const w=mc.width,h=mc.height;
            /* base land */
            const landGrad=ctx.createLinearGradient(0,0,w,h);
            landGrad.addColorStop(0,'rgba(10,40,20,.9)'); landGrad.addColorStop(.5,'rgba(15,60,25,.85)'); landGrad.addColorStop(1,'rgba(8,30,15,.9)');
            ctx.fillStyle=landGrad; ctx.fillRect(0,0,w,h);
            /* district zones */
            const zones=[{x:.05,y:.3,r:.2,color:'rgba(193,91,61,.15)',border:'rgba(193,91,61,.4)'},{x:.3,y:.25,r:.18,color:'rgba(39,174,96,.12)',border:'rgba(39,174,96,.35)'},{x:.55,y:.3,r:.2,color:'rgba(52,152,219,.12)',border:'rgba(52,152,219,.35)'},{x:.78,y:.18,r:.18,color:'rgba(155,89,182,.12)',border:'rgba(155,89,182,.35)'}];
            zones.forEach(z=>{
                const gr=ctx.createRadialGradient(z.x*w,z.y*h,0,z.x*w,z.y*h,z.r*w);
                gr.addColorStop(0,z.color); gr.addColorStop(1,'rgba(0,0,0,0)');
                ctx.beginPath(); ctx.arc(z.x*w,z.y*h,z.r*w,0,Math.PI*2);
                ctx.fillStyle=gr; ctx.fill();
            });
            /* grid lines */
            ctx.strokeStyle='rgba(74,222,128,.06)'; ctx.lineWidth=1;
            for(let i=0;i<10;i++){ctx.beginPath();ctx.moveTo(i*w/10,0);ctx.lineTo(i*w/10,h);ctx.stroke();}
            for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(0,i*h/8);ctx.lineTo(w,i*h/8);ctx.stroke();}
            /* river */
            ctx.beginPath(); ctx.moveTo(0,h*.75); ctx.bezierCurveTo(w*.25,h*.7,w*.5,h*.78,w*.75,h*.72); ctx.bezierCurveTo(w*.88,h*.68,w*.95,h*.75,w,h*.71);
            ctx.strokeStyle='rgba(100,180,255,.35)'; ctx.lineWidth=4; ctx.stroke();
            ctx.strokeStyle='rgba(150,210,255,.15)'; ctx.lineWidth=10; ctx.stroke();
            /* border highlight */
            ctx.strokeStyle='rgba(74,222,128,.2)'; ctx.lineWidth=2;
            ctx.strokeRect(2,2,w-4,h-4);
        };
        drawMap(); window.addEventListener('resize',drawMap);
        /* tilt on mouse move */
        const platform=document.getElementById('map-platform');
        const mapWrap=document.querySelector('.map-3d-wrap');
        if(mapWrap&&platform){
            mapWrap.addEventListener('mousemove',e=>{
                const r=mapWrap.getBoundingClientRect();
                const x=(e.clientX-r.left)/r.width-.5;
                const y=(e.clientY-r.top)/r.height-.5;
                platform.style.transform=`rotateX(${8-y*12}deg) rotateY(${x*6}deg)`;
            });
            mapWrap.addEventListener('mouseleave',()=>{platform.style.transform='rotateX(18deg) rotateZ(-1deg)';});
        }
    };

    /* ═══════════════════════════════════════
       STORY THEATER
    ═══════════════════════════════════════ */
    const initStory=()=>{
        const canvas=document.getElementById('story-canvas');
        if(!canvas)return;
        const ctx=canvas.getContext('2d');
        const resize=()=>{ canvas.width=canvas.offsetWidth||innerWidth; canvas.height=canvas.offsetHeight||innerHeight; };
        resize(); window.addEventListener('resize',resize);

        const SCENES=[
            {title:'Prologue: The Long Winter',narr:'Long ago, the Bodo lands lay under a heavy winter. The forests were bare, the rivers ran cold, and the people huddled around their fires, waiting for the earth to remember warmth again…',bg:['#050815','#0a1020','#0d1530'],drawFn:'winter'},
            {title:'The Elder Prays',narr:'The eldest woman of the village climbed to the sacred bamboo grove on the hillside. There, before the five-leafed bamboo of Bathou Bwrai, she lit incense and sang the old prayers for spring to return…',bg:['#0a0f05','#111a05','#1a2808'],drawFn:'prayer'},
            {title:'Bathou Answers',narr:'The sacred bamboo trembled without wind. A warm golden light spread from its roots into the cold soil. Deep below the earth, seeds that had waited all winter began to stir with new life…',bg:['#15100a','#2a1c08','#1a1005'],drawFn:'awakening'},
            {title:'Spring Returns',narr:'With the first light of dawn, flowers burst open across every hillside. The rivers sang with snowmelt, birds returned to the trees, and the Bodo people stepped outside to find their world reborn in colour…',bg:['#0a1505','#102008','#152a0a'],drawFn:'spring'},
            {title:'Bagurumba Begins',narr:'The young women of the village donned their finest Dokhona — woven with diamonds and flowers in red, black, and white. Together they formed the circle of Bagurumba, moving like the wind through the trees…',bg:['#150a20','#1a0d2e','#200a25'],drawFn:'dance'},
            {title:'Heritage Lives On',narr:'Every year, as winter melts into April, the Bodo people celebrate Bwisagu — the festival of spring — in memory of that first prayer, that first dawn, that first dance. The story lives in every woven thread, every beat of the Kham drum.',bg:['#0a0810','#100a18','#15101e'],drawFn:'epilogue'},
        ];

        let scene=0, animFrame=null, narText='', narIdx=0, narTimer=null, t=0;

        /* scene renderers */
        const W=()=>canvas.width, H=()=>canvas.height;

        const drawWinter=(t)=>{
            const w=W(),h=H();
            /* sky gradient */
            const sky=ctx.createLinearGradient(0,0,0,h);
            sky.addColorStop(0,'#050815'); sky.addColorStop(1,'#0d1530');
            ctx.fillStyle=sky; ctx.fillRect(0,0,w,h);
            /* stars */
            for(let i=0;i<80;i++){const sx=(Math.sin(i*7.3)*w+w)/2,sy=(Math.sin(i*3.7)*h*.5),r=Math.sin(i+t*.01)*.4+.6;ctx.save();ctx.globalAlpha=.4+.2*Math.sin(t*.02+i);ctx.fillStyle='#aac4ee';ctx.beginPath();ctx.arc(sx,sy,r,0,Math.PI*2);ctx.fill();ctx.restore();}
            /* bare trees */
            const drawTree=(x,y,len,angle,depth)=>{ if(depth<0||len<4)return;const ex=x+Math.cos(angle)*len,ey=y+Math.sin(angle)*len;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(ex,ey);ctx.strokeStyle=`rgba(40,35,50,${.5+depth*.08})`;ctx.lineWidth=Math.max(1,depth*.6);ctx.stroke();if(depth>0){drawTree(ex,ey,len*.65,angle-.4+Math.sin(t*.005+depth)*.05,depth-1);drawTree(ex,ey,len*.65,angle+.4+Math.sin(t*.005+depth)*.05,depth-1);}};
            [w*.15,w*.35,w*.6,w*.8,w*.92].forEach((tx,i)=>drawTree(tx,h,h*.28,-Math.PI/2,6));
            /* snow drift */
            for(let i=0;i<30;i++){const sx=(i*w/30+t*(.3+i*.01))%w,sy=h*.65+Math.sin(i*2.3)*h*.04;ctx.save();ctx.globalAlpha=.15;ctx.fillStyle='#d0e8f8';ctx.beginPath();ctx.ellipse(sx,sy,w*.04,h*.015,0,0,Math.PI*2);ctx.fill();ctx.restore();}
            /* ground */
            const grd=ctx.createLinearGradient(0,h*.7,0,h);
            grd.addColorStop(0,'rgba(200,220,240,.15)');grd.addColorStop(1,'rgba(150,180,220,.08)');
            ctx.fillStyle=grd;ctx.fillRect(0,h*.7,w,h*.3);
            /* village light */
            const gl=ctx.createRadialGradient(w*.5,h*.75,0,w*.5,h*.75,w*.15);
            gl.addColorStop(0,`rgba(255,180,60,${.1+.05*Math.sin(t*.08)})`);gl.addColorStop(1,'rgba(0,0,0,0)');
            ctx.fillStyle=gl;ctx.fillRect(0,0,w,h);
        };

        const drawPrayer=(t)=>{
            const w=W(),h=H();
            const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#0a0f05');sky.addColorStop(1,'#1a2808');
            ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
            /* moon */
            ctx.save();ctx.globalAlpha=.6+.1*Math.sin(t*.02);const mg=ctx.createRadialGradient(w*.8,h*.12,0,w*.8,h*.12,w*.06);mg.addColorStop(0,'#fffff0');mg.addColorStop(.5,'#f0e8c8');mg.addColorStop(1,'rgba(240,230,180,0)');ctx.fillStyle=mg;ctx.beginPath();ctx.arc(w*.8,h*.12,w*.05,0,Math.PI*2);ctx.fill();ctx.restore();
            /* bamboo */
            const drawBamboo=(bx,height)=>{ctx.strokeStyle='rgba(80,160,60,.8)';ctx.lineWidth=3;for(let seg=0;seg<8;seg++){const sy=h-height+seg*(height/8);ctx.beginPath();ctx.moveTo(bx,sy);ctx.lineTo(bx+Math.sin(seg*.8+t*.01)*4,sy+height/8);ctx.stroke();ctx.strokeStyle='rgba(60,130,40,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(bx-10,sy+4);ctx.lineTo(bx+10,sy+4);ctx.stroke();}/* leaves */for(let l=0;l<5;l++){ctx.save();ctx.translate(bx+Math.sin(l*1.2+t*.01)*4,h-height+l*(height/5));ctx.rotate(Math.sin(l*.7+t*.005)*.3-1.2);ctx.fillStyle=`rgba(80,160,60,.6)`;ctx.beginPath();ctx.ellipse(0,0,30,8,0,0,Math.PI*2);ctx.fill();ctx.restore();}};
            [w*.35,w*.4,w*.45,w*.38,w*.42].forEach((bx,i)=>drawBamboo(bx,h*(-.4-.05*i)+(h*.9)));
            /* figure */
            ctx.save();ctx.translate(w*.4,h*.65);ctx.globalAlpha=.7;ctx.fillStyle='#5a3820';ctx.beginPath();ctx.ellipse(0,-40,12,14,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#c45020';ctx.fillRect(-14,-30,28,45);ctx.restore();
            /* glow */
            const gg=ctx.createRadialGradient(w*.41,h*.58,0,w*.41,h*.58,w*.12);
            gg.addColorStop(0,`rgba(255,200,50,${.12+.06*Math.sin(t*.05)})`);gg.addColorStop(1,'rgba(0,0,0,0)');
            ctx.fillStyle=gg;ctx.fillRect(0,0,w,h);
        };

        const drawAwakening=(t)=>{
            const w=W(),h=H();
            const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#15100a');sky.addColorStop(1,'#2a1c08');
            ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
            /* ground cracks with light */
            for(let i=0;i<8;i++){const cx=w*(.2+i*.08),cy=h*.7+Math.sin(i*1.3)*h*.05;ctx.save();ctx.globalAlpha=.3+.2*Math.sin(t*.04+i);const lg=ctx.createLinearGradient(cx,cy,cx+rand(-30,30),cy+rand(20,60));lg.addColorStop(0,'rgba(255,200,50,.8)');lg.addColorStop(1,'rgba(255,200,50,0)');ctx.strokeStyle=lg;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(cx,cy);for(let j=0;j<5;j++){ctx.lineTo(cx+(Math.random()-.5)*40,cy+j*12);}ctx.stroke();ctx.restore();}
            /* roots spreading */
            for(let r=0;r<12;r++){const rx=w*.45,ry=h*.68;ctx.save();ctx.globalAlpha=.2+.1*Math.sin(t*.03+r);ctx.strokeStyle=`hsl(${30+r*5},80%,50%)`;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(rx,ry);const ang=(r/12)*Math.PI*2;ctx.bezierCurveTo(rx+Math.cos(ang)*50,ry+Math.sin(ang)*30,rx+Math.cos(ang)*120,ry+Math.sin(ang)*60,rx+Math.cos(ang)*180,ry+Math.sin(ang)*90);ctx.stroke();ctx.restore();}
            /* sacred light pillar */
            const pl=ctx.createLinearGradient(w*.44,0,w*.46,h*.7);pl.addColorStop(0,'rgba(255,215,80,.0)');pl.addColorStop(.3,`rgba(255,215,80,${.08+.04*Math.sin(t*.03)})`);pl.addColorStop(1,'rgba(255,215,80,.4)');ctx.fillStyle=pl;ctx.beginPath();ctx.moveTo(w*.3,0);ctx.lineTo(w*.7,0);ctx.lineTo(w*.48,h*.7);ctx.lineTo(w*.42,h*.7);ctx.closePath();ctx.fill();
        };

        const drawSpring=(t)=>{
            const w=W(),h=H();
            const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#102005');sky.addColorStop(.5,'#1a3a08');sky.addColorStop(1,'#253d10');
            ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
            /* sun */
            const sunG=ctx.createRadialGradient(w*.2,h*.15,0,w*.2,h*.15,w*.15);sunG.addColorStop(0,'rgba(255,230,100,.9)');sunG.addColorStop(.4,'rgba(255,200,50,.4)');sunG.addColorStop(1,'rgba(255,200,50,0)');ctx.fillStyle=sunG;ctx.fillRect(0,0,w,h);
            /* flowers */
            const drawFlower=(fx,fy,size,hue)=>{for(let p=0;p<6;p++){ctx.save();ctx.translate(fx,fy);ctx.rotate((p/6)*Math.PI*2+t*.005);ctx.fillStyle=`hsl(${hue},80%,60%)`;ctx.beginPath();ctx.ellipse(size,0,size*.8,size*.4,0,0,Math.PI*2);ctx.fill();ctx.restore();}ctx.fillStyle=`hsl(${hue+30},100%,80%)`;ctx.beginPath();ctx.arc(fx,fy,size*.4,0,Math.PI*2);ctx.fill();};
            for(let i=0;i<20;i++){const fx=w*(i/20)+Math.sin(t*.01+i)*(w*.02),fy=h*(.6+Math.random()*.25),sz=8+Math.random()*12,hue=pick([0,30,60,300,330,120]);drawFlower(fx,fy,sz,hue);}
            /* birds */
            for(let b=0;b<5;b++){const bx=(t*.5+b*200)%w,by=h*(.15+b*.04)+Math.sin(t*.02+b)*10;ctx.save();ctx.globalAlpha=.7;ctx.strokeStyle='#5a4030';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx+8,by-4,bx+16,by);ctx.moveTo(bx,by);ctx.quadraticCurveTo(bx-8,by-4,bx-16,by);ctx.stroke();ctx.restore();}
            /* hills */
            ctx.fillStyle='rgba(20,50,10,.8)';ctx.beginPath();ctx.moveTo(0,h);for(let i=0;i<=20;i++){ctx.lineTo(i*w/20,h*.55+Math.sin(i*.6)*h*.12);}ctx.lineTo(w,h);ctx.closePath();ctx.fill();
        };

        const drawDance=(t)=>{
            const w=W(),h=H();
            const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#150a20');sky.addColorStop(1,'#200a25');
            ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
            /* fireflies */
            for(let i=0;i<30;i++){const fx=(Math.sin(i*3.7+t*.015)*w*.45+w*.5),fy=(Math.sin(i*2.1+t*.012)*h*.35+h*.45),gr=ctx.createRadialGradient(fx,fy,0,fx,fy,8);gr.addColorStop(0,`rgba(200,255,100,${.4+.3*Math.sin(t*.05+i)})`);gr.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gr;ctx.fillRect(fx-8,fy-8,16,16);}
            /* dancer figures */
            const drawDancer=(dx,dy,phase,color)=>{ctx.save();ctx.translate(dx,dy);ctx.globalAlpha=.85;/* head */ctx.fillStyle='#c88060';ctx.beginPath();ctx.arc(0,-60,10,0,Math.PI*2);ctx.fill();/* body */ctx.fillStyle=color;ctx.fillRect(-8,-50,16,35);/* skirt */ctx.beginPath();ctx.moveTo(-8,-15);ctx.lineTo(-20+Math.sin(phase)*5,20);ctx.lineTo(20+Math.sin(phase+Math.PI)*5,20);ctx.lineTo(8,-15);ctx.closePath();ctx.fill();/* arms */ctx.strokeStyle=color;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-8,-40);ctx.quadraticCurveTo(-30+Math.cos(phase)*10,-30,-25+Math.cos(phase)*20,-10);ctx.stroke();ctx.beginPath();ctx.moveTo(8,-40);ctx.quadraticCurveTo(30+Math.cos(phase+Math.PI)*10,-30,25+Math.cos(phase+Math.PI)*20,-10);ctx.stroke();ctx.restore();};
            [w*.25,w*.4,w*.55,w*.7].forEach((dx,i)=>drawDancer(dx,h*.65,t*.04+i*Math.PI/2,pick(['#C15B3D','#E2B04A','#8a3a22','#6c5ce7'])));
            /* drum ripples */
            for(let r=1;r<5;r++){const rph=(t*.04+r*.4)%1;ctx.save();ctx.globalAlpha=.2*(1-rph);ctx.strokeStyle='rgba(226,176,74,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(w*.5,h*.8,w*.3*rph,h*.05*rph,0,0,Math.PI*2);ctx.stroke();ctx.restore();}
        };

        const drawEpilogue=(t)=>{
            const w=W(),h=H();
            const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#0a0810');sky.addColorStop(1,'#15101e');
            ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
            /* text texture */
            ctx.save();ctx.globalAlpha=.04;ctx.fillStyle='#a78bfa';for(let i=0;i<6;i++){ctx.font=`${40+i*20}px serif`;ctx.textAlign='center';ctx.fillText('ब ो ड ो',w*.5,h*(.2+i*.12)+Math.sin(t*.01+i)*5);}ctx.restore();
            /* weaving pattern */
            for(let r=0;r<15;r++){for(let c=0;c<20;c++){const px=c*w/20,py=r*h/15;ctx.save();ctx.globalAlpha=.06+.02*Math.sin(t*.02+r+c);const hue=(r+c)*12;ctx.fillStyle=`hsl(${hue},70%,60%)`;ctx.fillRect(px,py,w/20,h/15);ctx.restore();}}
            /* central glow */
            const gl=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,w*.4);gl.addColorStop(0,`rgba(167,139,250,${.12+.05*Math.sin(t*.03)})`);gl.addColorStop(.5,'rgba(100,60,180,.05)');gl.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gl;ctx.fillRect(0,0,w,h);
            /* rising particles */
            for(let i=0;i<20;i++){const px=(Math.sin(i*3.7)*w*.4+w*.5),py=(h-(t*(.4+i*.01)+i*60)%h);ctx.save();ctx.globalAlpha=.3+.2*Math.sin(t*.04+i);ctx.fillStyle=`hsl(${250+i*8},80%,70%)`;ctx.beginPath();ctx.arc(px,py,2,0,Math.PI*2);ctx.fill();ctx.restore();}
        };

        const DRAW_FNS={winter:drawWinter,prayer:drawPrayer,awakening:drawAwakening,spring:drawSpring,dance:drawDance,epilogue:drawEpilogue};

        /* narration typewriter */
        const narEl=document.getElementById('story-narr');
        const titleEl=document.getElementById('story-scene-title');
        const pfill=document.getElementById('story-pfill');
        const pcount=document.getElementById('story-pcount');
        const dotsEl=document.getElementById('s-dots');

        const buildDots=()=>{ if(!dotsEl)return; dotsEl.innerHTML=''; SCENES.forEach((_,i)=>{const d=document.createElement('div');d.className='s-dot'+(i===scene?' active':'');d.addEventListener('click',()=>goScene(i));dotsEl.appendChild(d);});};
        const typeNarr=text=>{ if(!narEl)return; clearTimeout(narTimer); narEl.classList.remove('done'); narText=text; narIdx=0; narEl.textContent=''; const tick=()=>{ if(narIdx<narText.length){narEl.textContent=narText.slice(0,++narIdx);narTimer=setTimeout(tick,18);}else narEl.classList.add('done');};tick();};
        const goScene=idx=>{
            scene=Math.max(0,Math.min(SCENES.length-1,idx));
            const s=SCENES[scene];
            if(titleEl)titleEl.textContent=s.title;
            if(pfill)pfill.style.width=((scene+1)/SCENES.length*100)+'%';
            if(pcount)pcount.textContent=`${scene+1} / ${SCENES.length}`;
            buildDots(); typeNarr(s.narr);
            /* fade */
            const fadeEl=document.getElementById('story-fade');
            if(fadeEl){fadeEl.style.background='rgba(0,0,0,.7)';setTimeout(()=>{fadeEl.style.background='rgba(0,0,0,0)';},600);}
        };

        document.getElementById('s-next')?.addEventListener('click',()=>goScene(scene+1));
        document.getElementById('s-prev')?.addEventListener('click',()=>goScene(scene-1));
        goScene(0);

        /* render loop */
        const render=()=>{ t++; ctx.clearRect(0,0,canvas.width,canvas.height); const fn=DRAW_FNS[SCENES[scene].drawFn]; if(fn)fn(t); animFrame=requestAnimationFrame(render); };
        render();
    };

    /* ═══════════════════════════════════════
       MUSIC VISUALIZER & VIDEO LOGIC
    ═══════════════════════════════════════ */
    const initMusic=()=>{
        /* ── background canvas: floating ember/petal particles ── */
        const bgC=document.getElementById('dance-bg-canvas');
        if(bgC){
            const ctx=bgC.getContext('2d'); fitC(bgC); window.addEventListener('resize',()=>fitC(bgC));
            const sf=getSF();
            const pts=Array.from({length:70},()=>({
                x:rand(0,bgC.width), y:rand(0,bgC.height),
                r:rand(.4,2.2)*sf, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35,
                alpha:rand(.04,.22), hue:rand(25,55),
                ph:rand(0,Math.PI*2), phS:rand(.005,.018)
            }));
            const loop=()=>{
                ctx.clearRect(0,0,bgC.width,bgC.height);
                pts.forEach(p=>{
                    p.ph+=p.phS; p.x+=p.vx+Math.sin(p.ph)*.2; p.y+=p.vy;
                    if(p.x<0||p.x>bgC.width)p.vx*=-1;
                    if(p.y<0||p.y>bgC.height)p.vy*=-1;
                    ctx.save(); ctx.globalAlpha=p.alpha;
                    ctx.fillStyle=`hsl(${p.hue},80%,65%)`; ctx.beginPath();
                    ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
                    ctx.restore();
                });
                // drifting petals
                pts.slice(0,18).forEach((p,i)=>{
                    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.ph);
                    ctx.globalAlpha=p.alpha*.6; ctx.fillStyle=`hsl(${p.hue+10},70%,70%)`;
                    ctx.beginPath();
                    ctx.moveTo(0,0);
                    ctx.bezierCurveTo(p.r*4,-p.r*2, p.r*4,p.r*2, 0,p.r*4);
                    ctx.bezierCurveTo(-p.r*4,p.r*2,-p.r*4,-p.r*2,0,0);
                    ctx.fill(); ctx.restore();
                });
                requestAnimationFrame(loop);
            };
            loop();
        }

        /* ── Player logic ── */
        const iframe    = document.getElementById('dance-iframe');
        const dnpTag    = document.getElementById('dnp-tag');
        const dnpTitle  = document.getElementById('dnp-title');
        const dnpDesc   = document.getElementById('dnp-desc');
        const items     = document.querySelectorAll('.dvid-item');

        if(!iframe) return;

        const loadVideo=(item)=>{
            /* update active state */
            items.forEach(i=>i.classList.remove('active'));
            item.classList.add('active');

            const vid   = item.getAttribute('data-vid');
            const title = item.getAttribute('data-title');
            const desc  = item.getAttribute('data-desc');
            const tag   = item.getAttribute('data-tag');

            /* swap iframe src — autoplay removed, so it waits for user to click */
            iframe.src=`https://www.youtube.com/embed/${vid}?rel=0&modestbranding=1&color=white`;

            /* update now-playing info with fade */
            if(dnpTag)  { dnpTag.style.opacity='0';   setTimeout(()=>{dnpTag.textContent=tag;    dnpTag.style.opacity='1';},200); }
            if(dnpTitle){ dnpTitle.style.opacity='0';  setTimeout(()=>{dnpTitle.textContent=title;dnpTitle.style.opacity='1';},250); }
            if(dnpDesc) { dnpDesc.style.opacity='0';   setTimeout(()=>{dnpDesc.textContent=desc;  dnpDesc.style.opacity='1';},300); }
        };

        /* click handlers */
        items.forEach(item=>{
            item.addEventListener('click',()=>loadVideo(item));
        });

        /* keyboard: arrow keys to navigate list */
        document.addEventListener('keydown', e=>{
            if(!document.getElementById('music').classList.contains('active')) return;
            const active=[...items].findIndex(i=>i.classList.contains('active'));
            if(e.key==='ArrowDown'&&active<items.length-1) loadVideo(items[active+1]);
            if(e.key==='ArrowUp'  &&active>0)              loadVideo(items[active-1]);
        });

        /* smooth opacity on now-playing elements */
        [dnpTag,dnpTitle,dnpDesc].forEach(el=>{ if(el) el.style.transition='opacity .25s ease'; });
    };

    /* ── Boot all animations immediately ── */
    setTimeout(()=>{
        ['about','culture','gallery','contact','translate','timeline','map','story','music'].forEach(t=>ensureAnim(t));
    },350);

}); /* end DOMContentLoaded */