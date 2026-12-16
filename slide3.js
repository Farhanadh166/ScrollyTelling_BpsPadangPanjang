/* SLIDE 3: Membaca Angka (judul, kartu percakapan, kartu data) */
(function(){var s=document.getElementById('s3'),D=[['Gempa bumi',16],['Gunung meletus',16],['Banjir',9],['Banjir bandang',9],['Angin puyuh',4],['Tanah longsor',2]],rows=document.getElementById('rows'),cap=document.getElementById('cap'),win=document.getElementById('win'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,bs=[],tm;
D.forEach(function(x,i){var li=document.createElement('li'),b=document.createElement('button'),dd='';b.type='button';b.className='rw';b.setAttribute('aria-pressed','false');
for(var j=0;j<16;j++)dd+='<i'+(j<x[1]?' class="on" style="--dl:'+(rm?0:i*110+j*28)+'ms"':'')+'></i>';
b.innerHTML='<span>'+x[0]+'</span><span class="dd">'+dd+'</span><b class="vl">'+x[1]+'</b>';
b.onclick=function(){sel(i)};li.appendChild(b);rows.appendChild(li);bs.push(b)});
function sel(i){var v=D[i][1];bs.forEach(function(b,j){b.setAttribute('aria-pressed',j===i)});
cap.innerHTML=D[i][0]+' tercatat di <span class="n" id="cn">'+(rm?v:0)+'</span> dari 16 kelurahan <span class="pct">'+Math.round(v/16*100)+'%</span>';
if(!rm){var c=document.getElementById('cn'),t0=null;requestAnimationFrame(function f(ts){t0=t0||ts;var p=Math.min((ts-t0)/(300+v*45),1);c.textContent=Math.round(p*v);if(p<1)requestAnimationFrame(f)})}}
function enter(){if(s.classList.contains('in'))return;s.classList.add('in');clearTimeout(tm);tm=setTimeout(function(){sel(2)},rm?0:1700)}
function leave(){if(!s.classList.contains('in'))return;s.classList.remove('in');clearTimeout(tm);cap.innerHTML='';bs.forEach(function(b){b.setAttribute('aria-pressed','false')})}
if(!('IntersectionObserver'in window)){enter()}else{new IntersectionObserver(function(e){var r=e[0].intersectionRatio;if(r>=.18)enter();else if(r<.04)leave()},{threshold:[0,.04,.18,.5,.8,1]}).observe(s)}})();
