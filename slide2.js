/* SLIDE 2: Percakapan Rani dan adik di pasar */
(function(){var s=document.getElementById('s2'),bs=[].slice.call(s.querySelectorAll('.bub')),ps=s.querySelectorAll('.pose'),th=[.12,.34,.56,.78],cur=-2,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function upd(){var r=s.getBoundingClientRect(),h=s.offsetHeight-innerHeight,p=h>0?Math.min(1,Math.max(0,-r.top/h)):1,n=-1;
for(var i=0;i<th.length;i++)if(p>=th[i])n=i;
if(n===cur)return;cur=n;bs.forEach(function(b,i){b.classList.toggle('on',i<=n);b.classList.toggle('cur',i===n)});var k=n<0?0:+bs[n].dataset.pose;ps.forEach(function(e,i){e.classList.toggle('on',i===k)})}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()})();
