(() => {
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('#navigation');
  if(toggle&&nav){
    document.documentElement.classList.add('nav-enhanced');
    const close=()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('open')};
    toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
    nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){close();toggle.focus()}});
    document.addEventListener('click',e=>{if(!e.target.closest('.header'))close()});
  }
  const carousel=document.querySelector('.team-carousel');
  if(carousel){
    const slides=[...carousel.querySelectorAll('.team-slide')];
    const pickers=[...carousel.querySelectorAll('[data-person]')];
    const prev=carousel.querySelector('.prev'),next=carousel.querySelector('.next'),counter=carousel.querySelector('.slide-counter');
    let active=0;
    const show=index=>{
      const focusedSlide=slides.some(s=>s.contains(document.activeElement));
      active=Math.min(slides.length-1,Math.max(0,index));
      slides.forEach((s,i)=>{s.hidden=i!==active;s.classList.toggle('entering',i===active)});
      pickers.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
      prev.disabled=active===0;next.disabled=active===slides.length-1;
      counter.textContent=`${active+1} из ${slides.length}`;
      if(focusedSlide)carousel.focus({preventScroll:true});
    };
    carousel.classList.add('enhanced');
    carousel.querySelectorAll('.team-controls,.team-picker').forEach(e=>e.hidden=false);
    carousel.tabIndex=0;
    carousel.setAttribute('aria-roledescription','карусель');
    prev.addEventListener('click',()=>show(active-1));
    next.addEventListener('click',()=>show(active+1));
    pickers.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
    carousel.addEventListener('keydown',e=>{
      let n=active;
      if(e.key==='ArrowRight')n++;
      else if(e.key==='ArrowLeft')n--;
      else if(e.key==='Home')n=0;
      else if(e.key==='End')n=slides.length-1;
      else return;
      e.preventDefault();show(n);
    });
    let start=null;
    const surface=carousel.querySelector('.team-slides');
    surface.addEventListener('touchstart',e=>{if(e.touches.length===1){const t=e.touches[0];start={x:t.clientX,y:t.clientY}}},{passive:true});
    surface.addEventListener('touchend',e=>{if(!start||e.changedTouches.length!==1)return;const t=e.changedTouches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;start=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)show(active+(dx<0?1:-1))},{passive:true});
    surface.addEventListener('touchcancel',()=>start=null,{passive:true});
    show(0);
  }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  if('IntersectionObserver' in window&&!reduce.matches){
    document.documentElement.classList.add('motion-ready');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.035,rootMargin:'0px 0px 25px 0px'});
    document.querySelectorAll('.section-heading,.service-card,.method-list article,.steps-grid article,.course-card,.faq-list,.address-card,.detail-topics article').forEach(e=>{e.classList.add('reveal');observer.observe(e)});
    reduce.addEventListener('change',e=>{if(e.matches){document.documentElement.classList.remove('motion-ready');observer.disconnect()}});
  }
})();
