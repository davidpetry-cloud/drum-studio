/* Drum Studio lab (lab.html): a metronome you can hear, see and feel, and a
   polyrhythm lab. Hand-written, loaded with defer. Everything it writes to
   the page comes from fixed lists or numbers, never from typed text; it
   reads no settings from the address and saves nothing. */
/* Small screens: each table cell carries its column heading as data-l. */
const labelCells=()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}};
labelCells();new MutationObserver(labelCells).observe(document.body,{childList:true,subtree:true});
/* Top bar: theme toggle and install button, matching dart/web/dom.dart
   (wireThemeToggle, wireInstall) so all three pages behave the same. */
{
const tb=document.getElementById('themeToggle'),root=document.documentElement;
const paint=()=>{const light=root.getAttribute('data-theme')==='light',l=light?'Switch to dark theme':'Switch to light theme';tb.setAttribute('aria-label',l);tb.setAttribute('title',l);tb.firstElementChild.textContent=light?'☾':'☀'};
if(tb){tb.addEventListener('click',()=>{const next=root.getAttribute('data-theme')==='light'?'dark':'light';root.setAttribute('data-theme',next);try{localStorage.setItem('ds-theme',next)}catch(e){}paint()});paint()}
const ib=document.getElementById('installApp');
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(ib&&!standalone){let offer=null;
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();offer=e;ib.hidden=false});
 ib.addEventListener('click',async()=>{const o=offer;if(!o)return;offer=null;try{o.prompt();await o.userChoice}catch(e){}ib.hidden=true});
 addEventListener('appinstalled',()=>{ib.hidden=true})}
}
{
const $=id=>document.getElementById(id);
const MARKS=[];for(let b=20;b<40;b+=2)MARKS.push(b);MARKS.push(40,42,44,46,48,50,52,54,56,58,60,63,66,69,72,76,80,84,88,92,96,100,104,108,112,116,120,126,132,138,144,152,160,168,176,184,192,200,208);for(let b=216;b<=300;b+=8)MARKS.push(b);
const WORDS=[[20,39,'Grave'],[40,59,'Largo'],[60,65,'Larghetto'],[66,75,'Adagio'],[76,107,'Andante'],[108,119,'Moderato'],[120,167,'Allegro'],[168,175,'Vivace'],[176,199,'Presto'],[200,300,'Prestissimo']];
const LV={a:'Accent',n:'Normal',g:'Ghost',m:'Mute'},ORDER=['a','n','g','m'];
const canVib=typeof navigator.vibrate==='function';
const st={bpm:96,beats:4,sub:1,psub:1,cin:1,levels:['a','n','n','n'],sound:true,light:true,vib:false,big:false,
 tr:{on:false,step:4,every:4,stop:140,hold:false,hist:[]},focusBeat:0};
let ctx=null,running=false,timer=0,frame=0,next=0,beat=0,subi=0,bar=0,counting=0,queue=[],pendingStep=false,taps=[],lit=-1;

const clamp=b=>Math.max(20,Math.min(300,Math.round(b)||20));
function say(m){const s=$('say');s.textContent='';requestAnimationFrame(()=>{s.textContent=m});$('i-sr').textContent='“'+m+'”'}

/* tempo */
/* Sound kits. Roles: a accent, n normal, g ghost, s subdivision, c count-in,
   p low pulse, q soft tick. The kits are shared with the Metronome: their
   recipes live in dart/lib/kits.dart and play through js/kits.js. In the Lab
   every hit keeps the ear-comfort filter (two low-pass stages, 24 dB an
   octave above 1.2 kHz), so bright instruments stay out of the 2 to 5 kHz
   band. Every sound is synthesised in the browser; nothing is fetched. */
const KITLIST=(window.dsKits&&Array.isArray(dsKits.list))?dsKits.list:[];
const KITS=Object.fromEntries(KITLIST.map(k=>[k.id,k.name]));
const KITNOTE=Object.fromEntries(KITLIST.map(k=>[k.id,k.note]));
let kit='soft';
(function fillKits(){const sel=$('kit');if(!KITLIST.length)return;sel.replaceChildren();const groups=new Map();
 for(const k of KITLIST){let g=groups.get(k.family);if(!g){g=document.createElement('optgroup');g.label=k.family;groups.set(k.family,g);sel.append(g)}
  const o=document.createElement('option');o.value=k.id;o.textContent=k.name;g.append(o)}
 sel.value=kit})();
const KITHELP=$('kitnote').textContent;
function showKitNote(){$('kitnote').textContent=KITHELP+(KITNOTE[kit]?' '+KITNOTE[kit]:'')}
function setBpm(b,announce){st.bpm=clamp(b);showTempo();if(announce)sayLater(st.bpm+' BPM')}
let sayT=0;function sayLater(m){clearTimeout(sayT);sayT=setTimeout(()=>say(m),600)}
function showTempo(){const b=st.bpm;if(document.activeElement!==$('bpm'))$('bpm').value=b;$('rng').value=b;$('qbpm').textContent=b;if(document.activeElement!==$('p-bpm'))$('p-bpm').value=b;if(document.activeElement!==$('s-bpm'))$('s-bpm').value=b;
 const w=WORDS.find(x=>b>=x[0]&&b<=x[1]);$('tword').textContent=w[2]+' · '+w[0]+'–'+w[1];
 const p=[...MARKS].reverse().find(m=>m<b)??20,n=MARKS.find(m=>m>b)??300;
 $('prev').textContent='‹ '+p;$('prev').setAttribute('aria-label','Previous classic mark: '+p+' BPM');$('prev').dataset.v=p;
 $('nxt').textContent=n+' ›';$('nxt').setAttribute('aria-label','Next classic mark: '+n+' BPM');$('nxt').dataset.v=n;
 flashNote();trainerText()}
for(const id of['bpm','p-bpm','s-bpm'])$(id).addEventListener('change',e=>setBpm(+e.target.value));
$('rng').addEventListener('input',e=>setBpm(+e.target.value));
for(const[id,d]of[['dn',-1],['up',1],['qdn',-1],['qup',1],['p-dn',-1],['p-up',1],['s-dn',-1],['s-up',1]])$(id).addEventListener('click',()=>setBpm(st.bpm+d,true));
$('prev').addEventListener('click',e=>setBpm(+e.currentTarget.dataset.v,true));
$('nxt').addEventListener('click',e=>setBpm(+e.currentTarget.dataset.v,true));
function tap(){const t=performance.now();taps=taps.filter(x=>t-x<2000);taps.push(t);if(taps.length>1){const iv=(taps.at(-1)-taps[0])/(taps.length-1);setBpm(60000/iv);sayLater('Tapped '+st.bpm+' BPM')}}
for(const id of['tap','p-tap'])$(id).addEventListener('click',tap);

/* rhythm */
for(let i=2;i<=9;i++)$('beats').insertAdjacentHTML('beforeend',`<option value="${i}"${i===4?' selected':''}>${i}</option>`);
$('beats').addEventListener('change',e=>{const n=+e.target.value;st.levels=Array.from({length:n},(_,i)=>st.levels[i]??(i?'n':'a'));st.beats=n;st.focusBeat=Math.min(st.focusBeat,n-1);if(beat>=n)beat=0;drawGrid();drawRing(-1);flashNote()});
$('sub').addEventListener('change',e=>{st.sub=+e.target.value;subi=0;drawTicks(-1)});
$('cin').addEventListener('change',e=>{st.cin=+e.target.value});
$('kit').addEventListener('change',async e=>{kit=KITS[e.target.value]?e.target.value:'soft';showKitNote();say('Sound kit: '+KITS[kit]+'.');
 if(running||pRun||fRun||!st.sound)return;try{ctx??=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume()}catch(err){return}
 const t=ctx.currentTime+.05;['a','n','g','n'].forEach((v,i)=>click(v,t+i*.3))});

/* ring + ticks */
function drawRing(on){const n=st.beats,R=77,c=84;let h=`<circle cx="84" cy="84" r="77" fill="none" stroke="var(--line)" stroke-width="2"/>`;
 for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n,x=c+R*Math.cos(a),y=c+R*Math.sin(a),big=i===on,r=big?9:6,lvl=st.levels[i];
  h+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${big?'var(--amber)':'var(--bg)'}" stroke="${big?'var(--amber)':'var(--muted)'}" stroke-width="2"${lvl==='m'&&!big?' stroke-dasharray="3 2"':''}/>`}
 $('ring').innerHTML=h}
function drawTicks(on){const n=st.sub>1?st.sub:0;$('ticks').innerHTML=Array.from({length:n},(_,i)=>`<i class="${i===on?'on':''}"></i>`).join('')}

/* grid */
function drawGrid(){const g=$('grid');g.innerHTML=st.levels.map((l,i)=>`<button class="cell ${l}${i===lit?' lit':''}" data-i="${i}" tabindex="${i===st.focusBeat?0:-1}" aria-label="Beat ${i+1} of ${st.beats}, ${LV[l]}"><span class="n">${i+1}</span><span class="mk"></span><span class="k">${LV[l].toUpperCase()}</span></button>`).join('');if(annOn)placeBadges()}
function setLevel(i,l){st.levels[i]=l;drawGrid();drawRing(-1);g$(i).focus();say('Beat '+(i+1)+': '+LV[l])}
const g$=i=>$('grid').querySelector(`[data-i="${i}"]`);
$('grid').addEventListener('click',e=>{const c=e.target.closest('.cell');if(!c)return;const i=+c.dataset.i;st.focusBeat=i;setLevel(i,ORDER[(ORDER.indexOf(st.levels[i])+1)%4])});
$('grid').addEventListener('keydown',e=>{const c=e.target.closest('.cell');if(!c)return;const i=+c.dataset.i,n=st.beats;let j=null;
 if(e.key==='ArrowRight')j=(i+1)%n;else if(e.key==='ArrowLeft')j=(i-1+n)%n;else if(e.key==='Home')j=0;else if(e.key==='End')j=n-1;
 const k=e.key.toLowerCase();
 if(j!==null){e.preventDefault();st.focusBeat=j;drawGrid();g$(j).focus();return}
 if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&ORDER.includes(k)){e.preventDefault();e.stopPropagation();st.focusBeat=i;setLevel(i,k)}});
$('reset').addEventListener('click',()=>{st.levels=st.levels.map((_,i)=>i?'n':'a');drawGrid();drawRing(-1);say('Accents reset')});

/* feel */
function toggle(id,key,label){$(id).addEventListener('click',()=>{if($(id).getAttribute('aria-disabled')==='true'){say('Vibration isn’t available in this browser');return}
 st[key]=!st[key];$(id).setAttribute('aria-pressed',st[key]);say(label+(st[key]?' on':' off'));if(key==='light'&&!st.light)$('light').className='light off';
 if(!st.sound&&!st.light&&!st.vib)$('i-hear').textContent='Every sense is off: the beat has nowhere to go'})}
toggle('f-sound','sound','Sound');toggle('f-light','light','Light');toggle('f-vib','vib','Vibrate');
if(!canVib){const v=$('f-vib');v.setAttribute('aria-pressed','false');v.setAttribute('aria-disabled','true');$('vibnote').hidden=false;
 $('vibnote').textContent=/iPhone|iPad/.test(navigator.userAgent)?'iPhone browsers can’t vibrate. Light carries the beat instead.':'This browser can’t vibrate. On an Android phone it can.'}
$('big').addEventListener('change',e=>{st.big=e.target.checked;flashNote()});
function flashNote(){const per=st.bpm/60,f=$('flashnote');
 f.textContent=per<=3?`Safe flash: ${per.toFixed(1)} a second, so every beat flashes.`:`Safe flash: ${per.toFixed(1)} a second is over 3, so only beat 1 fills the screen.`}

/* trainer */
function trainerText(){const t=st.tr,s=$('tr-status');
 if(!t.on){s.textContent='Off. It changes your tempo for you, so it says what it will do first.';$('tr-bar').style.setProperty('--w','0');return}
 const span=Math.max(1,t.stop-(t.hist[0]??st.bpm)),done=st.bpm-(t.hist[0]??st.bpm);$('tr-bar').style.setProperty('--w',Math.min(100,done/span*100)+'%');
 if(st.bpm>=t.stop){s.textContent=`Reached ${t.stop} BPM. It stays here.`;return}
 if(t.hold){s.textContent=`Held at ${st.bpm} BPM. Press Hold tempo again to carry on.`;return}
 const left=running?t.every-(bar%t.every):t.every;
 s.textContent=`${st.bpm} → ${t.stop} BPM · next +${Math.min(t.step,t.stop-st.bpm)} in ${left} bar${left===1?'':'s'}`}
$('tr-on').addEventListener('change',e=>{st.tr.on=e.target.checked;st.tr.hist=[];$('undo').disabled=true;trainerText();say('Speed trainer '+(st.tr.on?'on':'off'))});
for(const[id,k]of[['tr-step','step'],['tr-every','every'],['tr-stop','stop']])$(id).addEventListener('change',e=>{st.tr[k]=Math.max(1,+e.target.value||1);trainerText()});
$('hold').addEventListener('click',()=>{st.tr.hold=!st.tr.hold;$('hold').setAttribute('aria-pressed',st.tr.hold);trainerText();say(st.tr.hold?'Holding at '+st.bpm+' BPM':'Trainer carrying on')});
$('undo').addEventListener('click',()=>{const p=st.tr.hist.pop();if(p!=null){setBpm(p);say('Back to '+p+' BPM')}$('undo').disabled=!st.tr.hist.length});
function trainerBar(){const t=st.tr;if(!t.on||t.hold||st.bpm>=t.stop||bar===0||bar%t.every)return;
 t.hist.push(st.bpm);
 const nb=Math.min(t.stop,st.bpm+t.step);st.bpm=nb;pendingStep=true;$('undo').disabled=false;showTempo();say(`Tempo up to ${nb}.`+(nb<t.stop?` Next step in ${t.every} bars.`:' That’s your stop.'))}

/* audio */
function click(v,t){if(window.dsKits&&KITS[kit])dsKits.play(ctx,ctx.destination,kit,v,t)}
/* Phrase-builder strokes: a fixed table from js/kits.js, each a single lowercase letter that is never a level letter */
const STROKES=(window.dsKits&&Array.isArray(dsKits.strokes))?dsKits.strokes.filter(x=>/^[a-z]$/.test(x.letter)&&!'xg'.includes(x.letter)):[];
const STK=Object.fromEntries(STROKES.map(x=>[x.letter,x]));
function strike(ins,v,t){if(ins&&STK[ins])dsKits.stroke(ctx,ctx.destination,ins,v,t);else click(v,t)}
function makeClick(){if(counting)return{v:'c',beat,sub:0,count:true};if(subi===0){const l=st.levels[beat];return{v:l,beat,sub:0}}return{v:st.levels[beat]==='m'?'m':'s',beat,sub:subi}}
function advance(){const spb=60/st.bpm;
 if(counting){next+=spb;beat++;if(beat>=st.beats){beat=0;counting=0}return}
 next+=spb/st.sub;subi++;if(subi>=st.sub){subi=0;beat++;if(beat>=st.beats){beat=0;bar++;trainerBar()}}}
function schedule(){while(next<ctx.currentTime+.12){const c=makeClick();c.t=next;c.bar=bar;
 if(st.sound&&c.v!=='m')click(c.v,next);queue.push(c);advance()}}
function draw(){if(!running)return;let due=null,last=null;while(queue.length&&queue[0].t<=ctx.currentTime){last=queue.shift();if(last.sub===0)due=last}
 if(due)show(due);if(last)drawTicks(last.count?-1:last.sub);frame=requestAnimationFrame(draw)}
function show(c){const L=$('light');lit=c.count?-1:c.beat;
 for(const el of $('grid').children)el.classList.toggle('lit',+el.dataset.i===lit);
 drawRing(c.beat);
 const name=c.count?'Count-in':LV[c.v];
 $('pos').textContent=c.count?`COUNT-IN · ${c.beat+1}\u00a0OF\u00a0${st.beats}`:`BAR\u00a0${c.bar+1} · BEAT\u00a0${c.beat+1}\u00a0OF\u00a0${st.beats}`;
 const tag=$('lvtag');tag.hidden=false;tag.textContent=name;
 L.className='light '+(st.light?c.v:'off');
 $('i-hear').textContent=!st.sound?'Sound off':c.v==='m'?'Silence (rest)':(kit==='soft'||!KITS[kit]?'':KITS[kit]+': ')+{a:'Accent, loudest',n:'Normal',g:'Ghost, quiet',c:'Count-in'}[c.v];
 const allowed=st.bpm/60<=3||c.beat===0;
 $('i-see').textContent=!st.light?'Light off':({a:'Full light, dot fills',n:'Smaller solid light',g:'Outlined light',m:'Dashed outline, dot steps',c:'Teal count-in light'}[c.v])+(st.big&&c.v!=='m'?(allowed?' + screen flash':' (screen flash skipped: over 3 a second)'):'');
 if(st.light&&st.big&&c.v!=='m'&&allowed){const w=$('wash');w.classList.add('on');setTimeout(()=>w.classList.remove('on'),90)}
 let pat=null;if(c.count)pat=[20,40,20];else pat={a:50,n:25,g:10,m:null}[c.v];if(pendingStep&&c.beat===0&&!c.count){pat=80;pendingStep=false}
 if(st.vib&&canVib&&pat){navigator.vibrate(pat);$('i-feel').textContent=Array.isArray(pat)?'Double pulse':pat+' ms buzz'}else $('i-feel').textContent=!canVib?'No vibration in this browser':!st.vib?'Vibrate off':'Nothing (rest)';
 if(c.beat===0&&!c.count)trainerText()}
async function start(){if(pRun)pStop(true);if(sRun)sStop(true);if(fRun)fStop(true);try{ctx??=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume()}catch(e){say('Sound couldn’t start in this browser');}
 if(!ctx)return;running=true;queue=[];beat=0;subi=0;bar=0;counting=st.cin?st.beats:0;next=ctx.currentTime+.08;
 timer=setInterval(schedule,25);schedule();frame=requestAnimationFrame(draw);
 for(const b of[$('start')]){b.textContent='Stop';b.setAttribute('aria-pressed','true')}
 say((st.cin?'Counting in 1 bar, then ':'Playing at ')+st.bpm+' BPM, '+st.beats+' beats.')}
function stop(){running=false;clearInterval(timer);cancelAnimationFrame(frame);queue=[];lit=-1;drawGrid();drawRing(-1);drawTicks(-1);
 $('light').className='light';$('pos').textContent='Not playing';$('lvtag').hidden=true;$('start').textContent='Start';$('start').setAttribute('aria-pressed','false');
 $('i-hear').textContent='Silence';$('i-see').textContent='Light at rest';$('i-feel').textContent='Nothing';say('Stopped at '+st.bpm+' BPM.')}
$('start').addEventListener('click',()=>running?stop():start());
function where(){say(running?$('pos').textContent.replace('COUNT-IN','Counting in').replace('BAR','Bar').replace('· BEAT','beat').replace(/\u00a0/g,' ').replace(' OF ',' of ').replace(' · ',', ')+', '+st.bpm+' BPM.':`Not playing. ${st.bpm} BPM, ${st.beats} beats.`)}
$('where').addEventListener('click',where);

/* keys */
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target,typing=t.matches('input[type=number],input[type=text],select'),onCtl=t.matches('button,input,select,a,summary');
 if(e.key===' '&&!onCtl){e.preventDefault();running?stop():start()}
 else if(e.key==='ArrowUp'&&!typing&&!t.matches('input[type=range]')){e.preventDefault();setBpm(st.bpm+1,true)}
 else if(e.key==='ArrowDown'&&!typing&&!t.matches('input[type=range]')){e.preventDefault();setBpm(st.bpm-1,true)}
 else if((e.key==='t'||e.key==='T')&&!typing&&!e.repeat)tap();
 else if((e.key==='w'||e.key==='W')&&!typing&&!e.repeat)where()});


/* polyrhythm lab: events built from numbers only, drawn with DOM calls, never from typed text */
let pRun=false,pEv=[],pCyc=0,pI=0,pT=0,pTimer=0,pFrame=0,pQ=[],pNext=null,pLastBuzz=0,pOn=null,pInfo={};
const NS='http://www.w3.org/2000/svg';
function svgEl(n,a){const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function frac(p,q){const d=gcd(p,q);p/=d;q/=d;if(q===1)return String(p);const w=Math.floor(p/q),r=p%q;return(w?w+' and ':'')+r+'/'+q}
/* Blocks: q steady quarters against c counter notes; fc = the first number counts the counter-rhythm */
const BI={'2:3':{q:2,c:3,fc:0,d:'2 quarters against 3 quarter-note triplets'},'3:2':{q:2,c:3,fc:1,d:'3 quarter-note triplets against 2 quarters'},
 '3:4':{q:3,c:4,fc:0,d:'3 quarters against 4 dotted eighths'},'4:3':{q:3,c:4,fc:1,d:'4 dotted eighths against 3 quarters'},
 '4:3h':{q:4,c:3,fc:0,d:'4 quarters against 3 half-note triplets'},'3h:4':{q:4,c:3,fc:1,d:'3 half-note triplets against 4 quarters'},
 '3:2d':{q:3,c:2,fc:0,d:'3 quarters against 2 dotted quarters'},'2d:3':{q:3,c:2,fc:1,d:'2 dotted quarters against 3 quarters'}};
/* Music notation for the chain, drawn as plain SVG shapes under the dots (no font, no library).
   Kinds: t quarter-note triplets, e dotted eighths, h half-note triplets, d dotted quarters. */
const NK={'2:3':'t','3:2':'t','3:4':'e','4:3':'e','4:3h':'h','3h:4':'h','3:2d':'d','2d:3':'d'};
let pX=null;
function pNotes(g,beats,ev,x){const sv=$('p-notes');sv.replaceChildren();const W=344,X0=8,TOP=44,BOT=70;
 const at=new Map(ev.map(e=>[Math.round(e.u*1e6),e.id]));const add=(n,a,p)=>{const e=svgEl(n,a);(p||sv).append(e);return e};
 add('line',{class:'nl',x1:1,x2:X0+W,y1:TOP,y2:TOP});add('line',{class:'nl lb',x1:1,x2:X0+W,y1:BOT,y2:BOT});
 const note=(u,y,up,kind)=>{const cx=x(u),id=at.get(Math.round(u*1e6)),gr=add('g',id==null?{class:'nn'}:{class:'nn','data-e':id});
  add('ellipse',{class:'nh'+(kind==='h'?' o':''),cx,cy:y,rx:5.2,ry:3.9,transform:`rotate(-20 ${cx} ${y})`},gr);
  const sx=up?cx+4.8:cx-4.8,y2=up?y-24:y+24;add('line',{class:'ns',x1:sx,x2:sx,y1:y,y2},gr);
  if(kind==='e')add('path',{class:'nf',d:up?`M${sx} ${y2} q1 9 9 13`:`M${sx} ${y2} q1 -9 9 -13`},gr);
  if(kind==='e'||kind==='d')add('circle',{class:'nd',cx:cx+9.5,cy:y-3,r:1.7},gr)};
 let off=0;
 g.forEach((blk,k)=>{const b=BI[blk[2]],kind=NK[blk[2]],qTop=!b.fc,qy=qTop?TOP:BOT,cy=qTop?BOT:TOP;
  add('line',{class:'bar',x1:x(off)-13,x2:x(off)-13,y1:TOP-8,y2:BOT+8});
  for(let i=0;i<b.q;i++)note(off+i,qy,qTop,'q');
  const xs=[];for(let j=0;j<b.c;j++){const u=off+j*b.q/b.c;xs.push(x(u));note(u,cy,!qTop,kind)}
  if(kind==='t'||kind==='h'){const up=!qTop,yy=up?TOP-34:BOT+34,e=up?5:-5,x1=xs[0]-6,x2=xs[xs.length-1]+(up?10:2),m=(x1+x2)/2;
   add('path',{class:'nb',d:`M${x1} ${yy+e} V${yy} H${m-8} M${m+8} ${yy} H${x2} V${yy+e}`});
   const t=add('text',{class:'nt',x:m,y:yy+4,'text-anchor':'middle'});t.textContent='3'}
  off+=b.q});
 add('line',{class:'bar end',x1:X0+W-1,x2:X0+W-1,y1:TOP-8,y2:BOT+8});add('line',{class:'bar',x1:X0+W-5,x2:X0+W-5,y1:TOP-8,y2:BOT+8})}
function pMode(){return document.querySelector('input[name=pmode]:checked').value}
function parseGroups(s){const parts=s.split('+').map(x=>x.trim()).filter(Boolean);
 if(!parts.length)return{err:'Add at least one block, like 3:4.'};
 if(parts.length>8)return{err:'Use up to 8 blocks.'};
 const g=[];for(let k=0;k<parts.length;k++){const m=/^(\d{1,2})([hd]?)\s*[:\/]\s*(\d{1,2})([hd]?)$/i.exec(parts[k]);
  if(!m)return{err:`Block ${k+1} needs two numbers, like 2:3.`};const n=+m[1],b=+m[3],tok=`${n}${m[2].toLowerCase()}:${b}${m[4].toLowerCase()}`;
  if(!BI[tok])return{err:`Block ${k+1} isn't one of 2:3, 3:2, 3:4, 4:3, 4:3h, 3h:4, 3:2d or 2d:3.`};g.push([n,b,tok])}
 return{g}}
function intIn(id,lo,hi,d){const v=Math.round(+$(id).value);return Number.isFinite(v)&&v>=lo&&v<=hi?v:d}
function pBuild(){const viz=$('p-viz');viz.replaceChildren();const desc=$('p-desc');desc.replaceChildren();
 const W=344,X0=8;let ev=[],cyc=0,info={};
 if(pMode()==='linear'){const r=parseGroups($('p-groups').value),inp=$('p-groups');
  $('p-err').hidden=!r.err;$('p-err').textContent=r.err?'Check: '+r.err:'';inp.setAttribute('aria-invalid',!!r.err);
  if(r.err){$('p-sum').textContent='Fix the chain to see the pattern.';$('p-notewrap').hidden=true;return false}
  const KQ=blk=>[BI[blk[2]].q,BI[blk[2]].c];const beats=r.g.reduce((a,b)=>a+KQ(b)[0],0),counts=r.g.reduce((a,b)=>a+KQ(b)[1],0),sumN=r.g.reduce((a,[n])=>a+n,0),sumM=r.g.reduce((a,[,m])=>a+m,0),quarters=$('p-pulse').checked;cyc=beats;
  let off=0;const spans=[];
  r.g.forEach((blk,k)=>{const[n,m]=KQ(blk);for(let w=0;w<n*m;w++){const isB=w%m===0,isC=w%n===0;if(!isB&&!isC)continue;const both=isB&&isC;
    if(!both&&isB&&!quarters)continue;const u=off+w/m;
    const first=BI[blk[2]].fc?isC:isB; /* first number: top amber lane, E. second number: bottom green lane, low A */
    ev.push({u,b:u,v:both?'a':first?'n':'p',lane:both?'both':first?'top':'beat',start:w===0,g:k,n,m,i:isB?w/m:-1,j:isC?w/n:-1})}
   const li=document.createElement('li');
   li.textContent=`Block ${k+1} (${blk[2]}): ${BI[blk[2]].d}, starting on beat ${off+1}.`;desc.append(li);
   spans.push([off,n]);off+=n});
  info={text:r.g.map(([n,m])=>n+' against '+m).join(', then ')+`: ${sumN} against ${sumM}, on ${beats} steady quarter notes`,groups:r.g.length};
  $('p-sum').textContent=`${sumN} against ${sumM}: tempo held by the ${beats} quarter notes, every block’s 1 on a beat`;
  /* Room for bar lines: a lead-in, a gap at every block's 1 and a tail, wider when notes are close together.
     The dots and the notation share this spacing, so they stay lined up. */
  const nb=r.g.length,L=17,S0=(W-L-15*(nb-1)-10)/beats,G=Math.max(15,31-.67*S0),T=Math.max(10,24-.67*S0),S=(W-L-T-G*(nb-1))/beats;
  const bk=u=>{let k=0;for(let i=1;i<nb;i++)if(u>=spans[i][0]-1e-9)k=i;return k};
  const x=u=>X0+L+S*u+G*bk(u);pX=x;
  r.g.forEach(([n,m,tok],k)=>{const[o,w]=spans[k];viz.append(svgEl('rect',{class:'gbg'+(k%2?' alt':''),x:x(o)-6,y:18,width:S*w+12,height:62,rx:6}));
   const t=svgEl('text',{class:'vt',x:x(o)-3,y:13});t.textContent=tok;viz.append(t)});
  [['Counter',36],['Quarters',68]].forEach(([l,y])=>{viz.append(svgEl('line',{class:'ln',x1:X0,x2:X0+W,y1:y,y2:y}))});
  const starts=new Set(spans.map(([o])=>o));
  for(let q=0;q<=beats;q++){const one=starts.has(q)||q===beats;viz.append(svgEl('line',{class:'tk'+(one?' one':''),x1:x(q),x2:x(q),y1:one?16:76,y2:82}));
   if(q<beats){const t=svgEl('text',{class:'vt',x:x(q)+2,y:93});t.textContent=q+1;viz.append(t)}}
  ev.sort((a,b)=>a.b-b.b);ev.forEach((e,id)=>{e.id=id;
   if(e.lane!=='beat')viz.append(svgEl('circle',{class:'pd'+(e.start?' st':''),cx:x(e.u),cy:36,r:e.start?7:5,'data-e':id}));
   if(e.lane!=='top')viz.append(svgEl('circle',{class:'pd lb'+(e.start?' st':''),cx:x(e.u),cy:68,r:e.start?7:5,'data-e':id}))});
  $('p-notewrap').hidden=false;pNotes(r.g,beats,ev,x)
 }else{$('p-notewrap').hidden=true;pX=null;const A=intIn('p-a',2,9,3),B=intIn('p-b',2,9,2),N=A*B,g=gcd(A,B);cyc=B;
  for(let u=0;u<N;u++){const top=u%B===0,beat=u%A===0;if(!top&&!beat)continue;
   ev.push({u,b:u/A,v:top&&beat?'a':top?'n':'p',lane:top&&beat?'both':top?'top':'beat',start:top&&beat,i:top?u/B:-1,j:beat?u/A:-1})}
  info={text:`${A} against ${B}`,A,B};
  $('p-sum').textContent=`${A} against ${B}: ${A+B-g} sounds in ${B} beats`;
  [[`Top voice: ${A} notes, one every ${frac(B,A)} ${frac(B,A)==='1'?'beat':'beats'}.`],[`Beat: ${B} even beats.`],[`They land together ${g===1?'once, on beat 1':g+' times'} per cycle, heard as one high A.`]].forEach(([t])=>{const li=document.createElement('li');li.textContent=t;desc.append(li)});
  const x=u=>X0+W*u/N;
  [['Top',30],['Beat',66]].forEach(([l,y])=>{viz.append(svgEl('line',{class:'ln',x1:X0,x2:X0+W,y1:y,y2:y}));const t=svgEl('text',{class:'vt',x:X0,y:y-12});t.textContent=l;viz.append(t)});
  ev.forEach((e,id)=>{e.id=id;if(e.lane!=='beat')viz.append(svgEl('circle',{class:'pd'+(e.start?' st':''),cx:x(e.u),cy:30,r:e.start?7:5,'data-e':id}));
   if(e.lane!=='top')viz.append(svgEl('circle',{class:'pd lb'+(e.start?' st':''),cx:x(e.u),cy:66,r:e.start?7:5,'data-e':id}))})}
 pSubs(ev,cyc,viz,W,X0);
 if(pRun)pNext={ev,cyc,info};else{pEv=ev;pCyc=cyc;pInfo=info}
 return true}
/* subdivision: soft ticks between the quarters, left out where a pattern note already sounds */
const SUBN={2:'eighths',3:'triplets',4:'16ths'};
function pSubs(ev,cyc,viz,W,X0){const s=st.psub;if(s<2)return;const y=pMode()==='linear'?68:66;let n=0;
 for(let q=0;q<cyc;q++)for(let k=1;k<s;k++){const b=q+k/s;if(ev.some(e=>Math.abs(e.b-b)<1e-6))continue;ev.push({b,v:'q',pulse:true,lane:'sub'});n++;
  const x=pX?pX(b):X0+W*b/cyc;viz.append(svgEl('line',{class:'sb',x1:x,x2:x,y1:y-6,y2:y+6}))}
 ev.sort((a,c)=>a.b-c.b);
 const li=document.createElement('li');li.textContent=`Subdivision: each quarter split into ${SUBN[s]}, ${n} soft ticks a cycle. Ticks that would land on a pattern note are left out.`;$('p-desc').append(li)}
function pMinGap(ev,cyc){let m=Infinity;for(let k=0;k<ev.length;k++){const nb=k+1<ev.length?ev[k+1].b:cyc+ev[0].b;m=Math.min(m,nb-ev[k].b)}return m*60/st.bpm}
function pSched(){while(pT<ctx.currentTime+.12){const e=pEv[pI];if(st.sound)click(e.v,pT);pQ.push({t:pT,e});
  const nb=pI+1<pEv.length?pEv[pI+1].b:pCyc+pEv[0].b,gap=(nb-e.b)*60/st.bpm;
  if(gap<.04){pStop(true);say('Too many notes for this tempo, so the pattern stopped. Slow the tempo, use fewer notes or a lighter subdivision.');return}
  pT+=gap;pI++;if(pI>=pEv.length){pI=0;if(pNext){pEv=pNext.ev;pCyc=pNext.cyc;pInfo=pNext.info;pNext=null}}}}
const pLit=id=>document.querySelectorAll(`#p-viz [data-e="${id}"],#p-notes [data-e="${id}"]`);
function pLight(id){if(pOn!==null)for(const c of pLit(pOn))c.classList.remove('on');pOn=null;
 if(id===null||!st.light)return;for(const c of pLit(id))c.classList.add('on');pOn=id}
function pDraw(){if(!pRun)return;let last=null;
 while(pQ.length&&pQ[0].t<=ctx.currentTime){const e=pQ.shift().e;
  if(e.start&&st.vib&&canVib&&ctx.currentTime-pLastBuzz>.25){navigator.vibrate(30);pLastBuzz=ctx.currentTime}
  if(!e.pulse)last=e}
 if(last){pLight(last.id);$('p-pos').textContent=last.g!==undefined?(last.i>=0?`BLOCK ${last.g+1} · BEAT ${last.i+1} OF ${last.n}`:`BLOCK ${last.g+1} · COUNTER ${last.j+1} OF ${last.m}`):({both:'BOTH TOGETHER',top:'TOP VOICE',beat:'BEAT'})[last.lane]}
 pFrame=requestAnimationFrame(pDraw)}
async function pStart(){if(!pBuild())return say('Fix the chain first.');
 if(pMinGap(pEv,pCyc)<.04)return say('Too many notes for this tempo. Slow the tempo, use fewer notes or a lighter subdivision.');
 if(running)stop();if(fRun)fStop(true);if(sRun)sStop(true);try{ctx??=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume()}catch(e){say('Sound couldn’t start in this browser');return}
 pRun=true;pI=0;pQ=[];pNext=null;pT=ctx.currentTime+.08;pTimer=setInterval(pSched,25);pSched();pFrame=requestAnimationFrame(pDraw);
 const b=$('p-play');b.textContent='Stop pattern';b.setAttribute('aria-pressed','true');
 say(`Playing ${pInfo.text}, at ${st.bpm} BPM${st.psub>1?', with '+SUBN[st.psub]:''}, looping.`)}
function pStop(quiet){pRun=false;clearInterval(pTimer);cancelAnimationFrame(pFrame);pQ=[];pLight(null);
 if(pNext){pEv=pNext.ev;pCyc=pNext.cyc;pInfo=pNext.info;pNext=null}
 $('p-pos').textContent='Not playing';const b=$('p-play');b.textContent='Play pattern';b.setAttribute('aria-pressed','false');if(!quiet)say('Pattern stopped.')}
$('p-play').addEventListener('click',()=>pRun?pStop():pStart());
for(const r of document.querySelectorAll('input[name=pmode]'))r.addEventListener('change',()=>{const lin=pMode()==='linear';$('p-linear').hidden=!lin;$('p-layer').hidden=lin;pBuild();say(lin?'Linear chain':'Layered')});
$('p-groups').addEventListener('input',()=>pBuild());
for(const id of['p-pulse','p-a','p-b'])$(id).addEventListener('change',()=>pBuild());
$('p-sub').addEventListener('change',e=>{st.psub=+e.target.value;pBuild();say(st.psub>1?'Subdividing the quarters into '+SUBN[st.psub]+'.':'No subdivision.')});
for(const b of document.querySelectorAll('.presets .chip'))b.addEventListener('click',()=>{$('p-groups').value=b.dataset.p;pBuild();say('Pattern set to '+pCur().text+'.')});

const pCur=()=>pNext?pNext.info:pInfo;
function pSet(v,msg){$('p-groups').value=v;pBuild();say(msg())}
for(const b of document.querySelectorAll('.blocks .chip'))b.addEventListener('click',()=>{const cur=parseGroups($('p-groups').value);const list=cur.g?cur.g.map(b=>b[2]):[];
 if(list.length>=8)return say('The chain is full at 8 blocks.');list.push(b.dataset.add);pSet(list.join(' + '),()=>`Added ${b.dataset.add}: ${BI[b.dataset.add].d}. ${pCur().text}.`)});
$('p-undo').addEventListener('click',()=>{const cur=parseGroups($('p-groups').value);if(!cur.g||cur.g.length<2)return say('One block is the minimum.');cur.g.pop();pSet(cur.g.map(b=>b[2]).join(' + '),()=>'Removed the last block. '+pCur().text+'.')});
$('p-clear').addEventListener('click',()=>pSet('3:4',()=>'Chain cleared to one 3:4 block.'));
pBuild();

/* phrase builder: cells are levels from a fixed list, the code is parsed strictly, nothing is saved */
let fRun=false,fI=0,fT=0,fTimer=0,fFrame=0,fQ=[],fLit=-1,fBuzz=0;
const f={bars:0,beats:0,sub:0,cells:[],inst:[],off:new Set(),focus:0,mode:'level',brush:''};
const SYL={1:[''],2:['','&'],3:['','trip','let'],4:['','e','&','a']};
const SYLN={'':'beat','&':'and',e:'e',a:'a',trip:'trip',let:'let'};
const CH={a:'A',n:'x',g:'g',m:'-'},FROM={A:'a',x:'n',X:'n',g:'g',G:'g','-':'m'};
const TPL=[
 {name:'Quarters, accent on 1',code:'A x x x'},
 {name:'Offbeat eighths',code:'-x -x -x -x'},
 {name:'8th + two 16ths',code:'x-xx x-xx x-xx x-xx'},
 {name:'Two 16ths + 8th',code:'xxx- xxx- xxx- xxx-'},
 {name:'Tresillo',code:'x--x --x-',src:0},
 {name:'Son clave 3-2',code:'x--x --x- --x- x---',src:0},
 {name:'Son clave 2-3',code:'--x- x--- x--x --x-',src:0},
 {name:'Rumba clave 3-2',code:'x--x ---x --x- x---',src:0},
 {name:'Tumbao (congas)',code:'ghgpAsgp ghgpxoxo ghgpAsgp ghgpxoxo',src:1}];
const SRC=[{t:'Clave (rhythm), Wikipedia: son clave on 1, 1a, 2&, 3&, 4; rumba clave on 1, 1a, 2a, 3&, 4; tresillo is the first three strokes of son clave; 2-3 swaps the halves. It cites Peñalosa, The Clave Matrix (2009), and notes some debate over writing rumba clave in 4/4.',h:'https://en.wikipedia.org/wiki/Clave_(rhythm)'},
 {t:'Conga, Wikipedia: the basic tumbao over 1 e & a 2 e & a is heel, tip, slap, tip, heel, tip, open, open (citing Mauleón, Salsa Guidebook, 1993). The article calls heel and tip touch tones, made by just touching the head, so the template plays them as ghost notes. It also names the open, slap and bass tones.',h:'https://en.wikipedia.org/wiki/Conga'},
 {t:'Tabla, Wikipedia: Na is struck on the dayan, Ge (Ghe) is the resonant bayan stroke, Ka is the bayan’s flat, non-resonant stroke, and Dha is Na with Ge together. The strokes here are synthesised approximations.',h:'https://en.wikipedia.org/wiki/Tabla'}];
const fTotal=()=>f.bars*f.beats*f.sub;
const fLvl=i=>f.off.has(i%f.sub)?'m':f.cells[i];
function fDefault(bar,bt,k){return k?'g':bt?'n':'a'}
function fResize(bars,beats,sub){const old=f,cells=[],inst=[];
 for(let b=0;b<bars;b++)for(let t=0;t<beats;t++)for(let k=0;k<sub;k++){const keep=b<old.bars&&t<old.beats&&k<old.sub,j=(b*old.beats+t)*old.sub+k;cells.push(keep?old.cells[j]:fDefault(b,t,k));inst.push(keep?old.inst[j]||'':'')}
 if(sub!==f.sub)f.off=new Set();f.bars=bars;f.beats=beats;f.sub=sub;f.cells=cells;f.inst=inst;f.focus=Math.min(f.focus,fTotal()-1);if(fRun)fI%=fTotal();
 $('f-bars').value=bars;$('f-beats').value=beats;$('f-sub').value=sub;fDraw()}
const insName=i=>STK[f.inst[i]]?STK[f.inst[i]].name.toLowerCase():'kit sound';
const fSh=i=>f.cells[i]==='m'?'':(STK[f.inst[i]]?STK[f.inst[i]].short:'Kit');
const fLab=i=>`${fName(i)}: ${LV[f.cells[i]]}${f.cells[i]==='m'?'':', '+insName(i)}${f.off.has(i%f.sub)?', part switched off':''}`;
const bName=()=>f.brush&&STK[f.brush]?STK[f.brush].name:'Kit sound';
function fName(i){const k=i%f.sub,t=Math.floor(i/f.sub)%f.beats,b=Math.floor(i/f.sub/f.beats),sy=SYL[f.sub][k];return`Bar ${b+1}, beat ${t+1}${sy?', '+sy:''}`}
function fDraw(){let h='';
 for(let b=0;b<f.bars;b++){h+=`<div class="fbar"><span class="fbl">Bar ${b+1}</span>`;
  for(let t=0;t<f.beats;t++){h+='<div class="fbeat">';
   for(let k=0;k<f.sub;k++){const i=(b*f.beats+t)*f.sub+k,l=f.cells[i],off=f.off.has(k);
    h+=`<button class="step ${l}${off?' off':''}${i===fLit?' lit':''}" data-i="${i}" tabindex="${i===f.focus?0:-1}" aria-label="${fLab(i)}"><span>${SYL[f.sub][k]||t+1}</span><span class="ins">${fSh(i)}</span></button>`}
   h+='</div>'}
  h+='</div>'}
 $('f-grid').innerHTML=h;
 $('f-pos').innerHTML=SYL[f.sub].map((sy,k)=>`<button class="chip mono" data-k="${k}" aria-pressed="${!f.off.has(k)}" aria-label="The ${SYLN[sy]} of every beat">${sy||'Beat'}</button>`).join('');
 const fl=SYL[f.sub].map((sy,k)=>`<button class="chip" data-k="${k}"${sy==='&'?' aria-label="Every &amp;, the and of each beat"':''}>Every ${sy==='&'?'&amp;':sy||'beat'}</button>`);
 if(f.sub>1)fl.push('<button class="chip" data-k="all">Every cell</button>');
 $('f-fill').innerHTML=fl.join('');
 if(document.activeElement!==$('f-code'))$('f-code').value=fCode()}
function fCode(){const out=[];for(let b=0;b<f.bars;b++){const bt=[];for(let t=0;t<f.beats;t++){let g='';for(let k=0;k<f.sub;k++){const i=(b*f.beats+t)*f.sub+k,l=fLvl(i);g+=CH[l]+(l!=='m'&&STK[f.inst[i]]?f.inst[i]:'')};bt.push(g)}out.push(bt.join(' '))}return out.join(' | ')}
function fParse(str){if(str.length>400)return{err:'That code is too long. Use up to 4 bars.'};
 const bars=str.trim().split('|').map(x=>x.trim().split(/\s+/).filter(Boolean));
 if(!bars.length||!bars[0].length)return{err:'Type a phrase, like A x x x.'};
 if([...str].some(c=>!(c in FROM)&&!STK[c]&&!/[\s|]/.test(c)))return{err:'Use A, x, g and - for levels, an instrument letter after a level, spaces between beats and | between bars.'};
 if(bars.length>4)return{err:'Use up to 4 bars.'};
 const split=g=>{const out=[];for(const c of g){if(c in FROM)out.push([FROM[c],'']);else if(STK[c]&&out.length&&!out[out.length-1][1])out[out.length-1][1]=c;else return null}return out};
 const first=split(bars[0][0]),beats=bars[0].length;
 if(!first)return{err:'Bar 1, beat 1: each instrument letter goes straight after a level, like As for an accented slap.'};
 const sub=first.length;
 if(beats<2||beats>9)return{err:'Use 2 to 9 beats in a bar.'};
 if(sub<1||sub>4)return{err:'Use 1 to 4 cells per beat.'};
 const cells=[],inst=[];for(let b=0;b<bars.length;b++){if(bars[b].length!==beats)return{err:`Bar ${b+1} needs ${beats} beats, like bar 1.`};
  for(let t=0;t<beats;t++){const g=split(bars[b][t]);
   if(!g)return{err:`Bar ${b+1}, beat ${t+1}: each instrument letter goes straight after a level, like As for an accented slap.`};
   if(g.length!==sub)return{err:`Bar ${b+1}, beat ${t+1} needs ${sub} cells, like the first beat.`};
   for(const[l,ins]of g){if(l==='m'&&ins)return{err:`Bar ${b+1}, beat ${t+1}: a rest (-) can't have an instrument.`};cells.push(l);inst.push(ins)}}}
 return{bars:bars.length,beats,sub,cells,inst}}
function fLoad(str,msg){const r=fParse(str),inp=$('f-code');$('f-err').hidden=!r.err;$('f-err').textContent=r.err?'Check: '+r.err:'';inp.setAttribute('aria-invalid',!!r.err);
 if(r.err){say(r.err);return}
 fSnap();f.off=new Set();f.sub=r.sub;f.bars=r.bars;f.beats=r.beats;f.cells=r.cells;f.inst=r.inst;f.focus=0;if(fRun)fI%=fTotal();fResize(r.bars,r.beats,r.sub);$('f-code').value=fCode();say(msg||'Phrase loaded.')}
const fs$=i=>$('f-grid').querySelector(`[data-i="${i}"]`);
/* Undo: up to 30 earlier states of the phrase, kept in memory only */
const fHist=[];
function fSnap(){if(!fTotal())return;fHist.push({bars:f.bars,beats:f.beats,sub:f.sub,cells:f.cells.slice(),inst:f.inst.slice(),off:[...f.off]});if(fHist.length>30)fHist.shift();$('f-undo').setAttribute('aria-disabled','false')}
$('f-undo').addEventListener('click',()=>{const s=fHist.pop();if(!s){say('Nothing to undo.');return}
 Object.assign(f,{bars:s.bars,beats:s.beats,sub:s.sub,cells:s.cells,inst:s.inst,off:new Set(s.off)});f.focus=Math.min(f.focus,fTotal()-1);if(fRun)fI%=fTotal();
 $('f-bars').value=s.bars;$('f-beats').value=s.beats;$('f-sub').value=s.sub;fDraw();$('f-undo').setAttribute('aria-disabled',String(!fHist.length));say('Undone.')});
function fRefresh(i){const c=fs$(i);if(!c)return;c.className=`step ${f.cells[i]}${f.off.has(i%f.sub)?' off':''}${i===fLit?' lit':''}`;c.setAttribute('aria-label',fLab(i));c.lastElementChild.textContent=fSh(i)}
function fSet(i,l){fSnap();f.cells[i]=l;f.focus=i;fDraw();fs$(i).focus();say(fName(i)+': '+LV[l]+(f.off.has(i%f.sub)?', but this part is switched off':''))}
function fPaint(i){fSnap();f.inst[i]=f.brush;const wasRest=f.cells[i]==='m';if(wasRest)f.cells[i]='n';f.focus=i;fDraw();fs$(i).focus();
 say(fName(i)+': '+insName(i)+(wasRest?', now a normal hit':'')+(f.off.has(i%f.sub)?', but this part is switched off':''))}
/* Drag to paint: a stroke paints (or sets one level on) every cell it crosses. Touch strokes start
   only once the finger moves sideways onto another cell or lifts, so a vertical swipe still scrolls. */
let fDrag=null,fPtrAt=0;
function fApply(d,i){if(d.done.has(i))return;d.done.add(i);
 if(d.paint){if(f.cells[i]==='m'){f.cells[i]='n';d.woke++}f.inst[i]=f.brush}else f.cells[i]=d.l;f.focus=i;fRefresh(i)}
function fBegin(d){if(d.live)return;d.live=true;fSnap();if(!d.paint)d.l=ORDER[(ORDER.indexOf(f.cells[d.start])+1)%4];fApply(d,d.start)}
function fStepAt(x,y){const el=document.elementFromPoint(x,y),c=el&&el.closest?el.closest('.step'):null;return c&&$('f-grid').contains(c)?+c.dataset.i:null}
function fFinish(d){fPtrAt=performance.now();if(!d.live)return;fDraw();const s=fs$(f.focus);if(s)s.focus({preventScroll:true});const n=d.done.size,i=d.start;
 if(n===1)say(fName(i)+': '+(d.paint?insName(i)+(d.woke?', now a normal hit':''):LV[d.l])+(f.off.has(i%f.sub)?', but this part is switched off':''));
 else say(d.paint?`${bName()} on ${n} cells${d.woke?`; ${d.woke} rests became normal hits`:''}.`:`${n} cells set to ${LV[d.l]}.`)}
$('f-grid').addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||fDrag)return;const c=e.target.closest('.step');if(!c)return;
 const d=fDrag={start:+c.dataset.i,done:new Set(),paint:f.mode==='paint',l:null,live:false,woke:0,id:e.pointerId};
 try{$('f-grid').setPointerCapture(e.pointerId)}catch(err){}
 if(e.pointerType!=='touch'){e.preventDefault();fBegin(d)}});
$('f-grid').addEventListener('pointermove',e=>{const d=fDrag;if(!d||e.pointerId!==d.id)return;const i=fStepAt(e.clientX,e.clientY);if(i===null||(!d.live&&i===d.start))return;fBegin(d);fApply(d,i)});
$('f-grid').addEventListener('pointerup',e=>{const d=fDrag;if(!d||e.pointerId!==d.id)return;fDrag=null;fBegin(d);fFinish(d)});
$('f-grid').addEventListener('pointercancel',e=>{const d=fDrag;if(!d||e.pointerId!==d.id)return;fDrag=null;fFinish(d)});
$('f-grid').addEventListener('click',e=>{const c=e.target.closest('.step');if(!c||(e.detail&&performance.now()-fPtrAt<700))return;const i=+c.dataset.i;if(f.mode==='paint')fPaint(i);else fSet(i,ORDER[(ORDER.indexOf(f.cells[i])+1)%4])});
$('f-grid').addEventListener('keydown',e=>{const c=e.target.closest('.step');if(!c||e.ctrlKey||e.metaKey||e.altKey)return;const i=+c.dataset.i,n=fTotal(),row=f.beats*f.sub;let j=null;
 if(e.key==='ArrowRight')j=(i+1)%n;else if(e.key==='ArrowLeft')j=(i-1+n)%n;else if(e.key==='ArrowDown')j=(i+row)%n;else if(e.key==='ArrowUp')j=(i-row+n)%n;else if(e.key==='Home')j=0;else if(e.key==='End')j=n-1;
 if(j!==null){e.preventDefault();e.stopPropagation();f.focus=j;fDraw();fs$(j).focus();return}
 const k=e.key.toLowerCase();if(ORDER.includes(k)){e.preventDefault();e.stopPropagation();fSet(i,k)}});
$('f-pos').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;fSnap();const k=+c.dataset.k,on=f.off.has(k);on?f.off.delete(k):f.off.add(k);fDraw();
 $('f-pos').querySelector(`[data-k="${k}"]`).focus();say(`The ${SYLN[SYL[f.sub][k]]} of every beat ${on?'plays':'is muted'}.`)});
for(let i=2;i<=9;i++)$('f-beats').insertAdjacentHTML('beforeend',`<option value="${i}"${i===4?' selected':''}>${i}</option>`);
for(const id of['f-bars','f-beats','f-sub'])$(id).addEventListener('change',()=>{fSnap();fResize(+$('f-bars').value,+$('f-beats').value,+$('f-sub').value)});
$('f-clear').addEventListener('click',()=>{fSnap();f.cells=f.cells.map((_,i)=>fDefault(0,Math.floor(i/f.sub)%f.beats,i%f.sub));f.inst=f.inst.map(()=>'');f.off=new Set();fDraw();say('Phrase cleared to beats and ghost notes, all on the kit sound.')});
$('f-clearins').addEventListener('click',()=>{fSnap();f.inst=f.inst.map(()=>'');fDraw();say('Every cell is back on the kit sound.')});
function fMode(m,quiet){f.mode=m;for(const b of $('f-mode').querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.m===m);if(!quiet)say(m==='paint'?`Tapping or dragging now paints ${f.brush?STK[f.brush].name:'the kit sound'}.`:'Tapping a cell now changes its level.')}
$('f-mode').addEventListener('click',e=>{const b=e.target.closest('button');if(b)fMode(b.dataset.m)});
/* Instrument chips: a radio group (arrows move and pick; a tap or Enter also previews the sound) */
const BRUSH=[{letter:'',name:'Kit sound',label:'Kit',group:''},...STROKES.map(x=>({letter:x.letter,name:x.name,label:x.name.replace(/^(Conga|Tabla) /,'').replace(/^./,m=>m.toUpperCase()),group:x.group}))];
(function fillBrush(){const box=$('f-brush');let row=null,g=null;
 for(const x of BRUSH){if(row===null||x.group!==g){g=x.group;const w=document.createElement('div');w.className='insgrp';
   if(g){const h=document.createElement('span');h.className='insg';h.setAttribute('aria-hidden','true');h.textContent=g;w.append(h)}
   row=document.createElement('div');row.className='insrow';w.append(row);box.append(w)}
  const b=document.createElement('button');b.type='button';b.className='chip inschip';b.setAttribute('role','radio');b.dataset.l=x.letter;b.textContent=x.label;
  if(x.label!==x.name)b.setAttribute('aria-label',x.name);row.append(b)}
 const leg=$('f-legend');for(const x of STROKES){const li=document.createElement('li'),c=document.createElement('code');c.textContent=x.letter;li.append(c,' '+x.name);leg.append(li)}})();
const fChips=()=>[...$('f-brush').querySelectorAll('.inschip')];
function fBrushSync(){for(const b of fChips()){const on=b.dataset.l===f.brush;b.setAttribute('aria-checked',on);b.tabIndex=on?0:-1}}
function fPick(l){f.brush=STK[l]?l:'';fBrushSync();fMode('paint',true)}
$('f-brush').addEventListener('click',async e=>{const b=e.target.closest('.inschip');if(!b)return;fPick(b.dataset.l);say(`Painting ${bName()}. Tap or drag across cells.`);
 if(running||pRun||fRun||!st.sound)return;try{ctx??=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume()}catch(err){return}strike(f.brush,'n',ctx.currentTime+.03)});
$('f-brush').addEventListener('keydown',e=>{const all=fChips(),i=all.indexOf(e.target);if(i<0||e.ctrlKey||e.metaKey||e.altKey)return;let j=null;
 if(e.key==='ArrowRight'||e.key==='ArrowDown')j=(i+1)%all.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')j=(i-1+all.length)%all.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=all.length-1;
 if(j===null)return;e.preventDefault();e.stopPropagation();fPick(all[j].dataset.l);all[j].focus()});
fBrushSync();
/* Fill a part: paint the brush on one position of every beat, or on every cell */
$('f-fill').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;const k=c.dataset.k;fSnap();let n=0,woke=0;
 for(let i=0;i<fTotal();i++)if(k==='all'||i%f.sub===+k){if(f.cells[i]==='m'){f.cells[i]='n';woke++}f.inst[i]=f.brush;n++}
 fDraw();const again=$('f-fill').querySelector(`[data-k="${k}"]`);if(again)again.focus();
 const sy=k==='all'?null:SYL[f.sub][+k],where=k==='all'?'every cell':sy?`the ${SYLN[sy]} of every beat`:'every beat';
 say(`${bName()} on ${where}, ${n} cells${woke?`; ${woke} rests became normal hits`:''}${k!=='all'&&f.off.has(+k)?'. That part is switched off, so switch it back on to hear it':''}.`)});
$('f-tpl').innerHTML=TPL.map((t,i)=>`<button class="chip" data-t="${i}">${t.name}</button>`).join('');
$('f-tpl').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;const t=TPL[+c.dataset.t];fLoad(t.code,t.name+' loaded.')});
for(const s of SRC){const li=document.createElement('li'),a=document.createElement('a');a.href=s.h;a.textContent=s.t;li.append(a);$('f-src').append(li)}
$('f-load').addEventListener('click',()=>fLoad($('f-code').value));
$('f-code').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();fLoad($('f-code').value)}});
$('f-copy').addEventListener('click',async()=>{const v=fCode();$('f-code').value=v;try{await navigator.clipboard.writeText(v);say('Phrase code copied.')}catch(e){$('f-code').focus();$('f-code').select();say('Copy blocked here. The code is selected, so copy it yourself.')}});
function fSched(){const step=60/st.bpm/f.sub;while(fT<ctx.currentTime+.12){const i=fI,l=fLvl(i);if(st.sound&&l!=='m')strike(f.inst[i],l,fT);fQ.push({t:fT,i,l});fT+=step;fI=(fI+1)%fTotal()}}
function fShow(i){const old=fs$(fLit);if(old)old.classList.remove('lit');fLit=st.light?i:-1;const c=fs$(fLit);if(c)c.classList.add('lit')}
function fDrawLoop(){if(!fRun)return;let last=null;while(fQ.length&&fQ[0].t<=ctx.currentTime)last=fQ.shift();
 if(last){if(last.i<fTotal())fShow(last.i);
  if(last.l==='a'&&st.vib&&canVib&&ctx.currentTime-fBuzz>=.25){navigator.vibrate(30);fBuzz=ctx.currentTime}
  const k=last.i%f.sub,t=Math.floor(last.i/f.sub)%f.beats,b=Math.floor(last.i/f.sub/f.beats),sy=SYL[f.sub][k];
  $('f-pos-now').textContent=`BAR ${b+1} · BEAT ${t+1}${sy?' · '+sy:''}`}
 fFrame=requestAnimationFrame(fDrawLoop)}
async function fStart(){if(running)stop();if(pRun)pStop(true);if(sRun)sStop(true);try{ctx??=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume()}catch(e){say('Sound couldn’t start in this browser');return}
 fRun=true;fI=0;fQ=[];fT=ctx.currentTime+.08;fTimer=setInterval(fSched,25);fSched();fFrame=requestAnimationFrame(fDrawLoop);
 const b=$('f-play');b.textContent='Stop phrase';b.setAttribute('aria-pressed','true');
 say(`Playing the phrase: ${f.bars} bar${f.bars>1?'s':''} of ${f.beats}, ${f.sub} cell${f.sub>1?'s':''} a beat, at ${st.bpm} BPM, looping.`)}
function fStop(quiet){fRun=false;clearInterval(fTimer);cancelAnimationFrame(fFrame);fQ=[];fShow(-1);fLit=-1;
 $('f-pos-now').textContent='Not playing';const b=$('f-play');b.textContent='Play phrase';b.setAttribute('aria-pressed','false');if(!quiet)say('Phrase stopped.')}
$('f-play').addEventListener('click',()=>fRun?fStop():fStart());
fResize(2,4,4);

/* annotations: Tab order drawn from the real page */
let annOn=false;
function focusables(){return[...$('app').querySelectorAll('button,input,select,a[href]')].filter(el=>!el.disabled&&el.tabIndex>=0&&el.offsetParent!==null)}
function nameOf(el){if(el.getAttribute('aria-label'))return el.getAttribute('aria-label');if(el.labels&&el.labels[0]){const l=el.labels[0].cloneNode(true);for(const x of l.querySelectorAll('select,input,textarea'))x.remove();return l.textContent.trim().replace(/\s+/g,' ')}return el.textContent.trim().replace(/\s+/g,' ')}
function roleOf(el){if(el.closest('#grid'))return'button in a group, arrows move';if(el.tagName==='SELECT')return'pop-up menu';if(el.type==='range')return'slider';if(el.type==='number')return'spin button';if(el.type==='checkbox')return'checkbox';if(el.hasAttribute('aria-pressed'))return'toggle button';return'button'}
function placeBadges(){$('app').querySelectorAll('.badge').forEach(b=>b.remove());if(!annOn)return;const box=$('app').getBoundingClientRect();
 focusables().forEach((el,i)=>{const r=el.getBoundingClientRect(),b=document.createElement('span');b.className='badge';b.textContent=i+1;b.style.setProperty('--x',(r.left-box.left-8)+'px');b.style.setProperty('--y',(r.top-box.top-8)+'px');$('app').appendChild(b)})}
function listOrder(){$('taborder').innerHTML='';focusables().forEach((el,i)=>{const li=document.createElement('li'),b=document.createElement('span'),d=document.createElement('div'),q=document.createElement('q');
 b.className='badge';b.textContent=i+1;d.textContent=nameOf(el)+' · '+roleOf(el);q.textContent=nameOf(el)+', '+roleOf(el).split(',')[0]+(el.getAttribute('aria-pressed')?(el.getAttribute('aria-pressed')==='true'?', pressed':', not pressed'):'');d.appendChild(q);li.append(b,d);$('taborder').appendChild(li)})}
$('ann').addEventListener('click',()=>{annOn=!annOn;$('ann').setAttribute('aria-pressed',annOn);placeBadges()});
const badgeResizeObserver=new ResizeObserver(()=>{if(annOn)placeBadges()});badgeResizeObserver.observe($('app'));
$('rm').addEventListener('click',()=>{const on=document.documentElement.dataset.motion!=='reduce';if(on)document.documentElement.dataset.motion='reduce';else delete document.documentElement.dataset.motion;$('rm').setAttribute('aria-pressed',on)});

drawGrid();drawRing(-1);drawTicks(-1);showTempo();listOrder();

/* ---------- Harmonic stack: 2 to 6 layers that all start together. A layer of n notes sounds harmonic n of a
   low A (55 Hz); the beat layer sets how many beats a cycle lasts. Sources on the page: Wikipedia's Harmonic
   series (music), Major second, Major chord and Tuplet articles. ---------- */
const S_MAX=6,S_MIN=2;
function parseStack(s){const t=s.trim();if(!/^\d{1,2}[mb]{0,2}(\s*:\s*\d{1,2}[mb]{0,2}){1,5}$/i.test(t))return{err:'Write 2 to 6 layers joined with :, like 9:6:4:8.'};
 const L=[];for(const part of t.split(':')){const m=/^(\d{1,2})([mb]{0,2})$/i.exec(part.trim());const f=m[2].toLowerCase();
  if(f==='mm'||f==='bb')return{err:'Use m and b at most once on each layer.'};L.push({n:+m[1],m:f.includes('m'),b:f.includes('b')})}
 if(L.some(l=>l.n<1||l.n>21))return{err:'Each layer needs 1 to 21 notes.'};
 const nb=L.filter(l=>l.b).length;if(nb>1)return{err:'Mark only one layer with b, the beat.'};if(!nb)L[L.length-1].b=true;
 return{L}}
function sCode(L){const last=L.length-1;return L.map((l,k)=>l.n+(l.m?'m':'')+(l.b&&k!==last?'b':'')).join(':')}
function HNAME(m){let o=m;while(o%2===0)o/=2;return{1:'A',3:'E',5:'C♯',7:'G−31¢',9:'B',11:'D♯−49¢',13:'F+41¢',15:'G♯',17:'A♯+5¢',19:'C−2¢',21:'D−29¢'}[o]||''}
function IVL(a,b){const g=gcd(a,b),p=Math.max(a,b)/g,q=Math.min(a,b)/g;
 const nm={'1:1':'unison','2:1':'an octave','3:1':'an octave and a fifth','4:1':'two octaves','8:1':'three octaves','16:1':'four octaves','3:2':'a perfect fifth','4:3':'a perfect fourth','5:4':'a major third','9:8':'a major tone'}[p+':'+q];
 return (g>1?` = ${a/g}:${b/g}`:'')+(nm?`, ${nm}.`:'.')}
/* How a layer of n notes in B beats is written: a plain or dotted note, or a tuplet n:m of a power-of-two
   note value (the first number is the notes in the bracket, the second the normal notes they last as long as). */
const VAL={4:'whole notes',2:'half notes',1:'quarter notes',.5:'eighth notes',.25:'16th notes',.125:'32nd notes'};
function sWrite(n,B){const d=B/n;for(const v of[4,2,1,.5,.25,.125]){if(Math.abs(d-v)<1e-9)return{v,dot:false,t:null};if(Math.abs(d-1.5*v)<1e-9)return{v,dot:true,t:null}}
 if(n===1)return{v:4,dot:false,t:null,hold:true};
 let v=.125;while(v<d-1e-9&&v<4)v*=2;if(Number.isInteger(B/v))return{v,dot:false,t:[n,B/v]};
 const lo=v/2;if(lo>=d/2&&Number.isInteger(B/lo))return{v:lo,dot:false,t:[n,B/lo]};return{v,dot:false,t:[n,null]}}
function sWords(n,B){const w=sWrite(n,B);if(w.hold)return`one note held for all ${B} beats`;if(!w.t){const nm=(w.dot?'dotted ':'')+VAL[w.v];return n===1?(/^[ae]/.test(nm)?'an ':'a ')+nm.replace(/s$/,''):nm}
 if(w.t[1]===null)return`${n} ${VAL[w.v]} spread evenly over ${B} beats`;
 const g=gcd(w.t[0],w.t[1]);return`${VAL[w.v]}, ${n} in the time of ${w.t[1]}${w.t[0]===3&&w.t[1]===2?' (triplets)':` (${/^(8|11|18)$/.test(String(w.t[0]))?'an':'a'} ${w.t[0]}:${w.t[1]} tuplet${g>1&&w.t[0]/g===3&&w.t[1]/g===2?', which are triplets':''})`}`}
let sL=[],hBus=null;
/* Sound patches for the stack: all short, struck sounds (David: no legato). Each is synthesised, dies away
   within about a tenth of a second, and runs through its own low-pass plus the shared comfort filter.
   Partials are [ratio, gain, wave]; drop bends the pitch down into place like a drum skin; noise adds a
   filtered tap. Each layer's harmonic is folded by octaves into one calm range, A2 to A3 (110 to 220 Hz):
   note names and cents stay the same, but 2, 4 and 8 all sound the same A. */
const PATCH={hand:{p:[[1,1,'sine'],[1.59,.25,'sine']],a:.004,d:.05,lp:1100,drop:1.25,dt:.03,nz:[.12,4,1,.012]},
 tom:{p:[[1,1,'sine'],[1.5,.15,'sine']],a:.004,d:.055,lp:900,drop:1.6,dt:.05,nz:[.08,3,.8,.02]},
 tabla:{p:[[1,1,'sine'],[2,.45,'sine'],[3,.25,'sine'],[4,.12,'sine']],a:.004,d:.055,lp:1100,drop:1.08,dt:.02,nz:[.06,5,1.2,.008]},
 wood:{p:[[2,1,'sine'],[5.4,.12,'sine']],a:.002,d:.022,lp:1200,nz:[.1,4,2,.006]},
 hat:{p:[],a:.002,d:.025,lp:1200,nz:[1,4,2,.025]},
 marimba:{p:[[1,1,'sine'],[4,.09,'sine']],a:.006,d:.055,lp:1200}};
const PNAME={hand:'Hand drum',tom:'Tuned tom',tabla:'Tabla-style',wood:'Woodblock',hat:'Soft hi-hat',marimba:'Marimba'};
let sNoise=null;
function sFreq(n){let f=55*n;while(f>=220)f/=2;while(f<110)f*=2;return f}
function harm(hs,acc,t){if(!hBus){hBus=ctx.createGain();const f1=ctx.createBiquadFilter(),f2=ctx.createBiquadFilter();f1.type='lowpass';f2.type='lowpass';f1.frequency.value=1200;f2.frequency.value=1200;hBus.connect(f1);f1.connect(f2);f2.connect(ctx.destination)}
 const P=PATCH[$('s-patch').value]||PATCH.hand,fs=[...new Set(hs.map(sFreq))],sum=P.p.reduce((x,q)=>x+q[1],0)||1,peak=(acc?.32:.25)/Math.sqrt(fs.length)/sum,end=t+P.a+P.d*7;
 const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=P.lp;lp.Q.value=.5;lp.connect(hBus);
 for(const f of fs){for(const[r,g,type]of P.p){const o=ctx.createOscillator(),v=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f*r*(P.drop||1),t);if(P.drop)o.frequency.exponentialRampToValueAtTime(f*r,t+P.dt);
   v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(peak*g,t+P.a);v.gain.setTargetAtTime(0,t+P.a,P.d);o.connect(v);v.connect(lp);o.start(t);o.stop(end)}
  if(P.nz){const[g,r,q,d]=P.nz;if(!sNoise){sNoise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const c=sNoise.getChannelData(0);let x=7;for(let i=0;i<c.length;i++){x=(x*16807)%2147483647;c[i]=x/1073741823.5-1}}
   const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),v=ctx.createGain();n.buffer=sNoise;bp.type='bandpass';bp.frequency.value=Math.min(1000,f*r);bp.Q.value=q;
   v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime((acc?.32:.25)/Math.sqrt(fs.length)*g*(P.p.length?1:2.2),t+.002);v.gain.setTargetAtTime(0,t+.002,d);n.connect(bp);bp.connect(v);v.connect(lp);n.start(t);n.stop(t+.002+d*7)}}}
let sRun=false,sEv=[],sCyc=0,sI=0,sT=0,sTimer=0,sFrame=0,sQ=[],sNext=null,sOn=null,sInfo={},sBuzz=0,sCount=0,sCountN=0;
function sCinBeats(){const v=+$('s-cin').value;return v===-1?sCyc:[0,2,4].includes(v)?v:0}
function sLane(l){return l.n+(HNAME(l.n)?' · '+HNAME(l.n):'')+(l.b?' · beat':'')+(l.m?' · muted':'')}
function sRows(){const ol=$('s-list'),act=document.activeElement,keep=act&&act.closest('#s-list')?[act.closest('li')?.dataset.k,act.dataset.act]:null;ol.replaceChildren();
 sL.forEach((l,k)=>{const li=document.createElement('li');li.className='srow'+(l.m?' mu':'');li.dataset.k=k;
  const mk=(act,txt,lab,extra={})=>{const b=document.createElement('button');b.type='button';b.className='b sb';b.dataset.act=act;b.textContent=txt;b.setAttribute('aria-label',lab);for(const[a,v]of Object.entries(extra))b.setAttribute(a,v);return b};
  const name=`layer ${k+1}, ${l.n} notes${HNAME(l.n)?', '+HNAME(l.n):''}`;
  const grip=mk('grip','⠿',`Move ${name}. Drag, or use the up and down arrow keys`);grip.classList.add('grip');
  const lab=document.createElement('span');lab.className='slab mono';lab.textContent=sLane(l);
  const tools=document.createElement('span');tools.className='stools';
  tools.append(mk('beat','Beat',`Count the beat on ${name}`,{'aria-pressed':String(l.b)}),mk('mute',l.m?'Muted':'Mute',`Mute ${name}`,{'aria-pressed':String(l.m)}),
   mk('up','↑',`Move ${name} up`,k===0?{'aria-disabled':'true'}:{}),mk('down','↓',`Move ${name} down`,k===sL.length-1?{'aria-disabled':'true'}:{}),
   mk('del','×',`Remove ${name}`,sL.length<=S_MIN?{'aria-disabled':'true'}:{}));
  li.append(grip,lab,tools);ol.append(li)});
 if(keep){const li=ol.querySelector(`li[data-k="${keep[0]}"]`);li?.querySelector(`[data-act="${keep[1]}"]`)?.focus()}
 for(const c of $('s-add').querySelectorAll('.chip'))c.setAttribute('aria-disabled',String(sL.length>=S_MAX))}
function sSet(L,msg,focusK,focusAct){sL=L;$('s-code').value=sCode(L);sBuild();sRows();if(focusK!==undefined)$('s-list').querySelector(`li[data-k="${focusK}"] [data-act="${focusAct}"]`)?.focus();if(msg)say(msg)}
function sBuild(){const viz=$('s-viz'),desc=$('s-desc');viz.replaceChildren();desc.replaceChildren();
 const r=parseStack($('s-code').value),inp=$('s-code');$('s-err').hidden=!r.err;$('s-err').textContent=r.err?'Check: '+r.err:'';inp.setAttribute('aria-invalid',!!r.err);
 if(r.err){$('s-sum').textContent='Fix the stack code to see the pattern.';viz.setAttribute('viewBox','0 0 360 60');return false}
 sL=r.L;const L=sL,n=L.length,bk=L.findIndex(l=>l.b),B=L[bk].n,N=L.reduce((a,l)=>a*l.n/gcd(a,l.n),1);
 const W=320,X0=30,LH=66,TOP=46,LY=k=>TOP+k*LH,H=LY(n-1)+46,x=u=>X0+W*u/N;viz.setAttribute('viewBox',`0 0 360 ${H}`);
 const at=new Map();L.forEach((l,k)=>{for(let j=0;j<l.n;j++){const u=j*(N/l.n);if(!at.has(u))at.set(u,[]);at.get(u).push(k)}});
 const ev=[...at.keys()].sort((a,c)=>a-c).map((u,id)=>{const on=at.get(u);return{u,b:u*B/N,on,hs:on.filter(k=>!L[k].m).map(k=>L[k].n),start:u===0,id}});
 const idAt=new Map(ev.map(e=>[e.u,e.id]));
 const add=(p,t,a)=>{const e=svgEl(t,a);p.append(e);return e};
 L.forEach((l,k)=>{const y=LY(k),g=add(viz,'g',{class:'lane'+(l.m?' mu':'')+(l.b?' bt':'')});
  add(g,'line',{class:'sl',x1:X0-6,x2:X0+W,y1:y,y2:y});const lt=add(g,'text',{class:'vt',x:4,y:y-38});lt.textContent=sLane(l);
  const w=sWrite(l.n,B),open=w.v>=2,stem=w.v<=2,flags=w.v<=.5?Math.round(Math.log2(1/w.v)):0;
  for(let j=0;j<l.n;j++){const u=j*N/l.n,cx=x(u),ng=add(g,'g',{class:'nn','data-e':idAt.get(u)});
   add(ng,'ellipse',{class:'nh'+(open?' o':''),cx,cy:y,rx:4.4,ry:3.2,transform:`rotate(-20 ${cx} ${y})`});
   if(stem)add(ng,'line',{class:'ns',x1:cx+4,x2:cx+4,y1:y-1,y2:y-20});
   for(let f=0;f<flags;f++)add(ng,'path',{class:'nf',d:`M${cx+4} ${y-20+f*5} q6 4 4 11`});
   if(w.dot)add(ng,'circle',{class:'nd',cx:cx+8,cy:y+1,r:1.4})}
  if(w.t){const x1=x(0)-4,x2=x((l.n-1)*N/l.n)+7,yy=y-28,m=(x1+x2)/2,lab=w.t[0]===3&&w.t[1]===2?'3':w.t[1]===null?`${l.n} in ${B}`:`${w.t[0]}:${w.t[1]}`,hw=lab.length*3.6+5;
   add(g,'path',{class:'nb',d:`M${x1} ${yy+4} V${yy} H${m-hw} M${m+hw} ${yy} H${x2} V${yy+4}`});const t=add(g,'text',{class:'nt',x:m,y:yy+4,'text-anchor':'middle'});t.textContent=lab}});
 const yb=H-30;for(let q=0;q<=B;q++){add(viz,'line',{class:'tk'+(q===0||q===B?' one':''),x1:X0+W*q/B,x2:X0+W*q/B,y1:yb,y2:yb+6});if(q<B){const t=add(viz,'text',{class:'vt',x:X0+W*q/B+2,y:yb+18});t.textContent=q+1}}
 const live=L.filter(l=>!l.m).length,gg=L.reduce((a,l)=>gcd(a,l.n),0);
 sInfo={text:L.map(l=>l.n).join(':')};
 $('s-sum').textContent=`${sInfo.text}: ${B} beats a cycle, counted on layer ${bk+1}`+(live<n?`, ${n-live} muted`:'')+(live===0?' (all silent)':'');
 const li=t=>{const e=document.createElement('li');e.textContent=t;desc.append(e)};
 L.forEach((l,k)=>li(`Layer ${k+1}: ${l.n===1?`1 note, once a cycle`:`${l.n} notes, one every ${frac(B,l.n)} ${frac(B,l.n)==='1'?'beat':'beats'}`}, written as ${sWords(l.n,B)}, sounding harmonic ${l.n}${HNAME(l.n)?' ('+HNAME(l.n)+')':''}${l.b?'. This is the beat':''}${l.m?'. Muted':''}.`));
 for(let k=0;k+1<n;k++)li(`Layers ${k+1} and ${k+2}: ${L[k].n}:${L[k+1].n}${IVL(L[k].n,L[k+1].n)}`);
 li(gg>1?`Every layer lands together ${gg} times a cycle.`:'Every layer lands together once a cycle, on beat 1.');
 if(sRun)sNext={ev,cyc:B,info:sInfo};else{sEv=ev;sCyc=B}
 $('s-cincyc').textContent=`One cycle (${B} ${B===1?'beat':'beats'})`;
 return true}
const sLit=id=>document.querySelectorAll(`#s-viz [data-e="${id}"]`);
function sLight(id){if(sOn!==null)for(const c of sLit(sOn))c.classList.remove('on');sOn=null;if(id===null||!st.light)return;for(const c of sLit(id))c.classList.add('on');sOn=id}
function sMinGap(ev,cyc){let m=Infinity;for(let k=0;k<ev.length;k++){const nb=k+1<ev.length?ev[k+1].b:cyc+ev[0].b;m=Math.min(m,nb-ev[k].b)}return m*60/st.bpm}
function sSched(){while(sCount>0&&sT<ctx.currentTime+.12){const n=sCountN-sCount+1;if(st.sound)click('c',sT);sQ.push({t:sT,count:n});sT+=60/st.bpm;sCount--}
 while(sCount===0&&sT<ctx.currentTime+.12){const e=sEv[sI];if(st.sound&&e.hs.length)harm(e.hs,e.start,sT);sQ.push({t:sT,e});
  const nb=sI+1<sEv.length?sEv[sI+1].b:sCyc+sEv[0].b,gap=(nb-e.b)*60/st.bpm;
  if(gap<.04){sStop(true);say('Too many notes for this tempo, so the stack stopped. Slow the tempo or use fewer notes.');return}
  sT+=gap;sI++;if(sI>=sEv.length){sI=0;if(sNext){sEv=sNext.ev;sCyc=sNext.cyc;sNext=null}}}}
function sDraw(){if(!sRun)return;let last=null;
 while(sQ.length&&sQ[0].t<=ctx.currentTime){const q=sQ.shift();if(q.count){last=null;$('s-pos').textContent=`COUNT-IN ${q.count} OF ${sCountN}`;if(st.vib&&canVib&&ctx.currentTime-sBuzz>.25){navigator.vibrate([15,60,15]);sBuzz=ctx.currentTime}continue}
  const e=q.e;if(e.start&&st.vib&&canVib&&ctx.currentTime-sBuzz>.25){navigator.vibrate(30);sBuzz=ctx.currentTime}last=e}
 if(last){sLight(last.id);$('s-pos').textContent=last.start?'ALL TOGETHER':'LAYERS '+last.on.map(k=>k+1).join(' + ')}
 sFrame=requestAnimationFrame(sDraw)}
async function sStart(){if(!sBuild())return say('Fix the stack code first.');
 if(sMinGap(sEv,sCyc)<.04)return say('Too many notes for this tempo. Slow the tempo or use fewer notes.');
 if(running)stop();if(pRun)pStop(true);if(fRun)fStop(true);try{ctx??=new(window.AudioContext||window.webkitAudioContext)();await ctx.resume()}catch(e){say('Sound couldn’t start in this browser');return}
 sRun=true;sI=0;sQ=[];sNext=null;sT=ctx.currentTime+.08;sCountN=sCount=sCinBeats();sTimer=setInterval(sSched,25);sSched();sFrame=requestAnimationFrame(sDraw);
 const b=$('s-play');b.textContent='Stop stack';b.setAttribute('aria-pressed','true');
 say((sCountN?`Counting in ${sCountN} beats, then playing`:'Playing')+` the stack ${sInfo.text} at ${st.bpm} BPM, looping.`+(sL.every(l=>l.m)?' Every layer is muted, so it is silent.':''))}
function sStop(quiet){sRun=false;sCount=0;clearInterval(sTimer);cancelAnimationFrame(sFrame);sQ=[];sLight(null);if(sNext){sEv=sNext.ev;sCyc=sNext.cyc;sNext=null}
 $('s-pos').textContent='Not playing';const b=$('s-play');b.textContent='Play stack';b.setAttribute('aria-pressed','false');if(!quiet)say('Stack stopped.')}
$('s-play').addEventListener('click',()=>sRun?sStop():sStart());
$('s-code').addEventListener('input',()=>{if(sBuild())sRows()});
$('s-tpl').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;$('s-code').value=c.dataset.l;sBuild();sRows();say('Stack set to '+c.dataset.l+'. '+$('s-sum').textContent+'.')});
function sMove(k,to,how){if(to<0||to>=sL.length||to===k)return;const L=sL.map(l=>({...l})),[l]=L.splice(k,1);L.splice(to,0,l);
 sSet(L,`Moved the ${l.n} layer to position ${to+1} of ${L.length}.`,to,how)}
function sAdd(n,at){if(sL.length>=S_MAX)return say(`The stack is full: up to ${S_MAX} layers.`);const L=sL.map(l=>({...l}));L.splice(at,0,{n,m:false,b:false});
 const c=sCode(L);if(parseStack(c).err)return say(parseStack(c).err);sSet(L,`Added a ${n} layer at position ${at+1} of ${L.length}.`)}
$('s-list').addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(!b||b.getAttribute('aria-disabled')==='true')return;
 const k=+b.closest('li').dataset.k,a=b.dataset.act,L=sL.map(l=>({...l}));
 if(a==='up')sMove(k,k-1,'up');else if(a==='down')sMove(k,k+1,'down');
 else if(a==='mute'){L[k].m=!L[k].m;sSet(L,`Layer ${k+1}, ${L[k].n}, ${L[k].m?'muted':'unmuted'}.`,k,'mute')}
 else if(a==='beat'){if(L[k].b)return say(`Layer ${k+1} is already the beat.`);L.forEach((l,j)=>l.b=j===k);sSet(L,`Beat now counted on layer ${k+1}, ${L[k].n} beats a cycle.`,k,'beat')}
 else if(a==='del'){const[l]=L.splice(k,1);if(l.b)L[L.length-1].b=true;sSet(L,`Removed the ${l.n} layer.`+(l.b?' The beat moved to the last layer.':''));$('s-list').querySelector('.grip')?.focus()}});
$('s-list').addEventListener('keydown',e=>{const g=e.target.closest('.grip');if(!g||(e.key!=='ArrowUp'&&e.key!=='ArrowDown'))return;e.preventDefault();const k=+g.closest('li').dataset.k;sMove(k,k+(e.key==='ArrowUp'?-1:1),'grip')});
for(const[id,dir]of[['s-hi',-1],['s-lo',1]])$(id).addEventListener('click',()=>{const L=sL.map(l=>({...l})).sort((a,c)=>dir*(a.n-c.n));
 sSet(L,dir<0?'Highest harmonic on top: the stack slopes down from the top.':'Lowest harmonic on top: the stack slopes up toward the bottom.')});
/* Dragging, with a pointer (mouse, pen or touch): grips reorder rows; number chips drop in a new layer.
   A gap in the list shows where it will land. Every drag has a button alternative (WCAG 2.5.7). */
let sDrag=null,sSkipClick=false;
function sDropIndex(y){const ol=$('s-list'),gap=ol.querySelector('.sgap'),gh=gap?gap.getBoundingClientRect().height+6:0;let i=0;
 for(const r of ol.querySelectorAll('li.srow:not(.lift)')){const b=r.getBoundingClientRect(),top=gap&&(gap.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_FOLLOWING)?b.top-gh:b.top;if(y>top+b.height/2)i++}return i}
function sGap(i){$('s-list').querySelector('.sgap')?.remove();if(i===null)return;const gap=document.createElement('li');gap.className='sgap';gap.setAttribute('aria-hidden','true');
 gap.textContent=sDrag.kind==='add'?`Drop ${sDrag.n} here`:'Move here';const rows=[...$('s-list').querySelectorAll('li.srow:not(.lift)')];$('s-list').insertBefore(gap,rows[i]||null)}
function sOverList(x,y){const b=$('s-list').getBoundingClientRect();return x>=b.left-24&&x<=b.right+24&&y>=b.top-40&&y<=b.bottom+40}
$('s-list').addEventListener('pointerdown',e=>{const g=e.target.closest('.grip');if(!g||e.button>0)return;const li=g.closest('li');
 sDrag={kind:'move',k:+li.dataset.k,li,id:e.pointerId,y0:e.clientY,moved:false};g.setPointerCapture(e.pointerId)});
$('s-add').addEventListener('pointerdown',e=>{const c=e.target.closest('.chip');if(!c||e.button>0||sL.length>=S_MAX)return;
 sDrag={kind:'add',n:+c.dataset.n,el:c,id:e.pointerId,x0:e.clientX,y0:e.clientY,moved:false};c.setPointerCapture(e.pointerId)});
document.addEventListener('pointermove',e=>{if(!sDrag||e.pointerId!==sDrag.id)return;
 if(!sDrag.moved){if(Math.abs(e.clientY-sDrag.y0)+Math.abs(e.clientX-(sDrag.x0??e.clientX))<6)return;sDrag.moved=true;(sDrag.li||sDrag.el).classList.add('lift')}
 e.preventDefault();if(e.clientY<70)scrollBy(0,-14);else if(e.clientY>innerHeight-70)scrollBy(0,14);sGap(sDrag.kind==='move'||sOverList(e.clientX,e.clientY)?sDropIndex(e.clientY):null)});
function sEnd(e,cancel){if(!sDrag||e.pointerId!==sDrag.id)return;const d=sDrag;sDrag=null;(d.li||d.el).classList.remove('lift');const gap=$('s-list').querySelector('.sgap');
 let i=null;if(gap){i=[...$('s-list').children].indexOf(gap)}gap?.remove();if(!d.moved)return;sSkipClick=true;setTimeout(()=>sSkipClick=false,0);if(cancel||i===null)return;
 if(d.kind==='move'){const to=i>d.k?i-1:i;if(to!==d.k)sMove(d.k,to,'grip');else say('Layer left where it was.')}else sAdd(d.n,i)}
document.addEventListener('pointerup',e=>sEnd(e,false));document.addEventListener('pointercancel',e=>sEnd(e,true));
$('s-add').addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c||sSkipClick||c.getAttribute('aria-disabled')==='true')return;sAdd(+c.dataset.n,0)});
sBuild();sRows();

/* ---------- MIDI export: a Standard MIDI File (format 1, 480 ticks a quarter) made on the device and handed
   to the browser as a download; nothing is uploaded. Drum notes follow the General MIDI percussion map on
   channel 10, and programs the General MIDI instrument list (Wikipedia's General MIDI article). ---------- */
const PPQ=480,VEL={a:112,n:84,g:40};
const vlq=n=>{const b=[n&127];while((n>>=7))b.unshift((n&127)|128);return b};
const ascii=t=>[...String(t).replace(/−/g,'-').replace(/¢/g,' cents').replace(/♯/g,'#')].map(c=>c.charCodeAt(0)).filter(c=>c>=32&&c<127).slice(0,60);
function mTrack(name,evs){/* evs: [tick, order, bytes] */evs.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);const nm=ascii(name),out=[0,0xFF,0x03,nm.length,...nm];let t=0;
 for(const[tick,,bytes]of evs){out.push(...vlq(Math.max(0,Math.round(tick)-t)),...bytes);t=Math.max(t,Math.round(tick))}
 out.push(0,0xFF,0x2F,0);return[0x4D,0x54,0x72,0x6B,(out.length>>>24)&255,(out.length>>>16)&255,(out.length>>>8)&255,out.length&255,...out]}
function mFile(name,beatsPerBar,tracks){const us=Math.round(6e7/st.bpm),num=Number.isInteger(beatsPerBar)&&beatsPerBar>=1&&beatsPerBar<=32?beatsPerBar:4;
 const meta=mTrack(name,[[0,0,[0xFF,0x51,3,(us>>16)&255,(us>>8)&255,us&255]],[0,0,[0xFF,0x58,4,num,2,24,8]]]);
 const all=[meta,...tracks.map(t=>mTrack(t.name,t.evs))],n=all.length,head=[0x4D,0x54,0x68,0x64,0,0,0,6,0,1,(n>>8)&255,n&255,(PPQ>>8)&255,PPQ&255];
 return new Uint8Array([...head,...all.flat()])}
const note=(evs,tick,len,ch,key,vel)=>{evs.push([tick,1,[0x90|ch,key,vel]],[tick+len,0,[0x80|ch,key,0]])};
function mSave(bytes,base){const name=('drum-studio-'+base).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-+$/,'').slice(0,60)+'.mid';
 const url=URL.createObjectURL(new Blob([bytes],{type:'audio/midi'})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),4000);say(`Saved ${name}. Open it in GarageBand or another music app.`)}
const REPS=4;
$('p-midi').addEventListener('click',()=>{if(!pBuild())return say('Fix the chain first.');const ev=pRun&&pNext?pNext.ev:pEv,cyc=pRun&&pNext?pNext.cyc:pCyc,evs=[];
 for(let r=0;r<REPS;r++)for(const e of ev){const t=(r*cyc+e.b)*PPQ;
  if(e.pulse){note(evs,t,PPQ/8,9,42,VEL.g);continue}
  const v=e.start?VEL.a:VEL.n;if(e.lane!=='beat')note(evs,t,PPQ/8,9,76,v);if(e.lane!=='top')note(evs,t,PPQ/8,9,77,v)}
 const tag=pMode()==='linear'?$('p-groups').value:(pInfo.text||'');mSave(mFile('Drum Studio polyrhythm '+tag,cyc,[{name:'Polyrhythm (woodblocks)',evs}]),'polyrhythm '+tag)});
const GMPROG={hand:117,tom:117,tabla:117,wood:115,hat:118,marimba:12};
$('s-midi').addEventListener('click',()=>{if(!sBuild())return say('Fix the stack code first.');const L=sL,B=sCyc,prog=GMPROG[$('s-patch').value]??11;
 const tracks=L.map((l,k)=>{const ch=k,evs=[],f=sFreq(l.n),m=69+12*Math.log2(f/440),key=Math.round(m),bend=Math.max(0,Math.min(16383,Math.round(8192+(m-key)*100/200*8192)));
  evs.push([0,0,[0xC0|ch,prog]],[0,0,[0xE0|ch,bend&127,bend>>7]]);const gap=B/l.n*PPQ,len=Math.max(30,Math.min(gap*.5,PPQ));
  for(let r=0;r<REPS;r++)for(let j=0;j<l.n;j++)note(evs,r*B*PPQ+j*gap,len,ch,key,j===0?VEL.a:VEL.n);
  return{name:`Layer ${k+1}: ${l.n} notes, ${HNAME(l.n)||'harmonic '+l.n}${l.b?', beat':''}${l.m?', muted':''}`,evs}});
 mSave(mFile('Drum Studio harmonic stack '+sInfo.text,B,tracks),'stack '+sInfo.text)});
const GMDRUM={'':[38],o:[63],s:[62],b:[64],h:[64],p:[62],n:[60],e:[61],d:[60,61],k:[37],l:[36],r:[37],c:[42],w:[46],f:[44],y:[76],v:[56],z:[70]};
$('f-midi').addEventListener('click',()=>{const n=fTotal();if(!n)return;const step=PPQ/f.sub,evs=[];
 for(let r=0;r<REPS;r++)for(let i=0;i<n;i++){const l=fLvl(i);if(l==='m'||!VEL[l])continue;for(const key of(GMDRUM[f.inst[i]||'']||GMDRUM['']))note(evs,(r*n+i)*step,Math.max(30,step/2),9,key,VEL[l])}
 mSave(mFile('Drum Studio phrase',f.beats,[{name:'Phrase (drums)',evs}]),`phrase ${f.bars} bars`)});
}
