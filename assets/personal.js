document.documentElement.classList.add('nav-enhanced');
const button=document.querySelector('.menu-toggle'),nav=document.querySelector('#navigation');
const close=()=>{nav.classList.remove('open');button.setAttribute('aria-expanded','false')};
button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&button.getAttribute('aria-expanded')==='true'){close();button.focus()}});
