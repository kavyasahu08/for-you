// EDIT HERE: put an image file name or link in src, and change the captions
const PHOTOS=[{"src": "photos/photo1.jpg", "text": "That side-eye says everything"}, {"src": "photos/photo2.jpg", "text": "Just us, under the gulmohar"}, {"src": "photos/photo3.jpg", "text": "Our Christmas slow dance"}, {"src": "photos/photo4.jpg", "text": "Our hands, our colours"}];
const REASONS=["youre my sweet pretty baby you deserve the world","i love you to the moon and back","im always here for you no matter what the situation is","run to me when the world gets heavy baby ill be your comfort"];
const $=s=>document.querySelector(s);
PHOTOS.forEach((p,i)=>{const f=document.createElement('figure'),d=document.createElement('div'),c=document.createElement('figcaption');
const m=new Image();m.src=p.src;m.alt=p.text;d.append(m);
c.textContent=p.text;f.append(d,c);$('#photos').append(f)});
REASONS.forEach(r=>{const b=document.createElement('button');b.className='flip';b.textContent='♡';
b.onclick=()=>{const on=b.classList.toggle('on');b.textContent=on?r:'♡';if(on)burst(6)};$('#cards').append(b)});
function drop(){const s=document.createElement('span');s.className='float';s.textContent='♥';
s.style.left=Math.random()*95+'vw';s.style.fontSize=1+Math.random()*1.5+'rem';s.style.animationDuration=5+Math.random()*5+'s';
s.onanimationend=()=>s.remove();document.body.append(s)}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function burst(n){if(!calm)for(let i=0;i<n;i++)setTimeout(drop,i*80)}
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('h1,h2,.letter,figure,.flip,.cat').forEach((el,i)=>{el.classList.add('reveal');io.observe(el)});
let lenis;if(window.Lenis&&!calm){lenis=new Lenis({lerp:.08});const raf=t=>{lenis.raf(t);requestAnimationFrame(raf)};requestAnimationFrame(raf)}
addEventListener('scroll',()=>{$('#bar').style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`},{passive:true});
$('.cat').onclick=()=>burst(20);
$('.cat').onkeydown=e=>{if(e.key==='Enter')burst(20)};
let size=1;
$('#no').onclick=e=>{size+=.25;$('#yes').style.fontSize=size+'rem';e.target.textContent=['Are you sure?','The cat disagrees','Think again'][Math.random()*3|0];if(size>2.4)e.target.hidden=true};
$('#yes').onclick=()=>{$('#q').textContent='I LOVE YOU MORE AND FOREVER JANU';$('#no').hidden=true;burst(40)};
function route(){const m=location.hash==='#memories';$('#memories').hidden=!m;$('#home').hidden=m;
document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')===(m?'#memories':'#home')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));lenis?lenis.scrollTo(0,{immediate:true,force:true}):scrollTo(0,0)}
let last=0;
addEventListener('scroll',()=>{if(calm||Date.now()-last<180)return;last=Date.now();const h=document.createElement('span');h.className='pop';h.textContent='♥';
h.style.left=Math.random()*90+'vw';h.style.top=15+Math.random()*70+'vh';h.style.fontSize=1.2+Math.random()*1.6+'rem';h.onanimationend=()=>h.remove();document.body.append(h)},{passive:true});
const heart=$('#heart'),arena=$('#arena');let score=0,timer;
const hop=()=>{heart.style.left=Math.random()*80+'%';heart.style.top=Math.random()*75+'%'};
function play(){score=0;arena.replaceChildren(heart);$('#again').hidden=true;$('#score').textContent='Catch 10 to unlock a secret.';clearInterval(timer);timer=setInterval(hop,2200)}
heart.onclick=()=>{score++;$('#score').textContent=score+' of 10 caught';burst(3);hop();if(score<10)return;
clearInterval(timer);const t=document.createElement('p');t.textContent='yayayy all of my heart is yours heheh it was always yours anyway';arena.replaceChildren(t);$('#again').hidden=false;burst(40)};
$('#again').onclick=play;play();
if(window.gsap&&!calm){gsap.from('nav a',{y:-30,opacity:0,stagger:.15,duration:1,ease:'power3.out'});
gsap.from('.cat',{scale:.6,rotation:-8,duration:1.6,ease:'elastic.out(1,.5)'});
document.querySelectorAll('figure,.flip').forEach(el=>{el.onpointermove=e=>{const r=el.getBoundingClientRect();gsap.to(el,{rotationY:((e.clientX-r.left)/r.width-.5)*12,rotationX:-((e.clientY-r.top)/r.height-.5)*12,transformPerspective:700,duration:.4})};
el.onpointerleave=()=>gsap.to(el,{rotationX:0,rotationY:0,duration:.8})})}
addEventListener('hashchange',route);route();
