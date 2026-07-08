document.addEventListener('DOMContentLoaded',()=>{
    document.getElementById('yr').textContent=new Date().getFullYear();
    const nb=document.getElementById('navbar');
    window.addEventListener('scroll',()=>{nb.classList.toggle('scrolled',window.scrollY>40)},{passive:true});
    const mb=document.getElementById('menu-btn'),mo=document.getElementById('mobile-overlay');
    if(mb&&mo){mb.addEventListener('click',()=>{mb.classList.toggle('active');mo.classList.toggle('active');document.body.style.overflow=mo.classList.contains('active')?'hidden':''});mo.querySelectorAll('a').forEach(l=>l.addEventListener('click',()=>{mb.classList.remove('active');mo.classList.remove('active');document.body.style.overflow=''}))}
    const io=new IntersectionObserver(e=>{e.forEach(el=>{if(el.isIntersecting)el.target.classList.add('visible')})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});
    document.querySelectorAll('.anim-scroll').forEach(el=>io.observe(el));
    document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',function(e){e.preventDefault();const id=this.getAttribute('href');if(id==='#')return;const t=document.querySelector(id);if(t)window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-nb.offsetHeight-10,behavior:'smooth'})})});
    const f=document.getElementById('dm-form');
    if(f){f.addEventListener('submit',e=>{e.preventDefault();const b=f.querySelector('.submit-btn'),o=b.innerHTML;b.textContent='Enchanting...';b.disabled=true;b.style.opacity='.7';setTimeout(()=>{b.textContent='✓ Sent';b.style.color='var(--emerald)';setTimeout(()=>{f.reset();b.innerHTML=o;b.disabled=false;b.style.opacity='';b.style.color=''},3000)},1500)})}
    // Floating spell wisps + golden dust
    const cv=document.getElementById('spell-bg');if(cv){const ctx=cv.getContext('2d');let w,h;function rs(){w=cv.width=innerWidth;h=cv.height=innerHeight}rs();addEventListener('resize',rs);
    const particles=[];for(let i=0;i<35;i++){const isWisp=Math.random()>.6;particles.push({x:Math.random()*w,y:Math.random()*h,type:isWisp?'wisp':'dust',r:isWisp?Math.random()*3+1.5:Math.random()*1.5+.4,o:Math.random()*(isWisp?.1:.06)+(isWisp?.02:.01),vx:(Math.random()-.5)*.15,vy:isWisp?(Math.random()-.5)*.1:-(Math.random()*.2+.05),phase:Math.random()*Math.PI*2,color:isWisp?'52,211,153':'212,160,57'})}
    let t=0;
    function dr(){ctx.clearRect(0,0,w,h);t+=.012;
    particles.forEach(p=>{p.x+=p.vx+Math.sin(t*1.5+p.phase)*.25;p.y+=p.vy+Math.cos(t*1.2+p.phase)*.15;
    if(p.y<-20){p.y=h+20;p.x=Math.random()*w}
    if(p.y>h+20){p.y=-20;p.x=Math.random()*w}
    if(p.x<-20)p.x=w+20;if(p.x>w+20)p.x=-20;
    const flicker=.5+.5*Math.sin(t*2.5+p.phase);
    ctx.beginPath();ctx.arc(p.x,p.y,p.r*flicker,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*flicker})`;ctx.fill();
    // outer glow
    ctx.beginPath();ctx.arc(p.x,p.y,p.r*flicker*3.5,0,Math.PI*2);ctx.fillStyle=`rgba(${p.color},${p.o*flicker*.12})`;ctx.fill()});
    requestAnimationFrame(dr)}dr()}
});
