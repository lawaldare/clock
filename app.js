const $=id=>document.getElementById(id);
const cities=[['Cambridge','Europe/London'],['Osogbo','Africa/Lagos'],['Newcastle','Europe/London'],['Edmonton','America/Edmonton'],['Dubai','Asia/Dubai']];
function tick(){const n=new Date(),ms=n.getMilliseconds(),s=n.getSeconds()+ms/1000,m=n.getMinutes()+s/60,h=(n.getHours()%12)+m/60;
$('sc').style.transform=`translateX(-50%) rotate(${s*6}deg)`;$('mn').style.transform=`translateX(-50%) rotate(${m*6}deg)`;$('hr').style.transform=`translateX(-50%) rotate(${h*30}deg)`;
$('time').textContent=n.toLocaleTimeString('en-GB');$('date').textContent=n.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
$('world').innerHTML=cities.map(([c,tz])=>`<div class="city"><b>${c}</b><span>${new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:tz}).format(n)}</span></div>`).join('');
requestAnimationFrame(tick)}tick();
$('toggle').onclick=()=>document.body.classList.toggle('dark');
