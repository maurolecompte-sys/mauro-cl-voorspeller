const matches=[
{id:1,home:'Real Madrid',away:'Manchester City',h:'RMA',a:'MCI',date:'15 APR • 21:00'},
{id:2,home:'Bayern München',away:'Arsenal',h:'BAY',a:'ARS',date:'16 APR • 21:00'},
{id:3,home:'Barcelona',away:'Paris Saint-Germain',h:'BAR',a:'PSG',date:'16 APR • 21:00'},
{id:4,home:'Internazionale',away:'Liverpool',h:'INT',a:'LIV',date:'17 APR • 21:00'},
{id:5,home:'Borussia Dortmund',away:'Atlético Madrid',h:'BVB',a:'ATM',date:'18 APR • 21:00'},
{id:6,home:'Juventus',away:'AC Milan',h:'JUV',a:'MIL',date:'18 APR • 21:00'}];

const rankings=[
{name:'Max Voetbal',points:284,correct:18},{name:'Emma123',points:271,correct:17},
{name:'De Tacticus',points:263,correct:16},{name:'Mauro',points:251,correct:15},
{name:'FootyFanNL',points:238,correct:14},{name:'VoetbalKoning',points:224,correct:13}];

const playerStats={
 goals:[['Harry Kane','Bayern München',8],['Kylian Mbappé','Real Madrid',7],['Vinícius Júnior','Real Madrid',7],['Erling Haaland','Manchester City',6],['Robert Lewandowski','Barcelona',6],['Mo Salah','Liverpool',5],['Lautaro Martínez','Internazionale',5],['Bukayo Saka','Arsenal',5],['Ousmane Dembélé','Paris SG',5],['Serhou Guirassy','Dortmund',5]],
 assists:[['Vinícius Júnior','Real Madrid',7],['Bruno Fernandes','Manchester City',6],['Jamal Musiala','Bayern München',5],['Bukayo Saka','Arsenal',5],['Ousmane Dembélé','Paris SG',5],['Florian Wirtz','Bayer Leverkusen',4],['Pedri','Barcelona',4],['Mohamed Salah','Liverpool',4],['Lamine Yamal','Barcelona',4],['Khvicha Kvaratskhelia','PSG',4]],
 rating:[['R. Lewandowski','Barcelona',9.1],['Harry Kane','Bayern München',8.9],['Vinícius Júnior','Real Madrid',8.8],['L. Martínez','Internazionale',8.7],['O. Dembélé','Paris SG',8.6],['J. Musiala','Bayern München',8.5],['Mo Salah','Liverpool',8.5],['B. Saka','Arsenal',8.4],['Lamine Yamal','Barcelona',8.4],['Erling Haaland','Manchester City',8.3]]
};

const matchesEl=document.getElementById('matches');
matchesEl.innerHTML=matches.map(m=>`<article class="match"><div class="match-top"><b>CHAMPIONS LEAGUE</b><span>${m.date}</span></div><div class="match-body"><div class="club-row"><i class="mini-crest">${m.h}</i><span>${m.home}</span></div><div class="scores"><input id="h${m.id}" type="number" min="0" max="30" aria-label="${m.home}"><b>–</b><input id="a${m.id}" type="number" min="0" max="30" aria-label="${m.away}"></div><div class="club-row"><i class="mini-crest">${m.a}</i><span>${m.away}</span></div></div></article>`).join('');

document.getElementById('rankings').innerHTML=rankings.map((p,i)=>`<tr><td>${i+1}</td><td><b>${p.name}</b></td><td>${p.points}</td><td>${p.correct}</td></tr>`).join('');
document.getElementById('podium').innerHTML=[...rankings].slice(0,5).reverse().map((p,i)=>{const place=[5,4,3,2,1][i];return `<div class="podium-player"><i>${place}</i><b>${p.name}</b><span>${p.points} pnt</span></div>`}).join('');

function renderPlayers(type){const unit=type==='rating'?'':' ';document.getElementById('players').innerHTML=playerStats[type].map((p,i)=>`<article class="player-card"><div class="avatar">${p[0].split(' ').map(x=>x[0]).slice(0,2).join('')}</div><div><strong>${p[0]}</strong><small>${p[1]}</small></div><b>${p[2]}${unit}</b></article>`).join('')}
renderPlayers('goals');

document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));tab.classList.add('active');renderPlayers(tab.dataset.tab)}));

document.getElementById('save').addEventListener('click',()=>{const data=matches.map(m=>({id:m.id,home:document.getElementById('h'+m.id).value,away:document.getElementById('a'+m.id).value}));if(data.some(p=>p.home===''||p.away==='')){document.getElementById('message').textContent='Vul eerst alle uitslagen in.';return}localStorage.setItem('mauro-cl-predictions',JSON.stringify(data));document.getElementById('message').textContent='Je voorspellingen zijn opgeslagen!'});
const saved=JSON.parse(localStorage.getItem('mauro-cl-predictions')||'null');if(saved)saved.forEach(p=>{document.getElementById('h'+p.id).value=p.home;document.getElementById('a'+p.id).value=p.away});

document.getElementById('menu').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));

function countdown(){const now=new Date(),end=new Date(now);end.setHours(20,59,59,999);if(end<=now)end.setDate(end.getDate()+1);const ms=end-now,h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);document.getElementById('countdown').textContent=`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}setInterval(countdown,1000);countdown();
