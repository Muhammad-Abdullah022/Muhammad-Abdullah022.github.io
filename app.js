{
const ROLES=['Oracle Consultant','PL/SQL Developer','App Developer','Web Developer'];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* theme */
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const lit=()=>{const v=isDark()?'dark':'light';if(root.dataset.lit!==v)root.dataset.lit=v};
const themeWatch=new MutationObserver(lit);themeWatch.observe(root,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',lit);lit();
const cord=$('#cord');let y0=null;
const flip=()=>{root.dataset.theme=isDark()?'light':'dark'};
const let_go=()=>{if(y0===null)return;y0=null;cord.classList.add('back');cord.style.setProperty('--pull','0px')};
cord.onpointerdown=e=>{y0=e.clientY;cord.classList.remove('back');cord.setPointerCapture(e.pointerId);cord.style.setProperty('--pull','14px')};
cord.onpointermove=e=>{if(y0!==null)cord.style.setProperty('--pull',Math.max(14,Math.min(80,e.clientY-y0))+'px')};
cord.onpointerup=cord.onpointercancel=let_go;cord.onclick=flip;

/* hero */
const cal=$('#cal');let ri=0;
cal.innerHTML=`<span class="size" aria-hidden="true">${ROLES.reduce((a,b)=>a.length>=b.length?a:b)}</span><span class="sheet"></span><span class="top"></span><span class="rings"></span>`;
const [,sheet,topS]=cal.children;sheet.textContent=topS.textContent=ROLES[0];topS.ariaHidden='true';
setInterval(()=>{if(document.hidden)return;ri=(ri+1)%ROLES.length;sheet.textContent=ROLES[ri];if(still){topS.textContent=ROLES[ri];return}topS.classList.add('go')},2800);
topS.onanimationend=()=>{topS.textContent=ROLES[ri];topS.classList.remove('go')};
const tick=()=>$('#time').textContent='Local time '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit'})+', '+new Date().toLocaleDateString('en-GB',{timeZone:'Asia/Karachi',day:'numeric',month:'short'});tick();setInterval(tick,2e4);

/* doors */
$('#hall').innerHTML=[['apps','Mobile apps','#2468b4',['Plant care','Travel','Music','Doctor booking']],['web','Web apps','#6e6480',['Hospital management','Music player','Health care']],['erp','Oracle ERP','#6fa277',['Custom forms','Database objects','RTF reports','OAF personalization']],['code','GitHub','#cf6420',['Public repositories','Final year project']]].map(([id,n,c,l])=>`<div class="slot"><button class="door" style="--c:${c}" data-go="${id}" aria-label="Open the ${n} door"><span class="hole"><span class="leaf"><span class="plate">${n}</span><span class="knob"></span></span></span></button><div class="info"><b>${n}</b><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`).join('');
const hall=$('#hall'),cover=$('#cover'),wait=ms=>new Promise(r=>setTimeout(r,ms));
hall.onclick=async e=>{const d=e.target.closest('.door');if(!d||hall.dataset.busy)return;if(still){location.hash=d.dataset.go;return}
 hall.dataset.busy=1;d.classList.add('open');await wait(520);const h=hall.getBoundingClientRect(),r=d.getBoundingClientRect();
 hall.style.transformOrigin=`${r.left-h.left+r.width/2}px ${r.top-h.top+r.height*.6}px`;hall.style.transition='transform .75s ease-in';hall.style.transform='scale(4.5)';await wait(330);cover.classList.add('on');await wait(430);
 location.hash=d.dataset.go;await wait(80);hall.style.cssText='';d.classList.remove('open');delete hall.dataset.busy;cover.classList.remove('on')};

/* router */
const rooms=['apps','web','erp','code'];
const route=()=>{const id=location.hash.slice(1)||'home',room=rooms.includes(id);$('#homeview').hidden=room;rooms.forEach(r=>$('#'+r).hidden=r!==id);$('#back').hidden=!room;cord.hidden=room;
 $$('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id));
 if(room)scrollTo({top:0,behavior:'instant'});else{const t=document.getElementById(id);if(id==='home')scrollTo({top:0});else t?.scrollIntoView()}};
addEventListener('hashchange',route);

/* story */
const yr=$('#year');yr.innerHTML='2026'.split('').map(()=>`<span>${[0,1,2,3,4,5,6,7,8,9].map(n=>`<i>${n}</i>`).join('')}</span>`).join('');
const setY=y=>[...yr.children].forEach((s,i)=>s.style.transform=`translateY(-${y[i]}em)`);setY('2026');
const es=$$('#tl .e');const onScroll=()=>{if($('#homeview').hidden)return;let c=es[0];for(const e of es)if(e.getBoundingClientRect().top<innerHeight*.5)c=e;if(!c.classList.contains('on')){es.forEach(e=>e.classList.toggle('on',e===c));setY(c.dataset.y)}};addEventListener('scroll',onScroll,{passive:true});
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText('muhammadabdullah77199@gmail.com');b.textContent='Copied'}catch{b.textContent='muhammadabdullah77199@gmail.com'}setTimeout(()=>b.textContent='Copy email address',2500)};

/* ---- small drawings ---- */
const svg=(v,b)=>`<svg viewBox="${v}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`;
const plant=(bg='#cfe0bd',c='#2f7a46')=>svg('0 0 200 260',`<path d="M0 0h200v260H0z" fill="${bg}"/><ellipse cx="104" cy="246" rx="62" ry="9" opacity=".18"/><path d="M100 190C96 140 98 100 100 60M100 170c-20-20-30-30-40-50M100 150c20-16 30-30 44-46" stroke="#24552f" stroke-width="5" fill="none"/>${[[100,62,0,1.1],[58,118,-50,.95],[146,102,48,.95],[70,74,-28,.8],[134,60,26,.8],[60,160,-78,.7],[146,152,76,.7]].map(([x,y,r,s])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 34C-36 14-30-28 0-54 30-28 36 14 0 34z" fill="${c}"/><path d="M0 34C36 14 30-28 0-54z" opacity=".2"/><path d="M0 32V-44M0 10l-16-12M0 10l16-12M0-10l-14-11M0-10l14-11" stroke="#bfe0a6" stroke-width="1.6" opacity=".7"/></g>`).join('')}<path d="M62 188h76l-9 58H71z" fill="#c9693f"/><path d="M104 188h34l-9 58h-25z" opacity=".16"/><path d="M57 180h86v15H57z" fill="#dc7d50"/>`);
const land=(k=0)=>{const p=[['#f6b26b','#fbe3b9','#c4687a','#7a3f63','#3a2448'],['#4fa9d8','#d8f0f5','#7fa9b8','#3d7788','#1f4a58'],['#e9906f','#ffd9a8','#d9a05c','#a8672f','#5e3518']][k];return svg('0 0 250 400',`<defs><linearGradient id="l${k}" x2="0" y2="1"><stop stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient></defs><path d="M0 0h250v400H0z" fill="url(#l${k})"/><circle cx="178" cy="112" r="26" fill="#fff6dc"/><path d="M0 220l50-70 34 40 46-96 44 80 30-34 46 76v200H0z" fill="${p[2]}"/><path d="M130 94l-22 46 16-6 12 10 12-12 8 4z" fill="#fff" opacity=".85"/><path d="M0 270c40-50 80-40 120-10s90 10 130-30v170H0z" fill="${p[3]}"/><path d="M0 330c60-40 110-10 150-14s70-26 100-22v106H0z" fill="${p[4]}"/><path d="M96 400c10-40 60-40 40-66 30 20 10 40 40 66z" fill="${p[1]}" opacity=".55"/>`)};
const art=k=>{const c=[['#ff5c39','#2b1140','#ffc145'],['#0f5c6e','#f2e9d0','#f26b4e'],['#e8b7c8','#5a1f46','#fff'],['#d7e26a','#23372b','#f4f0dd'],['#3557d6','#f6c9b0','#10163a'],['#e9dcc6','#c4382b','#1d1d1d']][k%6];return svg('0 0 100 100',`<path d="M0 0h100v100H0z" fill="${c[0]}"/>`+[`<circle cx="50" cy="58" r="30" fill="${c[2]}"/><path d="M0 62q25-14 50 0t50 0v38H0z" fill="${c[1]}"/><path d="M0 78q25-12 50 0t50 0" stroke="${c[0]}" stroke-width="3" fill="none"/>`,`<path d="M0 100A100 100 0 0 1 100 0v30a70 70 0 0 0-70 70z" fill="${c[1]}"/><path d="M50 100a50 50 0 0 1 50-50v50z" fill="${c[2]}"/>`,`<path d="M50 14c24 0 30 22 26 40s-14 46-26 46-22-28-26-46 2-40 26-40z" fill="${c[1]}"/><circle cx="50" cy="44" r="13" fill="${c[2]}"/>`,`<path d="M14 100V40h14v60zM36 100V18h14v82zM58 100V52h14v48zM80 100V30h14v70z" fill="${c[1]}"/>`,`<circle cx="36" cy="40" r="26" fill="${c[1]}"/><circle cx="64" cy="62" r="26" fill="${c[2]}"/>`,`<path d="M50 8l42 78H8z" fill="${c[1]}"/><circle cx="50" cy="62" r="15" fill="${c[2]}"/>`][k%6])};
const face=(k=0)=>{const [bg,sk,h,co]=[['#bfe3e6','#d79a72','#2a1d1a','#fff'],['#f6d7c3','#eab893','#5a3220','#fff'],['#d5d3ee','#a86a48','#17130f','#fff'],['#f3e2a9','#e0a57e','#3a3a3a','#4a90a4']][k%4];return svg('0 0 100 100',`<path d="M0 0h100v100H0z" fill="${bg}"/>${k%2?`<path d="M26 74c-8-50 6-62 24-62s32 12 24 62z" fill="${h}"/>`:''}<path d="M10 100c2-24 20-30 40-30s38 6 40 30z" fill="${co}"/><path d="M41 56h18v16c-4 6-14 6-18 0z" fill="${sk}"/><path d="M33 42c0-18 8-24 17-24s17 6 17 24-8 26-17 26-17-8-17-26z" fill="${sk}"/><path d="M32 40c-2-20 8-28 19-28s19 8 17 28c-4-10-8-13-12-14-8 4-18 3-24 14z" fill="${h}"/><circle cx="43" cy="43" r="1.8"/><circle cx="57" cy="43" r="1.8"/><path d="M44 54q6 5 12 0" stroke="#7a3a2a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M34 74q2 16 16 16t16-16" stroke="#3b5f75" stroke-width="3" fill="none"/>`)};
const A=(h,w,ht)=>`<div class="art" style="width:${w}em;height:${ht||w}em">${h}</div>`;
const PLAY='<path d="M6 3l15 9-15 9z"/>',PAUSE='<path d="M5 3h5v18H5zM14 3h5v18h-5z"/>';
const playB=`<button class="play" aria-label="Play or pause the demo"><svg viewBox="0 0 24 24">${PAUSE}</svg></button>`,eq='<div class="eq">'+'<i></i>'.repeat(5)+'</div>';
const ph=(st,h)=>`<div class="ph"><div class="sc" style="${st}">${h}</div></div>`;
const ico=(bg,h)=>`<svg class="ico" viewBox="0 0 52 52" aria-hidden="true"><path d="M0 0h52v52H0z" fill="${bg}"/>${h}</svg>`;
const win=(url,st,h)=>`<div class="shot"><div class="win" style="${st}"><div class="chrome"><i></i><i></i><i></i><span>${url}</span></div>${h}</div></div>`;
const side=(n,l)=>`<div class="side"><b>${n}</b>${l.map((x,i)=>`<span class="${i?'':'on'}">${x}</span>`).join('')}</div>`;
const line=(v,c)=>{const m=Math.max(...v)*1.1,p=v.map((x,i)=>[i*300/(v.length-1),100-x/m*95]);return `<svg viewBox="0 0 300 100" preserveAspectRatio="none" style="width:100%;height:9em;display:block"><path d="M${p.join('L')}L300 100L0 100z" fill="${c}" opacity=".16"/><path d="M${p.join('L')}" fill="none" stroke="${c}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>`};
const fmt=n=>n.toLocaleString('en-US',{minimumFractionDigits:2});

/* ---- mobile apps ---- */
const G='--a:#2f7a46;--s:#f5f7ec;--p:#e3ebd3',T='--a:#e2603f;--s:#fff8f0;--p:#f5e6d6;--t:#33202c',M='--a:#ffb84d;--at:#241019;--s:#241019;--t:#fff4ea;--p:#ffffff14',D='--a:#0f7c8a;--s:#fff;--p:#e4f2f3;--t:#12303a';
const apps=[
['Plant checking app','Point the camera at a leaf, find out what is wrong and get a care plan in plain words.',['Leaf scan with a health score','Watering and light reminders','History for every plant at home'],ico('#2f7a46','<path d="M26 42C8 34 10 16 26 8c16 8 18 26 0 34z" fill="#d7eeb4"/><path d="M26 44V18" stroke="#2f7a46" stroke-width="3"/>'),
 ph(G+';--t:#fff',`<div class="full">${plant('#a9c393')}</div><div class="scan"></div><div style="position:absolute;inset:17% 8% 42%;border:.25em solid #fff;border-radius:2em"></div><div style="position:relative;margin-top:auto;background:#fff;color:#17211b;border-radius:2em;padding:1.5em;display:grid;gap:.9em"><div class="fx sp"><h4 style="font-size:1.6em">Rubber plant</h4><b style="color:#2f7a46;white-space:nowrap">82% healthy</b></div><div class="bar"><i style="width:82%"></i></div><p>Dry leaf edges. The soil has been dry for about 4 days.</p><span class="cta" style="color:#fff">See care plan</span></div>`)+
 ph(G,`<div class="fx sp"><h4>My plants</h4><span class="pill on">5</span></div><div class="bx fx" style="background:#2f7a46;color:#fff">${A(plant('#5b9a6d','#1f5a33'),5,5.8)}<div><b>Water today</b><p>Rubber plant, 250 ml</p></div></div>${[['Monstera','In 2 days',70,'#e6dcc0'],['Snake plant','In 9 days',95,'#d4e0e2'],['Peace lily','Tomorrow',38,'#ead3cc'],['Basil','Tomorrow',55,'#dfe6b8']].map(x=>`<div class="fx">${A(plant(x[3]),5,5.6)}<div style="flex:1"><div class="fx sp"><b>${x[0]}</b><span class="sm">${x[1]}</span></div><div class="bar" style="margin-top:.7em"><i style="width:${x[2]}%"></i></div></div></div>`).join('')}<span class="cta">Scan a plant</span>`)],
['Travelling app','Find a place, build the trip day by day and keep the budget in view.',['Destination search with saved places','Day-by-day itinerary','Trip budget tracker'],ico('#e2603f','<path d="M8 40l12-18 7 9 6-9 12 18z" fill="#ffe3c2"/><circle cx="36" cy="14" r="5" fill="#ffe3c2"/>'),
 ph(T+';--t:#fff',`<div class="full">${land(0)}</div><div style="position:relative;margin-top:auto;display:grid;gap:1em"><h4 style="font-size:3.2em">Hunza Valley</h4><p>Five days of glaciers, apricot orchards and quiet roads.</p><div class="fx"><span class="pill" style="background:#0005">5 days</span><span class="pill" style="background:#0005">4.8 rating</span></div><span class="cta">Plan this trip</span></div>`)+
 ph(T,`<h4>Hunza, 5 days</h4><div class="fx"><span class="pill on">Day 1</span><span class="pill">Day 2</span><span class="pill">Day 3</span></div><div class="art" style="height:12em">${land(1)}</div>${[['09:00','Drive to Karimabad'],['13:30','Lunch by the river'],['16:00','Baltit Fort'],['18:45','Sunset at Eagle\'s Nest']].map(x=>`<div class="fx"><span class="sm" style="width:3.4em">${x[0]}</span><b class="bx" style="flex:1;padding:.75em 1em">${x[1]}</b></div>`).join('')}<div class="bx" style="margin-top:auto"><div class="fx sp"><b>Budget</b><span>Rs 48,000 of 80,000</span></div><div class="bar" style="margin-top:.7em"><i style="width:60%"></i></div></div>`)],
['Music app','A warm, dark player that puts the album art first. Press play on the phone.',['Now playing with queue','Playlists by mood','Recently played library'],ico('#241019','<circle cx="26" cy="26" r="16" fill="#ffb84d"/><path d="M22 18l13 8-13 8z" fill="#241019"/>'),
 ph(M,`<p style="text-align:center" class="sm">Playing from Late Drive</p><div class="art" style="height:20.4em;border-radius:2em">${art(0)}</div><div class="fx sp"><div><h4>Copper Skies</h4><p class="sm">The Night Porters</p></div>${eq}</div><div><div class="bar"><i style="width:42%"></i></div><div class="fx sp" style="margin-top:.5em"><span class="sm">1:34</span><span class="sm">3:44</span></div></div><div class="fx" style="justify-content:center;gap:2.6em"><svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" style="transform:scaleX(-1)"><path d="M3 4l12 8-12 8zM17 4h3v16h-3z"/></svg>${playB}<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor"><path d="M3 4l12 8-12 8zM17 4h3v16h-3z"/></svg></div>`)+
 ph(M,`<h4>Good evening</h4><div style="display:grid;grid-template-columns:1fr 1fr;gap:1em">${['Late Drive','Deep Focus','Sunday Rain','Gym Hour'].map((x,i)=>`<div><div class="art" style="height:8.2em">${art(i+1)}</div><b style="display:block;margin-top:.4em">${x}</b></div>`).join('')}</div><h4 style="font-size:1.5em">Recently played</h4>${[['Paper Boats','Mira Vale',5],['Blue Hour','Low Harbour',4],['Saffron','Kites',3]].map(x=>`<div class="fx">${A(art(x[2]),4)}<div><b>${x[0]}</b><p class="sm">${x[1]}</p></div></div>`).join('')}`)],
['Doctor app','Find the right doctor, pick a time and join the consultation from the phone.',['Search by specialty','Slot booking and reminders','Online consultation'],ico('#0f7c8a','<path d="M21 10h10v11h11v10H31v11H21V31H10V21h11z" fill="#fff"/>'),
 ph(D,`<p class="sm">Welcome back</p><h4>Find your doctor</h4><span class="bx sm">Search name or specialty</span><div class="fx"><span class="pill on">Heart</span><span class="pill">Skin</span><span class="pill">Child</span><span class="pill">Eye</span></div>${[['Dr. Sana Malik','Cardiologist','4.9',1],['Dr. Omar Riaz','Cardiologist','4.8',0],['Dr. Hina Shah','Heart surgeon','4.7',3]].map(x=>`<div class="bx fx">${A(face(x[3]),4.6)}<div style="flex:1"><b>${x[0]}</b><p class="sm">${x[1]}</p></div><b>${x[2]}</b></div>`).join('')}<div class="bx" style="margin-top:auto;background:#12303a;color:#fff"><b>Next visit</b><p>Dr. Sana Malik, 10:30 tomorrow</p></div>`)+
 ph(D,`<div class="art" style="height:17em;margin:-4.2em -1.6em 0;border-radius:0 0 2.4em 2.4em">${face(1)}</div><div><h4>Dr. Sana Malik</h4><p class="sm">Cardiologist, 12 years</p></div><b>Choose a day</b><div class="fx sp">${[['Mon',21],['Tue',22],['Wed',23],['Thu',24]].map((x,i)=>`<div class="bx" style="padding:.8em 1.1em;text-align:center;${i==1?'background:#0f7c8a;color:#fff':''}"><p>${x[0]}</p><b>${x[1]}</b></div>`).join('')}</div><b>Choose a time</b><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:.8em;text-align:center">${['09:30','10:00','10:30','11:00','14:00','15:30'].map((x,i)=>`<span class="pill ${i==2?'on':''}">${x}</span>`).join('')}</div><span class="cta">Book 10:30</span>`)]];

/* ---- web apps ---- */
const stat=(t,c)=>`<span class="st" style="background:${c}2b;color:${c}">${t}</span>`;
const web=[
['Hospital management','One screen for the front desk, the wards and billing, so staff stop chasing paper.',['Patient registration and records','Bed and ward occupancy','Appointments, pharmacy and billing'],'',ico('#164a5b','<path d="M10 42V18h14V10h18v32z" fill="#cfe9e6"/><path d="M30 14h6v4h4v5h-4v4h-6v-4h-4v-5h4z" fill="#d8483e"/>'),
 win('hospital.example/dashboard','--a:#1f8a86;--sb:#123c4a;--p:#eaf3f2',`<div class="app">${side('City Hospital',['Dashboard','Patients','Appointments','Wards','Pharmacy','Billing','Staff'])}<div class="main2"><div class="fx sp"><h4>Today at the hospital</h4><span>Reception, morning shift</span></div><div class="kp">${[['128','Appointments'],['36','Admitted'],['14','Beds free'],['9','In surgery']].map(x=>`<div><b>${x[0]}</b>${x[1]}</div>`).join('')}</div><div class="g2"><div><b>Patients waiting</b><table><tr><th>Name</th><th>Department</th><th>Time</th><th>Status</th></tr>${[['Ayesha Noor','Cardiology','09:40','With doctor','#1f8a86'],['Bilal Ahmed','Orthopaedics','09:55','Waiting','#b4690e'],['Maria Khan','Paediatrics','10:05','Waiting','#b4690e'],['Usman Tariq','Emergency','10:07','Urgent','#c5362b'],['Nida Farooq','Dental','10:20','Checked in','#3867a8']].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${stat(r[3],r[4])}</td></tr>`).join('')}</table></div><div style="display:grid;gap:1em;align-content:start"><b>Ward occupancy</b>${[['Medical',85],['Surgical',60],['Children',45],['Maternity',70],['ICU',90]].map(x=>`<div><div class="fx sp"><span>${x[0]}</span><b>${x[1]}%</b></div><div class="bar"><i style="width:${x[1]}%;${x[1]>88?'background:#c5362b':''}"></i></div></div>`).join('')}</div></div></div></div>`)],
['Music web','The music player, stretched out for a desk: library on the left, player along the bottom.',['Browse albums and playlists','Persistent player bar','Search across the library'],'',ico('#d7442e','<path d="M18 38V14l20-4v24" fill="none" stroke="#fff" stroke-width="4"/><circle cx="14" cy="38" r="6" fill="#fff"/><circle cx="34" cy="34" r="6" fill="#fff"/>'),
 win('music.example','--a:#ffb84d;--at:#241019;--s:#1b0d14;--t:#fff4ea;--sb:#120810;--p:#ffffff12',`<div class="app">${side('Tempo',['Home','Browse','Library','Playlists','Liked songs'])}<div class="main2"><div class="fx" style="background:#8c2f3d;border-radius:1.2em;padding:1.3em;gap:1.6em">${A(art(0),11)}<div><span>New this week</span><h4 style="font-size:3em">Copper Skies</h4><p style="margin:.4em 0 1em">The Night Porters, 11 songs</p><span class="pill on" style="font-size:1.15em">Play album</span></div></div><h4 style="font-size:1.5em">Made for tonight</h4><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:1.1em">${['Late Drive','Deep Focus','Sunday Rain','Gym Hour','Old Vinyl'].map((x,i)=>`<div><div class="art" style="height:9.4em">${art(i+1)}</div><b>${x}</b></div>`).join('')}</div></div></div><div class="fx sp" style="background:#2c1620;padding:.8em 1.6em"><div class="fx" style="width:18em">${A(art(0),4)}<div><b>Copper Skies</b><br>The Night Porters</div></div><div class="fx" style="flex:1"><span style="font-size:.8em">${playB}</span><div class="bar" style="flex:1"><i style="width:42%"></i></div><span>1:34 / 3:44</span></div><div style="width:10em;display:flex;justify-content:end">${eq}</div></div>`)],
['Health care','Symptom checker, report reader and online doctor consultations, with panels for patients, doctors and admins. My final year project.',['Reads medical reports and prescriptions','Medicine search','Built with Flutter, FastAPI, MongoDB and Gemini'],'https://github.com/Muhammad-Abdullah022/ai-smart-healthcare',ico('#2f5fc4','<path d="M26 42C4 28 10 10 20 12c4 1 6 5 6 5s2-4 6-5c10-2 16 16-6 30z" fill="#fff"/>'),
 win('healthcare.example/patient','--a:#2f5fc4;--sb:#eef2fb;--st:#1c2430;--p:#eef2fb',`<div class="app">${side('Smart Health',['Symptom check','My reports','Medicines','Doctors','Messages'])}<div class="main2"><div class="fx sp"><h4>How are you feeling today?</h4>${A(face(2),3.6)}</div><div class="g2"><div style="display:flex;flex-direction:column;gap:1em"><div class="bx" style="align-self:end;background:#2f5fc4;color:#fff;max-width:80%">I have a headache and a mild fever since last night.</div><div class="bx" style="max-width:88%">Thanks. Do you also have a stiff neck, a rash or trouble breathing?</div><div class="bx" style="align-self:end;background:#2f5fc4;color:#fff">No, none of those.</div><div class="bx" style="max-width:88%;display:grid;gap:.7em"><b>This looks like a mild viral illness</b><span>Rest, drink fluids and check your temperature. See a doctor if it lasts beyond three days.</span><span class="cta" style="margin:0">Talk to a doctor</span></div><div class="bx" style="margin-top:auto;background:#fff;border:1px solid #ccd5e6">Describe a symptom</div></div><div style="display:grid;gap:1em;align-content:start"><div class="bx"><b>Temperature this week</b>${line([98.4,98.6,98.5,98.6,99.1,100.4,100.1].map(x=>x-97.5),'#2f5fc4')}<div class="fx sp"><span>Sat</span><b>100.1 °F</b><span>Fri</span></div></div><div class="bx"><b>Blood report read</b><br>Haemoglobin 13.9 g/dL, in range</div><div class="bx fx">${A(face(1),4)}<div><b>Dr. Hina Shah</b><br>Available now</div></div></div></div></div></div>`)]];

/* ---- Oracle ---- */
const REQ=[{no:'SR-1042',pr:'TWR-07',bu:'Operating Unit A',st:'Submitted',dt:'14-DEC-2026',cur:'AED',l:[['FLR-210','Oak floor panel','SQM',120,85],['GLS-044','Glass partition','EA',8,640],['LGT-118','Recessed light','EA',60,42.5],['PNT-009','Wall paint, white','LTR',75,18]]},{no:'SR-1043',pr:'HTL-02',bu:'Operating Unit B',st:'Draft',dt:'16-DEC-2026',cur:'AED',l:[['CRP-301','Carpet tile, grey','SQM',340,36],['DOR-015','Fire door set','EA',22,910],['HDL-077','Door handle, brass','EA',44,57.5]]}];
const sum=r=>r.l.reduce((a,x)=>a+x[3]*x[4],0);
const SQL={Table:`-- Custom table in the XXCUS schema, with standard WHO columns
CREATE TABLE xxcus.xx_site_requests (
  request_id         NUMBER        NOT NULL,
  request_number     VARCHAR2(30)  NOT NULL,
  org_id             NUMBER        NOT NULL,
  project_code       VARCHAR2(25),
  status             VARCHAR2(20)  DEFAULT 'DRAFT' NOT NULL,
  created_by         NUMBER        NOT NULL,
  creation_date      DATE          NOT NULL,
  last_updated_by    NUMBER        NOT NULL,
  last_update_date   DATE          NOT NULL,
  last_update_login  NUMBER,
  CONSTRAINT xx_site_requests_pk PRIMARY KEY (request_id),
  CONSTRAINT xx_site_requests_u1 UNIQUE (request_number, org_id)
);`,View:`-- One row per request, with its operating unit and total
CREATE OR REPLACE VIEW apps.xx_site_requests_v AS
SELECT r.request_id,
       r.request_number,
       r.project_code,
       hou.name                         AS operating_unit,
       r.status,
       SUM(l.quantity * l.unit_price)   AS request_total
  FROM xxcus.xx_site_requests       r
  JOIN xxcus.xx_site_request_lines  l
    ON l.request_id = r.request_id
  JOIN hr_operating_units           hou
    ON hou.organization_id = r.org_id
 GROUP BY r.request_id, r.request_number, r.project_code,
          hou.name, r.status;`,Package:`CREATE OR REPLACE PACKAGE BODY apps.xx_site_request_pkg AS

  PROCEDURE submit_request (p_request_id IN NUMBER) IS
    l_status  xxcus.xx_site_requests.status%TYPE;
  BEGIN
    SELECT status INTO l_status
      FROM xxcus.xx_site_requests
     WHERE request_id = p_request_id
       FOR UPDATE NOWAIT;

    IF l_status <> 'DRAFT' THEN
      raise_application_error(-20001, 'Only draft requests can be submitted');
    END IF;

    UPDATE xxcus.xx_site_requests
       SET status           = 'SUBMITTED',
           last_updated_by  = fnd_global.user_id,
           last_update_date = SYSDATE
     WHERE request_id = p_request_id;
  EXCEPTION
    WHEN no_data_found THEN
      raise_application_error(-20002, 'Request not found');
  END submit_request;

END xx_site_request_pkg;
/`};
const hl=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/(--.*$)|('[^']*')|\b(CREATE|TABLE|OR|REPLACE|VIEW|PACKAGE|BODY|AS|IS|IN|SELECT|INTO|FROM|WHERE|JOIN|ON|GROUP|BY|SUM|NUMBER|VARCHAR2|DATE|NOT|NULL|DEFAULT|CONSTRAINT|PRIMARY|KEY|UNIQUE|PROCEDURE|BEGIN|END|IF|THEN|FOR|UPDATE|NOWAIT|SET|EXCEPTION|WHEN|SYSDATE|TYPE)\b/gm,(m,c,q,k)=>`<span class="${c?'c':q?'s':'k'}">${m}</span>`);
const ow=(id,h)=>`<div class="shot"><div class="win ora" id="${id}">${h}</div></div>`;
const tabs=l=>`<div class="tabs">${l.map((x,i)=>`<button aria-pressed="${!i}" data-tab="${x}">${x}</button>`).join('')}</div>`;
const oic=t=>ico('#b3271e',`<text x="26" y="33" text-anchor="middle" font-family="Arial" font-weight="700" font-size="17" fill="#fff">${t}</text>`);
const erp=[
['Custom EBS forms','Forms built to EBS standards: a master block, a detail block, required fields and totals that add themselves. Move between records in the toolbar.',['Master-detail blocks','Lists of values and validation','Registered as an EBS function'],'',oic('FMB'),ow('form','')],
['Database objects','The tables, views and packages that sit under a customisation. Switch tabs to read each one.',['Tables with WHO columns','Reporting views','PL/SQL packages with clean error handling'],'',oic('SQL'),ow('db',tabs(Object.keys(SQL))+'<pre tabindex="0"></pre><div class="menu" style="border:0;border-top:1px solid #9aa7b5"></div>')],
['RTF reports','BI Publisher layouts made in Word. See the template with its tags, then the finished document.',['RTF templates with grouped data','Totals and conditional formatting','PDF and Excel output'],'',oic('RTF'),ow('rtf',tabs(['Template','Output'])+'<div class="page"></div>')],
['OAF page personalization','Change a standard page without touching its code. Tick the boxes and watch the page follow.',['Show, hide and relabel fields','Make fields required','Site, organisation and responsibility levels'],'',oic('OAF'),ow('oaf','')]];

const card=wide=>([n,d,l,...r],i)=>{const [url,ic,m]=wide?r:['',...r];return `<article class="pc ${wide?'wide':''}" style="--i:${i}"><div class="tx">${ic}<h3>${n}</h3><p>${d}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>${url?`<a class="btn" href="${url}">View code on GitHub</a>`:''}</div>${wide?m:`<div class="phones">${m}</div>`}</article>`};
$('#apps .stack').innerHTML=apps.map(card(0)).join('');$('#web .stack').innerHTML=web.map(card(1)).join('');$('#erp .stack').innerHTML=erp.map(card(1)).join('');
$$('.ph,.win').forEach(x=>x.querySelector('.play')&&x.classList.add('playing'));
document.addEventListener('click',e=>{const b=e.target.closest('.play');if(b){const on=b.closest('.ph,.win').classList.toggle('playing');b.firstElementChild.innerHTML=on?PAUSE:PLAY}});

/* form */
let rec=0,cur=0;const form=$('#form');
const drawForm=()=>{const r=REQ[rec];form.innerHTML=`<div class="ttl">Site Material Requests (XX_SITE_REQ)</div><div class="menu"><span>File</span><span>Edit</span><span>View</span><span>Folder</span><span>Tools</span><span>Window</span><span>Help</span></div><div class="tool"><button data-n="-1">Previous record</button><button data-n="1">Next record</button></div><div class="fld">${[['Request Number',r.no,1],['Request Date',r.dt,1],['Operating Unit',r.bu,1],['Status',r.st],['Project',r.pr,1],['Currency',r.cur,1]].map(x=>`<label>${x[0]}<output class="${x[2]?'rq':''}">${x[1]}</output></label>`).join('')}</div><div class="grid"><table><tr><th>Line</th><th>Item</th><th>Description</th><th>UOM</th><th class="num">Quantity</th><th class="num">Price</th><th class="num">Amount</th></tr>${[0,1,2,3,4,5].map(i=>{const l=r.l[i];return `<tr data-l="${l?i:''}" class="${i===cur?'cur':''}">${l?`<td>${i+1}</td><td>${l[0]}</td><td>${l[1]}</td><td>${l[2]}</td><td class="num">${l[3]}</td><td class="num">${fmt(l[4])}</td><td class="num">${fmt(l[3]*l[4])}</td>`:'<td>&nbsp;</td>'+'<td></td>'.repeat(6)}</tr>`}).join('')}</table></div><div class="fx sp" style="padding:1.2em 1.4em"><div class="fx"><span class="obtn">Submit</span><span class="obtn">Print Report</span><span class="obtn">Attachments</span></div><b style="font-size:1.2em">Total ${r.cur} ${fmt(sum(r))}</b></div><div class="menu" style="margin-top:auto;border:0;border-top:1px solid #9aa7b5">Record: ${rec+1}/${REQ.length}</div>`};
form.onclick=e=>{const b=e.target.closest('[data-n]'),t=e.target.closest('[data-l]');if(b){rec=Math.max(0,Math.min(REQ.length-1,rec+ +b.dataset.n));cur=0;drawForm()}else if(t&&t.dataset.l){cur=+t.dataset.l;drawForm()}};drawForm();

/* tabs: db and rtf */
const tab=(box,show)=>{const bs=[...box.querySelectorAll('[data-tab]')],go=t=>{bs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab===t));show(t)};bs.forEach(b=>b.onclick=()=>go(b.dataset.tab));go(bs[0].dataset.tab)};
tab($('#db'),t=>{$('#db pre').innerHTML=hl(SQL[t]);$('#db .menu').textContent=t==='Package'?'XX_SITE_REQUEST_PKG, package body':t==='View'?'XX_SITE_REQUESTS_V, view':'XX_SITE_REQUESTS, table'});
tab($('#rtf'),t=>{const r=REQ[0],o=t==='Output',f=(v,g)=>o?v:`<span class="ff">${g}</span>`;$('#rtf .page').innerHTML=`<div class="fx sp" style="border-bottom:.3em solid #2f5a8c;padding-bottom:1em"><h4>Site Material Request</h4><span>Page ${f('1 of 1','PAGE')}</span></div><div class="fx sp" style="margin:1.4em 0;font-size:1.15em;align-items:start"><div>Request <b>${f(r.no,'REQUEST_NUMBER')}</b><br>Project ${f(r.pr,'PROJECT_CODE')}</div><div>Date ${f(r.dt,'REQUEST_DATE')}<br>Status ${f(r.st,'STATUS')}</div></div><table><tr style="background:#2f5a8c;color:#fff"><td>Item</td><td>Description</td><td class="num">Qty</td><td class="num">Price</td><td class="num">Amount</td></tr>${o?r.l.map(l=>`<tr><td>${l[0]}</td><td>${l[1]}</td><td class="num">${l[3]}</td><td class="num">${fmt(l[4])}</td><td class="num">${fmt(l[3]*l[4])}</td></tr>`).join(''):`<tr><td><span class="ff">for-each</span> <span class="ff">ITEM</span></td><td><span class="ff">DESCRIPTION</span></td><td class="num"><span class="ff">QTY</span></td><td class="num"><span class="ff">PRICE</span></td><td class="num"><span class="ff">AMOUNT</span> <span class="ff">end</span></td></tr>`}</table><p style="text-align:right;font-size:1.35em;margin:1em 0"><b>Total ${r.cur} ${f(fmt(sum(r)),'sum(AMOUNT)')}</b></p>${o?'<div class="fx sp" style="margin-top:4em;font-size:1.1em"><span>Requested by ________________</span><span>Approved by ________________</span></div>':'<p class="ff" style="padding:1em;margin-top:1.4em;line-height:1.7">&lt;?for-each:G_LINES?&gt;<br>&lt;?ITEM?&gt; &lt;?DESCRIPTION?&gt; &lt;?QTY?&gt;<br>&lt;?end for-each?&gt;<br>&lt;?sum(G_LINES/AMOUNT)?&gt;</p>'}`});

/* OAF */
const F=[['Supplier','Northwind Interiors',1,1],['Supplier Site','Main office',1,0],['Project Code','TWR-07',1,1],['Need-By Date','28-Dec-2026',1,0],['Buyer','Sample Buyer',0,0]],oaf=$('#oaf');
oaf.innerHTML=`<div class="ttl" style="background:#1d3f66">Personalize Page: Create Requisition</div><div class="g2" style="grid-template-columns:1.15fr 1fr;padding:1.4em;background:#fff"><div><h4 style="font-size:1.5em;margin-bottom:.6em;color:#1d3f66">Personalization structure</h4><p style="font-size:1.1em;margin-bottom:.8em">Level: Responsibility</p><table><tr style="background:#cfdcea"><th>Item</th><th>Rendered</th><th>Required</th></tr>${F.map((f,i)=>`<tr><td>${f[0]}</td>${[2,3].map(k=>`<td><input type="checkbox" id="oaf${i}${k}" data-i="${i}" data-k="${k}" aria-label="${f[0]} ${k==2?'rendered':'required'}" ${f[k]?'checked':''} style="width:1.7em;height:1.7em;accent-color:#1d3f66;margin:0"></td>`).join('')}</tr>`).join('')}</table></div><div style="background:#f1f5f9;border:1px solid #b8c6d4;padding:1.4em"><h4 style="font-size:1.5em;margin-bottom:1em;color:#1d3f66">Page preview</h4><div id="oafp" style="display:grid;gap:1.1em"></div></div></div>`;
const drawO=()=>$('#oafp').innerHTML=F.filter(f=>f[2]).map(f=>`<div style="font-size:1.12em">${f[3]?'<b style="color:#b3271e">* </b>':''}${f[0]}<div style="background:#fff;border:1px solid #8497aa;padding:.45em .7em;margin-top:.2em">${f[1]}</div></div>`).join('')||'<p>Every field is hidden.</p>';
oaf.onchange=e=>{const t=e.target;F[t.dataset.i][t.dataset.k]=t.checked;drawO()};drawO();

/* github */
$('#repo').innerHTML=[['ai-smart-healthcare','Symptom checker, report and prescription reader, medicine search and live doctor consultations. Final year project.','Dart','#4fc3d9'],['E-Commerence_App','My first e-commerce app.','Dart','#4fc3d9'],['black_movie_app','A movie app.','Dart','#4fc3d9'],['pomodoro_app','A focus timer.','Dart','#4fc3d9'],['ai-task-manager-flask','An AI task manager on Flask.','Python','#3f78b5'],['todo-web-app','A to-do list for the browser.','HTML','#dd5a35']].map(r=>`<a href="https://github.com/Muhammad-Abdullah022/${r[0]}"><b>${r[0]}</b><span>${r[1]}</span><small><i style="background:${r[3]}"></i>${r[2]}</small></a>`).join('');
route();
}
