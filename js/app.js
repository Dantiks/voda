import { VodaData } from "./voda-data.js";

/** The VODA page: map, replay, station chart and alerts. App.page is its page object. */
export class App { static page = null; }
let readyOk,readyFail;const readyP=new Promise((r,f)=>{readyOk=r;readyFail=f});readyP.catch(()=>{});
const STATIONS=VodaData.STATIONS,NORM=VodaData.NORM,SNOW=VodaData.SNOW;
const API="https://flood-api.open-meteo.com/v1/flood";
const $=i=>document.getElementById(i);
const P=(lon,lat)=>[(lon-55)/25*1000,(48-lat)/12*600];
const svg=$('svg'),S=(t,a,p)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
const path=a=>{const q=a.map(p=>P(...p));let d=`M${q[0]}`;for(let i=1;i<q.length;i++){const [x0,y0]=q[i-1],[x1,y1]=q[i];d+=` Q${x0},${y0} ${(x0+x1)/2},${(y0+y1)/2}`}return d+` T${q[q.length-1]}`};
const grid=$('grid');for(let x=-1000;x<=2000;x+=40)S('line',{x1:x,y1:-600,x2:x,y2:1200},grid);for(let y=-600;y<=1200;y+=40)S('line',{x1:-1000,y1:y,x2:2000,y2:y},grid);
const rivers={"Syr Darya":[[78.2,41.6],[77,41.5],[75.825,41.425],[74.5,41.6],[73.2,41.75],[72.125,41.275],[71.2,40.9],[69.8,40.4],[68.625,40.975],[67.8,41.6],[66.6,43.4],[65.375,44.875],[63.5,45.7],[61.5,46.1]],
 "Amu Darya":[[74.5,37.2],[73,37.2],[71.425,37.575],[70.2,37.4],[68.6,37.1],[67.225,37.175],[65.375,37.675],[63.6,39.1],[61.5,41],[59.525,42.475],[59.4,44]],
 "Chu":[[76.4,42.4],[75.125,42.875],[74.2,42.9],[73,43.8],[71.8,44.6]],"Ili":[[80.5,43.7],[78.5,43.9],[77,44.3],[75.6,45.7]],
 "Zeravshan":[[70.5,39.4],[68.4,39.6],[66.775,39.775],[64.4,39.8]],"Vakhsh":[[71.5,39.2],[70.2,38.9],[69.275,38.325],[68.6,37.6],[68.3,37.15]],
 "Talas":[[73.4,42.4],[72.075,42.525],[71.3,42.9]],"Chirchik":[[70.4,41.7],[69.375,41.275],[68.9,41]],"Kara Darya":[[74.2,40.5],[73.025,40.775],[71.9,40.95]]};
const RV={};const Rg=$('rivers');for(const n in rivers){const d=path(rivers[n]);RV[n]=S('path',{d,class:'river'},Rg);S('path',{d,class:'flow'},Rg)}
RV.Naryn=RV["Syr Darya"];RV.Panj=RV["Amu Darya"];
const L=$('lakes');const lake=(lon,lat,rx,ry,rot)=>{const [x,y]=P(lon,lat);S('ellipse',{cx:x,cy:y,rx,ry,transform:`rotate(${rot||0} ${x} ${y})`,class:'lake'},L)};
lake(59.6,45.2,34,46,10);lake(77.3,42.4,32,9,-6);lake(74.6,46.4,70,9,-22);lake(72.8,41.75,9,5,0);lake(69.4,38.4,6,4,0);lake(68.1,41.2,9,5,20);lake(77.4,43.95,10,4,-10);
const G=$('glaciers');[[78.6,42],[79.8,42.1],[77.6,41.9],[75.6,41.3],[73.2,39.3],[72.3,38.9],[74.6,38.6],[71.2,39],[70.5,39.1],[80.2,42.6],[76.8,41.6]].forEach(([a,b])=>{const [x,y]=P(a,b);S('polygon',{points:`${x},${y-7} ${x+6},${y+5} ${x-6},${y+5}`,class:'glacier'},G)});
const LB=$('labels');[["Aral Sea",58.4,46.6],["Issyk-Kul",76.4,43.1],["Balkhash",73.3,47.3],["Tien Shan",78.3,41],["Pamir",72.3,37.9],["Bishkek",74.3,43.3],["Tashkent",69.1,41.75],["Dushanbe",68.4,38.75],["Almaty",76.8,43.4],["Ashgabat",58.2,37.7]].forEach(([t,a,b])=>{const [x,y]=P(a,b);S('text',{x,y,class:'label'},LB).textContent=t});
const D=$('drones');const drones=[rivers["Syr Darya"].slice(0,7),rivers["Amu Darya"].slice(0,6),rivers["Chu"]].map(r=>{const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',path(r));return {p,len:0,el:S('circle',{r:3.5,class:'drone'},D),t:Math.random()}});
D.style.opacity=0;
(function tick(){drones.forEach(d=>{if(!d.len)d.len=d.p.getTotalLength();d.t=(d.t+0.0012)%1;const pt=d.p.getPointAtLength(d.t*d.len);d.el.setAttribute('cx',pt.x);d.el.setAttribute('cy',pt.y)});requestAnimationFrame(tick)})();
const SG=$('sensors'),SN=$('snowg');

const tb=$('theme');const setT=t=>{document.documentElement.dataset.theme=t;tb.textContent=t==='dark'?'☀':'☾';try{localStorage.setItem('voda_theme',t)}catch(e){}};
setT(document.documentElement.dataset.theme||'light');tb.onclick=()=>setT(document.documentElement.dataset.theme==='dark'?'light':'dark');

document.querySelectorAll('#seg button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#seg button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const m=b.dataset.m;
 SG.style.opacity=m==='ground'?1:.4;D.style.opacity=m==='air'?1:0;SN.setAttribute('opacity',m==='orbit'?1:0);G.style.opacity=m==='orbit'?1:.85;grid.style.opacity=m==='orbit'?2:1});

let vb=[0,0,1000,600];const setVB=()=>svg.setAttribute('viewBox',vb.join(' '));
const zoom=(f,cx,cy)=>{const w=Math.min(1000,Math.max(180,vb[2]*f)),h=w*.6;if(cx==null){cx=vb[0]+vb[2]/2;cy=vb[1]+vb[3]/2}vb=[cx-(cx-vb[0])*w/vb[2],cy-(cy-vb[1])*h/vb[3],w,h];setVB()};
const toSvg=(x,y)=>{const p=svg.createSVGPoint();p.x=x;p.y=y;return p.matrixTransform(svg.getScreenCTM().inverse())};
svg.addEventListener('wheel',e=>{e.preventDefault();const p=toSvg(e.clientX,e.clientY);zoom(e.deltaY>0?1.15:1/1.15,p.x,p.y)},{passive:false});
let drag=null;svg.addEventListener('pointerdown',e=>{if(e.target.closest('.sensor'))return;drag={x:e.clientX,y:e.clientY,v:[...vb]};svg.classList.add('drag');svg.setPointerCapture(e.pointerId)});
svg.addEventListener('pointermove',e=>{if(!drag)return;const r=svg.getBoundingClientRect(),s=Math.max(drag.v[2]/r.width,drag.v[3]/r.height);vb=[drag.v[0]-(e.clientX-drag.x)*s,drag.v[1]-(e.clientY-drag.y)*s,drag.v[2],drag.v[3]];setVB()});
const end=()=>{drag=null;svg.classList.remove('drag')};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
svg.addEventListener('dblclick',e=>{const p=toSvg(e.clientX,e.clientY);zoom(1/1.6,p.x,p.y)});
$('zin').onclick=()=>zoom(1/1.4);$('zout').onclick=()=>zoom(1.4);$('zre').onclick=()=>anim([0,0,1000,600]);
const anim=to=>{const fr=[...vb],t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/650),e=1-(1-k)**3;vb=fr.map((v,i)=>v+(to[i]-v)*e);setVB();if(k<1)requestAnimationFrame(f)})(t0)};
const flyTo=s=>{const [x,y]=P(s.lon,s.lat);anim([x-210,y-126,420,252])};

const fmtD=s=>new Date(s+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
const status=p=>p<50||p>250?'bad':(p<75||p>160?'warn':'ok');
const TXT={
 KY:{low:p=>`Суу агымы нормадан төмөн: ${p}%. Сугатты алдын ала пландаңыз.`,high:p=>`Суу агымы нормадан жогору: ${p}%. Жээкке жакын болбоңуз.`},
 UZ:{low:p=>`Suv sarfi me'yordan past: ${p}%. Sug'orishni oldindan rejalashtiring.`,high:p=>`Suv sarfi me'yordan yuqori: ${p}%. Qirg'oqdan uzoq turing.`},
 TJ:{low:p=>`Ҷараёни об аз меъёр паст: ${p}%. Обёриро пешакӣ ба нақша гиред.`,high:p=>`Ҷараёни об аз меъёр баланд: ${p}%. Аз соҳил дур бошед.`},
 KZ:{low:p=>`Су ағыны нормадан төмен: ${p}%. Суаруды алдын ала жоспарлаңыз.`,high:p=>`Су ағыны нормадан жоғары: ${p}%. Жағалаудан аулақ болыңыз.`},
 TM:{low:p=>`Suw akymy kadadan pes: ${p}%. Suwaryşy öňünden meýilleşdiriň.`,high:p=>`Suw akymy kadadan ýokary: ${p}%. Kenardan daşda duruň.`},
 RU:{low:p=>`Расход воды ниже нормы: ${p}%. Спланируйте полив заранее.`,high:p=>`Расход воды выше нормы: ${p}%. Держитесь дальше от берега.`},
 EN:{low:p=>`Flow is below norm: ${p}%. Plan irrigation ahead.`,high:p=>`Flow is above norm: ${p}%. Keep away from the banks.`}
};
const LOCAL={KG:"KY",UZ:"UZ",TJ:"TJ",KZ:"KZ",TM:"TM"};
let lang='local';
$('chips').innerHTML=['local','KY','UZ','TJ','KZ','TM','RU','EN'].map(l=>`<button data-l="${l}" class="${l==='local'?'on':''}">${l==='local'?'Local':l}</button>`).join('');
const setLang=l=>{lang=l;document.querySelectorAll('#chips button').forEach(x=>x.classList.toggle('on',x.dataset.l===l));if(st.length)view()};
$('chips').onclick=e=>{const b=e.target.closest('button');if(b)setLang(b.dataset.l)};

let st=[],dates=[],di=0,sel=null;
const getJSON=u=>VodaData.getJSON(u);
async function load(){const r=await VodaData.loadRivers();st=r.stations;dates=r.dates;build()}
const at=VodaData.at;
function build(){
 $('loading').remove();
 $('f1').textContent=st.length;$('f5').textContent=fmtD(dates[dates.length-1]);
 const sl=$('slider');sl.max=dates.length-1;sl.value=di=dates.length-1;sl.oninput=()=>{stopPlay();di=+sl.value;view()};
 const tip=$('tip');
 st.forEach((s,i)=>{const [x,y]=P(s.lon,s.lat);const g=S('g',{class:'sensor',tabindex:0,role:'button','aria-label':s.river+' '+s.place},SG);s.g=g;const r=S('circle',{cx:x,cy:y,r:5,class:'r'},g);r.style.animationDelay=(i*.37)+'s';S('circle',{cx:x,cy:y,r:4.5,class:'c'},g);
  g.addEventListener('mouseenter',()=>{const v=s.v;tip.innerHTML=`<b>${s.river} · ${s.place}</b><div class="k" style="margin-top:4px">${s.id} · ${s.c} · ${fmtD(v.d)}</div><div class="row"><span>Flow</span><b>${v.q.toFixed(1)} m³/s</b></div><div class="row"><span>Norm</span><b>${v.n.toFixed(1)} m³/s</b></div><div class="row"><span>Of norm</span><b>${s.pct}%</b></div><div class="sub" style="margin-top:6px">Click to open the station</div>`;
   const b=g.getBoundingClientRect();tip.style.left=(b.right+10)+'px';tip.style.top=(b.top-20)+'px';tip.style.opacity=1;RV[s.river]&&RV[s.river].classList.add('hi')});
  g.addEventListener('mouseleave',()=>{tip.style.opacity=0;RV[s.river]&&RV[s.river].classList.remove('hi')});
  const go=()=>{select(s);flyTo(s)};g.addEventListener('click',go);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
 sel=st[1];view();readyOk();
}
function view(){
 const d=dates[di];$('tdate').textContent=fmtD(d);$('asof').textContent=(di===dates.length-1?'river flow as of ':'replay · ')+fmtD(d);
 st.forEach(s=>{s.v=at(s,d);s.pct=Math.round(s.v.q/s.v.n*100);s.stat=status(s.pct);s.g.setAttribute('class','sensor '+(s.stat==='ok'?'':s.stat)+(s===sel?' sel':''))});
 const bs=st.filter(s=>s.basin==='syr'||s.basin==='amu');const bp=Math.round(bs.reduce((a,s)=>a+s.v.q,0)/bs.reduce((a,s)=>a+s.v.n,0)*100);
 $('basin').textContent=bp+'%';$('basinbar').style.width=Math.min(bp,100)+'%';
 $('rivrows').innerHTML=st.filter(s=>s.main).map(s=>`<div class="row click" data-id="${s.id}"><span>${s.main} · ${s.place}</span><b>${s.pct}%</b></div>`).join('');
 $('f3').textContent=st.filter(s=>s.pct<75).length+' / '+st.length;
 const col={ok:'var(--ok)',warn:'var(--warn)',bad:'var(--bad)'};
 $('alerts').innerHTML=alertsFor(lang).map(x=>`<div class="alert" data-id="${x.id}"><div class="dot" style="background:${col[x.s]};box-shadow:0 0 8px ${col[x.s]}"></div><div><b>${x.title}<span class="lang">${x.language}</span></b><p>${x.place}: ${x.text}</p></div></div>`).join('');
 drawSel();
}
const byId=id=>st.find(s=>s.id===id);
function alertsFor(l){const al=[...st].sort((a,b)=>Math.abs(Math.log(b.pct/100))-Math.abs(Math.log(a.pct/100)));const seen=new Set(),out=[];
 for(const s of al){if(out.length>=4)break;if(seen.has(s.c))continue;seen.add(s.c);out.push(s)}
 return out.map(s=>{const L2=l==='local'?LOCAL[s.c]:l,low=s.pct<100;const title=s.stat==='ok'?`${s.river} within norm`:(low?`Low flow · ${s.river}`:`High flow · ${s.river}`);
  return {id:s.id,s:s.stat,title,language:L2,place:s.place,text:low?TXT[L2].low(s.pct):TXT[L2].high(s.pct)}})}
$('rivrows').onclick=$('alerts').onclick=e=>{const r=e.target.closest('[data-id]');if(!r)return;const s=byId(r.dataset.id);select(s);flyTo(s)};
function select(s){sel=s;st.forEach(x=>x.g.classList.toggle('sel',x===s));drawSel()}
function drawSel(){const s=sel;if(!s||!s.v)return;const v=s.v;
 $('selk').textContent=`Station ${s.id} · ${s.river} · ${s.place}`;$('selq').textContent=v.q.toFixed(1);
 $('sels').textContent=`river flow · ${s.pct}% of norm · ${fmtD(v.d)}`;
 const a=s.series,w=300,h=70;const mx=Math.max(...a.map(p=>Math.max(p.q,p.n)))*1.1,mn=Math.min(...a.map(p=>Math.min(p.q,p.n)))*.9;
 const X=i=>i/(a.length-1)*w,Y=q=>h-(q-mn)/(mx-mn)*h;
 const d='M'+a.map((p,i)=>X(i)+','+Y(p.q)).join(' L');$('line').setAttribute('d',d);$('area').setAttribute('d',d+` L${w},${h} L0,${h}Z`);
 $('normp').setAttribute('d','M'+a.map((p,i)=>X(i)+','+Y(p.n)).join(' L'));
 const ci=Math.max(0,a.findIndex(p=>p.d===v.d));$('cursor').setAttribute('x1',X(ci));$('cursor').setAttribute('x2',X(ci))}
$('spark').addEventListener('pointermove',e=>{if(!sel||!sel.series)return;const r=e.currentTarget.getBoundingClientRect(),k=(e.clientX-r.left)/r.width,p=sel.series[Math.round(Math.max(0,Math.min(1,k))*(sel.series.length-1))];if(!p)return;const i=dates.indexOf(p.d);if(i>=0&&i!==di){di=i;$('slider').value=i;view()}});
let snowData=null,timer=null;const stopPlay=()=>{if(timer){clearInterval(timer);timer=null;$('play').textContent='▶'}};$('play').onclick=()=>{if(!dates.length)return;if(timer){clearInterval(timer);timer=null;$('play').textContent='▶';return}
 if(di>=dates.length-1)di=0;$('play').textContent='❚❚';timer=setInterval(()=>{di++;$('slider').value=di;view();if(di>=dates.length-1){clearInterval(timer);timer=null;$('play').textContent='▶'}},120)};
async function snow(){
 try{const v=await getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${SNOW.map(s=>s[1]).join(',')}&longitude=${SNOW.map(s=>s[2]).join(',')}&current=snow_depth,temperature_2m`);
  const a=(Array.isArray(v)?v:[v]).map((r,i)=>({n:SNOW[i][0],la:SNOW[i][1],lo:SNOW[i][2],d:r.current.snow_depth*100,t:r.current.temperature_2m}));
  snowData=a;$('snow').innerHTML=Math.round(a.reduce((x,r)=>x+r.d,0)/a.length)+'<small>cm</small>';
  $('snowrows').innerHTML=a.map(r=>`<div class="row"><span>${r.n}</span><b>${Math.round(r.d)} cm · ${Math.round(r.t)}°</b></div>`).join('');
  a.forEach(r=>{const [x,y]=P(r.lo,r.la);S('circle',{cx:x,cy:y,r:10+r.d*.6,class:'snowpt'},SN);S('text',{x:x,y:y+4,'text-anchor':'middle',class:'snowlb'},SN).textContent=Math.round(r.d)+' cm'})
 }catch(e){$('snow').textContent='—'}}
load().catch(e=>{readyFail(e);$('loading').innerHTML='<span class="glass">Could not load live data — check connection</span>';console.error(e)});
snow();

// The page object: the page's own controls and the assistant's actions both use it.
const STATUS={ok:'normal',warn:'watch',bad:'alert'};
App.page={
 ready:()=>readyP,
 dates:()=>[...dates],
 getState(){
  const d=dates[di],sum=VodaData.summary(st,d);
  return {today:new Date().toISOString().slice(0,10),
   shown_date:d,shown_date_readable:VodaData.readable(d),latest_date:dates[dates.length-1],earliest_date:dates[0],
   aral_basin_pct_of_norm:sum.aral_basin_pct_of_norm,below_norm:`${sum.below_norm} of ${st.length} stations`,
   stations:sum.stations,
   selected_station:sel?sel.id:null,alert_language:lang,theme:document.documentElement.dataset.theme,
   alerts_on_page:alertsFor(lang).map(x=>({station:x.id,title:x.title,language:x.language,text:`${x.place}: ${x.text}`,status:STATUS[x.s]})),
   snow:snowData?snowData.map(r=>({place:r.n,snow_cm:Math.round(r.d),air_c:Math.round(r.t)})):'still loading',
   status_rule:'normal 75–160% of norm; watch 50–75% or 160–250%; alert under 50% or over 250%',
   sources:VodaData.SOURCES};
 },
 stationHistory(id){const s=byId(id);if(!s)return {ok:false,reason:`No station ${id}.`,field:'stationId'};
  return {ok:true,station:id,river:s.river,place:s.place,country:s.country,days:VodaData.history(s)}},
 showStation(id){const s=byId(id);if(!s)return {ok:false,reason:`No station ${id}.`,field:'stationId'};select(s);flyTo(s);
  return {ok:true,selected_station:id,river:s.river,place:s.place,flow_m3s:+s.v.q.toFixed(1),pct_of_norm:s.pct,data_date:s.v.d}},
 setDate(d){const i=dates.indexOf(d);if(i<0)return {ok:false,reason:`No data for ${d}. Pick a date from ${dates[0]} to ${dates[dates.length-1]}.`,field:'date'};
  stopPlay();di=i;$('slider').value=i;view();return {ok:true,shown_date:d,aral_basin_pct_of_norm:VodaData.summary(st,d).aral_basin_pct_of_norm}},
 setLanguage(l){if(!VodaData.LANGUAGES.includes(l))return {ok:false,reason:`Unknown language ${l}.`,field:'language'};setLang(l);
  return {ok:true,alert_language:l,alerts:alertsFor(l).map(x=>`${x.title} (${x.language}) — ${x.place}: ${x.text}`)}},
 setTheme(t){if(t!=='light'&&t!=='dark')return {ok:false,reason:'Theme is light or dark.',field:'theme'};setT(t);return {ok:true,theme:t}}
};
