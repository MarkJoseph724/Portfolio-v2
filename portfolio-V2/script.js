const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('off'),500));
/* scroll: progress, top button, active link */
const links=$$('nav a.l'),secs=$$('section');
function onScroll(){const h=document.documentElement,p=scrollY/(h.scrollHeight-innerHeight)*100;
 $('#bar').style.width=p+'%';$('#top').classList.toggle('show',scrollY>500);
 let cur='home';secs.forEach(s=>{if(scrollY>=s.offsetTop-160)cur=s.id});
 if(!document.body.dataset.page)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur))}
addEventListener('scroll',onScroll,{passive:true});onScroll();
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach(el=>io.observe(el));
/* mobile menu */
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
$$('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
/* toast placeholders */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.style.opacity=1;t.style.transform='translateX(-50%)';clearTimeout(tt);tt=setTimeout(()=>{t.style.opacity=0;t.style.transform='translateX(-50%) translateY(20px)'},2200)}
$$('[data-toast]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();toast(el.dataset.toast)}));
/* background network */
(()=>{const c=$('#net'),x=c.getContext('2d');let w,h,P=[],m={x:-999,y:-999};
function rs(){w=c.width=innerWidth;h=c.height=innerHeight;P=Array.from({length:Math.min(70,Math.floor(w*h/22000))},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))}
addEventListener('resize',rs);addEventListener('mousemove',e=>{m.x=e.clientX;m.y=e.clientY});rs();
(function f(){x.clearRect(0,0,w,h);const col=getComputedStyle(document.documentElement).getPropertyValue('--fg').trim()||'#fff';x.fillStyle=x.strokeStyle=col;
P.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;x.globalAlpha=.5;x.beginPath();x.arc(p.x,p.y,1.4,0,6.3);x.fill();
for(let j=i+1;j<P.length;j++){const q=P[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<130){x.globalAlpha=(1-d/130)*.22;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
const d=Math.hypot(p.x-m.x,p.y-m.y);if(d<160){x.globalAlpha=(1-d/160)*.5;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(m.x,m.y);x.stroke()}});
requestAnimationFrame(f)})()})();

/* typing */
const roles=['Computer Science Student','Graphic Designer','Aspiring Developer','Creative Thinker'];let ri=0,ci=0,del=false;
(function type(){const t=$('#typed'),w=roles[ri];t.textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(type,1500)}
 if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
 ci+=del?-1:1;setTimeout(type,del?40:80)})();
/* read more */
$('#rm').onclick=function(){const m=$('#more');m.classList.toggle('open');this.textContent=m.classList.contains('open')?'Read Less':'Read More'};
/* filter */
$$('.filters .btn').forEach(b=>b.onclick=()=>{$$('.filters .btn').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 $$('#pg .card').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.c!==b.dataset.f))});
/* modal */
const md=$('#modal');
$$('.det').forEach(b=>b.onclick=()=>{const c=b.closest('.card');
 $('#mt').textContent=$('h3',c).textContent;$('#mp').textContent=$('.cb p',c).textContent+' Replace this with a longer case study: the problem, your process, and the results.';
 $('#ms').innerHTML=$('.stack',c).innerHTML;md.classList.add('show')});
$('#mc').onclick=()=>md.classList.remove('show');
md.onclick=e=>{if(e.target===md)md.classList.remove('show')};
addEventListener('keydown',e=>{if(e.key==='Escape')md.classList.remove('show')});
/* form (demo only: no server) */
$('#cf').onsubmit=e=>{e.preventDefault();$('#ok').textContent='Thank you, '+$('#n').value+'! Connect this form to your email service to receive messages.';e.target.reset()};
/* design viewer */
(()=>{const lb=$('#lb'),close=()=>lb.classList.remove('show');
function open(src,t,n){$('#lbi').src=src;$('#lbi').alt=t;const c=$('#lbc');c.textContent=t+' · ';const a=document.createElement('a');a.textContent='Download';a.href=src;a.download=n;a.style.color='#fff';c.append(a);lb.classList.add('show')}
$$('.dz').forEach(c=>c.addEventListener('click',()=>{const t=$('h3',c).textContent;open($('img',c).src,t,t.replace(/\W+/g,'-')+'.jpg')}));
$('#lbx').onclick=close;lb.onclick=e=>{if(e.target===lb)close()};
addEventListener('keydown',e=>{if(e.key==='Escape')close()})})();
/* resume: one embedded copy, live text + PDF */
(()=>{const tpl=$('#cvt'),mini=$('.cvmini'),cvlb=$('#cvlb'),host=$('#cvhost');
/* PDF is also stored as base64 plain text in resume-pdf.txt; falls back to resume.pdf when fetch is blocked (file://) */
$$('.cvdl').forEach(a=>a.href='resume.pdf');
fetch('resume-pdf.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const bin=atob(t.trim()),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
const url=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));$$('.cvdl').forEach(a=>a.href=url)}).catch(()=>{});
const W=794,H=1123;
function fit(box,node,w,h){const k=Math.min(w/W,h/H);node.style.transformOrigin='0 0';node.style.transform='scale('+k+')';box.style.width=W*k+'px';box.style.height=H*k+'px'}
mini.appendChild(tpl.content.cloneNode(true));fit(mini,$('.cv',mini),184,184*H/W);
function sz(){const c=$('.cv',host);if(c)fit(host,c,Math.min(innerWidth-32,W),innerHeight-96)}
function openCv(e){e.preventDefault();if(!host.firstChild)host.appendChild(tpl.content.cloneNode(true));cvlb.classList.add('show');sz()}
$$('.cvopen').forEach(el=>el.addEventListener('click',openCv));
const closeCv=()=>cvlb.classList.remove('show');
$('#cvx').onclick=closeCv;cvlb.onclick=e=>{if(e.target===cvlb)closeCv()};
addEventListener('keydown',e=>{if(e.key==='Escape')closeCv()});addEventListener('resize',sz);
const c=$('.cvprev');
c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform='perspective(700px) rotateY('+(x-.5)*18+'deg) rotateX('+(.5-y)*18+'deg) scale(1.06)';c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});
c.addEventListener('mouseleave',()=>c.style.transform='')})();
/* design image zoom */
(()=>{const im=$('#lbi'),lb=$('#lb');
im.addEventListener('click',e=>{e.stopPropagation();im.classList.toggle('zoomed')});
im.addEventListener('mousemove',e=>{if(!im.classList.contains('zoomed'))return;im.style.transformOrigin=((e.clientX-im.offsetLeft)/im.offsetWidth*100)+'% '+((e.clientY-im.offsetTop)/im.offsetHeight*100)+'%'});
new MutationObserver(()=>{if(!lb.classList.contains('show')){im.classList.remove('zoomed');im.style.transformOrigin=''}}).observe(lb,{attributes:true,attributeFilter:['class']})})();
