/* SLIDE 1: Judul, progres cerita, dan lukisan gerbang yang bergeser */
(function(){
var progress=document.getElementById('story-progress'),fill=progress&&progress.querySelector('.story-progress__fill'),scheduled=false;
function updateProgress(){
if(!progress||!fill)return;
var max=Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)-innerHeight;
var value=max>0?Math.round(Math.min(1,Math.max(0,scrollY/max))*100):0;
fill.style.transform='scaleX('+(value/100)+')';
progress.setAttribute('aria-valuenow',String(value));
scheduled=false;
}
function scheduleProgress(){if(scheduled)return;scheduled=true;requestAnimationFrame(updateProgress)}
if(progress){addEventListener('scroll',scheduleProgress,{passive:true});addEventListener('resize',scheduleProgress);scheduleProgress()}
var go=document.getElementById('go');
var reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
var bgm=document.getElementById('bgm'),audioBtn=document.getElementById('audio-toggle'),userMuted=false;
function syncAudioUI(playing){
if(!audioBtn)return;
audioBtn.classList.toggle('is-playing',playing);
audioBtn.setAttribute('aria-pressed',playing?'true':'false');
audioBtn.setAttribute('aria-label',playing?'Hentikan musik latar':'Putar musik latar');
}
function startBgm(){
if(!bgm||userMuted||!bgm.paused)return;
bgm.volume=0.24;
var p=bgm.play();
if(p&&typeof p.then==='function')p.then(function(){syncAudioUI(true)}).catch(function(){});
else syncAudioUI(!bgm.paused);
}
if(audioBtn&&bgm){
audioBtn.addEventListener('click',function(){
if(bgm.paused){userMuted=false;startBgm()}
else{userMuted=true;bgm.pause();syncAudioUI(false)}
});
bgm.addEventListener('pause',function(){syncAudioUI(false)});
bgm.addEventListener('play',function(){syncAudioUI(true)});
}
if(go){go.onclick=function(){startBgm();window.scrollBy({top:innerHeight,behavior:reducedMotion?'auto':'smooth'})}}
var nav=document.getElementById('story-nav');
var mNav=document.getElementById('m-nav'),mNavBtn=document.getElementById('m-nav-btn'),mNavLabel=document.getElementById('m-nav-label'),mNavMenu=document.getElementById('m-nav-menu');
if(nav){
var dots=[].slice.call(nav.querySelectorAll('.story-dot'));
var targets=dots.map(function(d){return document.getElementById(d.getAttribute('data-target'))});
var mItems=[];
if(mNavMenu&&mNavBtn){
dots.forEach(function(d,i){
var item=document.createElement('button');
item.type='button';item.className='m-nav-item';item.setAttribute('role','menuitem');
item.textContent=d.getAttribute('data-label');
item.addEventListener('click',function(){
mNavMenu.hidden=true;mNavBtn.setAttribute('aria-expanded','false');
var el=targets[i];
if(el)el.scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'start'});
});
mNavMenu.appendChild(item);mItems.push(item);
});
mNavBtn.addEventListener('click',function(){
var open=mNavMenu.hidden;
mNavMenu.hidden=!open;
mNavBtn.setAttribute('aria-expanded',open?'true':'false');
});
document.addEventListener('click',function(e){
if(!mNavMenu.hidden&&!mNavBtn.contains(e.target)&&!mNavMenu.contains(e.target)){
mNavMenu.hidden=true;mNavBtn.setAttribute('aria-expanded','false');
}
});
}
dots.forEach(function(d,i){
d.addEventListener('click',function(){
var el=targets[i];
if(el)el.scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'start'});
});
});
function syncNav(){
var mid=innerHeight*0.42,cur=0;
targets.forEach(function(el,i){if(el&&el.getBoundingClientRect().top<=mid)cur=i});
dots.forEach(function(d,i){d.setAttribute('aria-current',i===cur?'true':'false')});
if(mNavLabel&&dots[cur])mNavLabel.textContent=dots[cur].getAttribute('data-label');
mItems.forEach(function(it,i){it.setAttribute('aria-current',i===cur?'true':'false')});
if(mNav)mNav.classList.toggle('is-cover',cur===0);
}
addEventListener('scroll',syncNav,{passive:true});
addEventListener('resize',syncNav);
syncNav();
}
var themeBtn=document.getElementById('theme-toggle');
if(themeBtn){
var root=document.documentElement;
var saved=localStorage.getItem('theme');
function applyTheme(t){
root.setAttribute('data-theme',t);
var dark=t==='dark';
themeBtn.setAttribute('aria-pressed',dark?'true':'false');
themeBtn.setAttribute('aria-label',dark?'Aktifkan mode terang':'Aktifkan mode gelap');
}
applyTheme(saved==='dark'?'dark':'light');
themeBtn.addEventListener('click',function(){
var next=root.getAttribute('data-theme')==='dark'?'light':'dark';
localStorage.setItem('theme',next);
applyTheme(next);
});
}
})();
