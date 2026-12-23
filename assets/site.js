const toggle=document.querySelector('.menu-toggle');
const links=document.querySelector('.nav-links');
if(toggle&&links){toggle.addEventListener('click',()=>{links.classList.toggle('open');toggle.setAttribute('aria-expanded',links.classList.contains('open')?'true':'false')})}
const path=location.pathname.replace(/\/+$/,'')||'/';
document.querySelectorAll('.nav-links a').forEach(a=>{const href=new URL(a.href).pathname.replace(/\/+$/,'')||'/';if(path===href|| (href!=='/'&&path.startsWith(href+'/')))a.classList.add('active')});
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
