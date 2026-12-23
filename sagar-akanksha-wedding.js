const $=id=>document.getElementById(id);
            const m=document.createElement('canvas');m.width=m.height=64;const x=m.getContext('2d');
            for(let r=28,k=0;r>3;r-=5,k++)for(let j=0;j<16;j++){const a=j*.393+k*.2;x.fillStyle=['#b84a00','#e06a00','#f48a0a','#ffa318','#ffbb33'][k];x.beginPath();x.arc(32+Math.cos(a)*r*.8,32+Math.sin(a)*r*.8,4+r/8,0,7);x.fill()}
            const flower=m.toDataURL();
            for(let i=0;i<15;i++){const s=document.createElement('span');for(let j=0;j<(i%2?3:i%7?5:9);j++){const f=new Image();f.src=flower;f.alt='';s.append(f)}$('toran').append(s)}
            const c=$('c'),g=c.getContext('2d');let W,H;
            const size=()=>{W=c.width=innerWidth;H=c.height=innerHeight};size();onresize=size;
            const P=Array.from({length:36},()=>({x:Math.random(),y:Math.random(),s:4+Math.random()*6,v:.0006+Math.random()*.0012,a:Math.random()*6}));
            const B=[];function burst(x,y,n=70){for(let k=0;k<n;k++){const a=Math.random()*7,v=2+Math.random()*6;B.push({x,y,u:Math.cos(a)*v,w:Math.sin(a)*v-3,t:1,r:2+Math.random()*4,c:['#ffb21a','#f26a0a','#e8435f','#fff0b8'][k%4]})}}
            function party(){for(let k=0;k<6;k++)setTimeout(()=>burst(W*(.15+Math.random()*.7),H*(.2+Math.random()*.4)),k*250)}
            (function fall(){g.clearRect(0,0,W,H);for(const p of P){p.y=(p.y+p.v)%1;p.a+=.02;g.save();g.translate(p.x*W+Math.sin(p.a)*25,p.y*H);g.rotate(p.a);g.scale(1,.35+Math.abs(Math.cos(p.a*1.7))*.65);const s=p.s*1.3,q=g.createLinearGradient(0,-s,0,s);q.addColorStop(0,p.s>7?'#ff9d2e':'#e8435f');q.addColorStop(1,p.s>7?'#c94f00':'#8d0a2c');g.fillStyle=q;g.beginPath();g.moveTo(0,s);g.bezierCurveTo(-s*1.3,s*.2,-s*.8,-s,0,-s*.6);g.bezierCurveTo(s*.8,-s,s*1.3,s*.2,0,s);g.fill();g.restore()}for(let k=B.length;k--;){const b=B[k];b.x+=b.u;b.y+=b.w;b.w+=.08;b.u*=.98;if((b.t-=.012)<=0){B.splice(k,1);continue}g.globalAlpha=b.t;g.fillStyle=b.c;g.beginPath();g.arc(b.x,b.y,b.r,0,7);g.fill()}g.globalAlpha=1;requestAnimationFrame(fall)})();
            function tick(){let s=Math.max(0,(new Date('2027-02-12T19:00:00+05:30')-Date.now())/1000|0);$('count').innerHTML=[['days',86400],['hours',3600],['minutes',60],['seconds',1]].map(([n,d])=>{const v=s/d|0;s%=d;return`<div><b>${v}</b>${n}</div>`}).join('')}
            tick();setInterval(tick,1000);
            const music=$('music');
            const musicSource='https://www.youtube-nocookie.com/embed/MVZm8bWnUV8?autoplay=1&controls=0&loop=1&playlist=MVZm8bWnUV8&playsinline=1&rel=0&enablejsapi=1';
            function startMusic(){
              if(!music.src)music.src=musicSource;
              else music.contentWindow?.postMessage(JSON.stringify({event:'command',func:'playVideo',args:[]}),'*');
            }
            startMusic();
            $('enter').onclick=()=>{
              if('vibrate' in navigator) navigator.vibrate(35);
              $('gate').classList.add('open');
              document.body.classList.remove('cover-active');
              setTimeout(()=>$('gate').hidden=true,1200);
              startMusic();
            };
            const sc=$('scratch'),z=sc.getContext('2d'),gr=z.createLinearGradient(0,0,300,80);['#8c5a14','#ffe39a','#b8862c','#f6d77a'].forEach((v,k)=>gr.addColorStop(k/3,v));z.fillStyle=gr;z.fillRect(0,0,300,80);z.globalCompositeOperation='destination-out';
            let rubs=0,done=false;function reveal(){if(done)return;done=true;sc.remove();party()}
            let drawing=false;function scratchAt(e){const r=sc.getBoundingClientRect();z.beginPath();z.arc((e.clientX-r.left)*300/r.width,(e.clientY-r.top)*80/r.height,18,0,7);z.fill();if(++rubs>35)reveal()}
            sc.onpointerdown=e=>{drawing=true;sc.setPointerCapture(e.pointerId);scratchAt(e)};
            sc.onpointermove=e=>{if(drawing)scratchAt(e)};
            sc.onpointerup=sc.onpointercancel=()=>{drawing=false};
            sc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reveal()}};
            $('shower').onclick=party;
            addEventListener('click',e=>{if(!e.target.closest('a,button,#gate,canvas'))burst(e.clientX,e.clientY,24)});

            const motionPreference=matchMedia('(prefers-reduced-motion: reduce)');
            if(!motionPreference.matches&&'IntersectionObserver'in window){
            document.body.classList.add('motion-ready');
            const revealObserver=new IntersectionObserver(entries=>{
            for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}
            },{threshold:.14,rootMargin:'0px 0px -5% 0px'});
            document.querySelectorAll('main section').forEach(section=>revealObserver.observe(section));
            }
