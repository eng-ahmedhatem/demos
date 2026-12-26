/* WA Hotels — site scripts. Vanilla JS; every block checks its elements exist so the file runs on any page. */
(()=>{
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
window.dataLayer=window.dataLayer||[];
const track=(event,d={})=>window.dataLayer.push(Object.assign({event},d));

/* Rooms (sample data) */
const rooms=[
  {n:'ستاندرد كينج',s:'rooms-standard-king',img:'assets/img/room-a.webp',alt:'غرفة بسرير كينج',cat:'room',area:32,bed:'سرير كينج',v:'إطلالة على المدينة',p:390,f:1},
  {n:'ستاندرد توين',s:'rooms-standard-twin',img:'assets/img/room-b.webp',alt:'غرفة بسريرين منفصلين',cat:'room',area:35,bed:'سريران منفصلان',v:'إطلالة على المدينة',p:410},
  {n:'ديلوكس كينج',s:'rooms-deluxe',img:'assets/img/lounge.webp',alt:'غرفة واسعة بجلسة',cat:'room',area:46,bed:'سرير كينج',v:'إطلالة على المسبح',p:472,f:1},
  {n:'سوبيريور',s:'rooms-superior',img:'assets/img/room-a.webp',alt:'غرفة سوبيريور',cat:'room',area:57,bed:'سرير كينج',v:'إطلالة على المدينة',p:513},
  {n:'الغرفة التنفيذية',s:'rooms-executive',img:'assets/img/lounge.webp',alt:'صالة وغرفة نوم منفصلة',cat:'room',area:70,bed:'سرير كينج',v:'صالة وغرفة نوم منفصلة',p:595},
  {n:'جناح جونيور',s:'rooms-junior-suite',img:'assets/img/lobby.webp',alt:'جناح بصالة جلوس منفصلة',cat:'suite',area:47,bed:'سرير كينج',v:'صالة وحمّامان',p:697,f:1},
  {n:'WA كلوب',s:'rooms-wa-club',img:'assets/img/room-b.webp',alt:'جناح واسع بجلسة',cat:'suite',area:72,bed:'سرير كينج',v:'إطلالة على المدينة',p:738},
  {n:'جناح WA',s:'rooms-wa-suite',img:'assets/img/room-b.webp',alt:'جناح بصالة وغرفة نوم منفصلة',cat:'suite',area:62,bed:'سرير كينج',v:'صالة وحمّامان',p:1025,f:1}
];
const amen=[['snowflake','تكييف'],['tv','تلفزيون'],['bottle-droplet','ميني بار'],['mug-hot','أدوات شاي وقهوة']];
const rg=$('#rgrid'),rlist=rg&&rg.dataset.featured!==undefined?rooms.filter(r=>r.f):rooms;
if(rg)rg.innerHTML=rlist.map(r=>`
  <article class="room" data-item data-cat="${r.cat}" data-fam="false" data-acc="false">
    <div class="photo" data-alt="${r.alt}"><img src="${r.img}" alt="${r.alt}" width="1464" height="823" loading="lazy" decoding="async">
      <span class="rcat">${ic(r.cat==='suite'?'crown':'bed')} ${r.cat==='suite'?'جناح':'غرفة'}</span>
      <span class="rprice"><small>تبدأ من</small><b class="num">${r.p.toLocaleString("en")}</b> <span>ر.س / الليلة</span></span>
    </div>
    <div class="rbody">
      <h3>${r.n}</h3>
      <div class="rspecs"><span><svg class="i" aria-hidden="true"><use href="#i-up-right-and-down-left-from-center"/></svg>${r.area} م²</span><span><svg class="i" aria-hidden="true"><use href="#i-bed"/></svg>${r.bed}</span><span><svg class="i" aria-hidden="true"><use href="#i-mountain-city"/></svg>${r.v}</span></div>
      <div class="amen" aria-label="في الغرفة">${amen.map(a=>`<span title="${a[1]}">${ic(a[0])}<span class="sr-only">${a[1]}</span></span>`).join('')}</div>
      <p class="tax">سعر الحجز المباشر لليلة، قبل الضريبة</p>
      <div class="racts"><button type="button" class="btn btn-gold" data-book data-event="booking_open" data-room="${r.n}">احجز هذه الغرفة</button><a href="${r.s}.html" class="btn btn-line" data-event="room_view">التفاصيل</a></div>
    </div>
  </article>`).join('');
$$('.fbtn').forEach(b=>b.addEventListener('click',()=>{
  $$('.fbtn').forEach(x=>x.setAttribute('aria-pressed',x===b));
  const f=b.dataset.f;
  $$('.room').forEach(r=>{const show=f==='all'||(f==='family'?r.dataset.fam==='true':f==='access'?r.dataset.acc==='true':r.dataset.cat===f);r.classList.toggle('hide',!show);if(show){r.animate?.([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.16,1,.3,1)'});}});
  const em=$('#rg-empty');if(em)em.hidden=!!$$('.room:not(.hide)',$('#rgrid')).length;
}));

/* Image fade-in */
$$('.photo img[loading=lazy]').forEach(i=>{if(i.complete&&i.naturalWidth)return;i.classList.add('lz');i.addEventListener('load',()=>i.classList.add('ok'),{once:true});});
/* Image fallback */
$$('.photo img').forEach(i=>i.addEventListener('error',()=>{i.remove();i.closest('.photo')?.classList.add('fail');}));

/* Header */
const hdr=$('#hdr');const onS=()=>hdr.classList.toggle('shrink',scrollY>40);const sp=$('#sprog');const max=document.documentElement.scrollHeight-innerHeight;if(sp)sp.style.transform=`scaleX(${max>0?scrollY/max:0})`;$('#totop')?.classList.toggle('show',scrollY>innerHeight);
addEventListener('scroll',onS,{passive:true});onS();

/* Dropdowns (header) */
const dds=$$('.nav .dd');
const ddSet=(d,o)=>{const b=$('.dd-btn',d),m=$('.dd-menu',d);b.setAttribute('aria-expanded',o);m.classList.toggle('open',o);};
const ddAll=(except)=>dds.forEach(d=>{if(d!==except)ddSet(d,false);});
dds.forEach(d=>{const b=$('.dd-btn',d);let t;
  b.addEventListener('click',e=>{e.stopPropagation();const o=b.getAttribute('aria-expanded')!=='true';ddAll(d);ddSet(d,o);});
  d.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches){clearTimeout(t);ddAll(d);ddSet(d,true);}});
  d.addEventListener('mouseleave',()=>{if(matchMedia('(hover:hover)').matches)t=setTimeout(()=>ddSet(d,false),160);});
  d.addEventListener('focusout',e=>{if(!d.contains(e.relatedTarget))ddSet(d,false);});});
document.addEventListener('click',e=>{if(!e.target.closest('.nav .dd'))ddAll();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=dds.find(d=>$('.dd-btn',d).getAttribute('aria-expanded')==='true');if(o){ddSet(o,false);$('.dd-btn',o).focus();}}});
/* Current page in nav, drawer and footer */
{const here=(location.pathname.split('/').pop()||'index.html');
  $$('.nav a[href], #drawer nav a[href], .fcols a[href]').forEach(a=>{const h=a.getAttribute('href');if(h===here){a.setAttribute('aria-current','page');a.classList.add('cur');const dd=a.closest('.dd');if(dd)$('.dd-btn',dd).classList.add('cur');const det=a.closest('#drawer details');if(det)det.open=true;}});
  if(/^rooms/.test(here)){const rb=$('.dd--rooms .dd-btn');if(rb)rb.classList.add('cur');}}

/* Focus trap */
let last=null;
const trap=(root,e)=>{if(e.key!=='Tab')return;const f=$$('a[href],button:not([disabled]),input,summary',root).filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],b=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();b.focus();}else if(!e.shiftKey&&document.activeElement===b){e.preventDefault();a.focus();}};

/* Drawer */
const dr=$('#drawer'),mb=$('#menu-btn');
const drawer=o=>{dr.classList.toggle('open',o);dr.setAttribute('aria-hidden',!o);mb.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';if(o){last=document.activeElement;setTimeout(()=>$('.panel button',dr).focus(),60);}else last&&last.focus();};
mb.addEventListener('click',()=>drawer(true));
$$('[data-close-drawer]',dr).forEach(x=>x.addEventListener('click',()=>drawer(false)));
dr.addEventListener('keydown',e=>{if(e.key==='Escape')drawer(false);trap($('.panel',dr),e);});

/* Toast */
let tt;const toast=m=>{if(!$('#toast'))return;$('#toast-m').textContent=m;$('#toast').classList.add('show');clearTimeout(tt);tt=setTimeout(()=>$('#toast').classList.remove('show'),3200);};


/* ===== Booking: bar + sheet → Swiftbook (no iframe, no results modal) ===== */
const BK={
  base:'https://www.swiftbook.io/inst/#home',
  propertyId:'863NTILbAJ5I278LDdZuiA1oytzklQzdIUJxcBA6M4xX5MHcUwNzc=', // [OPEN] final PROPERTY_ID, one place only
  maxRooms:4,
  maxAdults:null,      // [OPEN] max adults per room (null = no cap until the client confirms)
  maxChildren:null,    // [OPEN] max children per room
  longStayNights:null  // [OPEN] nights that count as a long stay
};
const PAGE=(location.pathname.split('/').pop().replace(/\.html$/,'')||'index').replace(/^index$/,'home');
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10);};
const today=new Date();today.setHours(0,0,0,0);
const arRooms=n=>n===1?'غرفة واحدة':n===2?'غرفتان':n+' غرف';
const arAdults=n=>n===1?'بالغ واحد':n===2?'بالغان':n<=10?n+' بالغين':n+' بالغًا';
const arKids=n=>n===1?'طفل واحد':n===2?'طفلان':n<=10?n+' أطفال':n+' طفلًا';
const dFmt=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{weekday:'short',day:'numeric',month:'long'});
const mobileQ=matchMedia('(max-width:767px)');
function initBooking(f){
  const ci=$('[name=checkin]',f),co=$('[name=checkout]',f),err=$('.err',f),msg=$('.bk-msg',f);
  const gbox=$('.fld-g',f),btn=$('.rg-btn',f),pop=$('.rg-pop',f),list=$('.rg-rooms',f),sum=$('.rg-sum',f),add=$('.rg-add',f);
  let rs=[{a:2,c:0}];
  ci.min=iso(today);ci.value=iso(today);
  const plus1=v=>{const d=new Date(v+'T00:00');d.setDate(d.getDate()+1);return iso(d);};
  co.min=plus1(ci.value);co.value=co.min;
  const show=()=>[ci,co].forEach(i=>{const el=$('.shown',i.closest('.fld'));el.textContent=i.value?dFmt.format(new Date(i.value+'T00:00')):'اختر التاريخ';el.classList.toggle('empty',!i.value);});
  const nights=()=>Math.round((new Date(co.value+'T00:00')-new Date(ci.value+'T00:00'))/864e5);
  const tot=k=>rs.reduce((s,r)=>s+r[k],0);
  const summary=()=>{let t=arRooms(rs.length)+'، '+arAdults(tot('a'));const c=tot('c');if(c)t+='، '+arKids(c);return t;};
  const note=()=>{const long=BK.longStayNights&&ci.value&&co.value&&nights()>=BK.longStayNights;msg.hidden=!(rs.length>=BK.maxRooms||long);};
  const row=(i,k,label,v,min,max)=>`<div class="rg-row"><span>${label}</span><div class="ctr"><button type="button" class="step" data-i="${i}" data-k="${k}" data-d="-1" aria-label="إنقاص ${label}، الغرفة ${i+1}"${v<=min?' disabled':''}>${ic('minus')}</button><output aria-live="polite">${v}</output><button type="button" class="step" data-i="${i}" data-k="${k}" data-d="1" aria-label="زيادة ${label}، الغرفة ${i+1}"${max!=null&&v>=max?' disabled':''}>${ic('plus')}</button></div></div>`;
  const render=()=>{list.innerHTML=rs.map((r,i)=>`<fieldset class="rg-room"><legend><span>الغرفة ${i+1}</span>${rs.length>1?`<button type="button" class="rg-rm" data-rm="${i}">حذف</button>`:''}</legend>${row(i,'a','البالغون',r.a,1,BK.maxAdults)}${row(i,'c','الأطفال',r.c,0,BK.maxChildren)}</fieldset>`).join('');
    sum.textContent=summary();add.disabled=rs.length>=BK.maxRooms;note();};
  list.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();
    if(b.dataset.rm!==undefined){rs.splice(+b.dataset.rm,1);render();add.focus();return;}
    const i=+b.dataset.i,k=b.dataset.k,d=+b.dataset.d,min=k==='a'?1:0,max=k==='a'?BK.maxAdults:BK.maxChildren;
    let v=rs[i][k]+d;v=Math.max(min,v);if(max!=null)v=Math.min(max,v);rs[i][k]=v;render();
    const same=$(`[data-i="${i}"][data-k="${k}"][data-d="${d}"]`,list);(same&&!same.disabled?same:$(`[data-i="${i}"][data-k="${k}"]:not([disabled])`,list))?.focus();});
  add.addEventListener('click',()=>{if(rs.length<BK.maxRooms){rs.push({a:1,c:0});render();$$('.rg-room',list).pop()?.querySelector('button:not([disabled])')?.focus();}});
  const openPop=()=>{if(mobileQ.matches&&pop.parentNode!==document.body)document.body.append(pop);pop.hidden=false;btn.setAttribute('aria-expanded','true');f.classList.add('rg-open');if(mobileQ.matches)document.body.classList.add('rg-lock');setTimeout(()=>$('button:not([disabled])',list)?.focus(),30);};
  const closePop=(back=true)=>{if(pop.hidden)return;pop.hidden=true;if(pop.parentNode!==gbox)gbox.append(pop);btn.setAttribute('aria-expanded','false');f.classList.remove('rg-open');document.body.classList.remove('rg-lock');if(back)btn.focus();};
  btn.addEventListener('click',e=>{e.stopPropagation();pop.hidden?openPop():closePop();});
  gbox.addEventListener('click',e=>{if(e.target===gbox||e.target.closest('.lbl'))pop.hidden?openPop():closePop();});
  $('.rg-x',pop).addEventListener('click',()=>closePop());$('.rg-done',pop).addEventListener('click',()=>closePop());
  pop.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();closePop();}else trap(pop,e);});
  document.addEventListener('click',e=>{if(!pop.hidden&&e.target.isConnected&&!gbox.contains(e.target)&&!pop.contains(e.target))closePop(false);});
  const valid=showErr=>{let m='',bad=null;[ci,co].forEach(i=>i.closest('.fld').classList.remove('bad'));
    if(!ci.value){m='اختر تاريخ الوصول.';bad=ci;}
    else if(ci.value<iso(today)){m='تاريخ الوصول يجب أن يكون اليوم أو بعده.';bad=ci;}
    else if(!co.value){m='اختر تاريخ المغادرة.';bad=co;}
    else if(co.value<=ci.value){m='تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول.';bad=co;}
    if(bad)bad.closest('.fld').classList.add('bad');if(showErr||err.textContent)err.textContent=m;return bad;};
  ci.addEventListener('change',()=>{if(ci.value){co.min=plus1(ci.value);if(!co.value||co.value<=ci.value)co.value=co.min;}show();valid(false);note();});
  co.addEventListener('change',()=>{show();valid(false);note();});
  [ci,co].forEach(i=>i.closest('.fld').addEventListener('click',e=>{if(e.target!==i){try{i.showPicker();}catch(_){i.focus();}}}));
  const go=e=>{e.preventDefault();const bad=valid(true);if(bad){bad.focus();return;}
    let u=`${BK.base}?propertyId=${BK.propertyId}&JDRN=Y&checkIn=${ci.value}&checkOut=${co.value}&noofrooms=${rs.length}`;
    rs.forEach((r,i)=>{u+=`&adult${i}=${r.a}&child${i}=${r.c}`;});
    u+=`&utm_source=wa-hotels.com&utm_medium=booking_bar&utm_campaign=${encodeURIComponent(PAGE)}`;
    track('booking_search',{checkin:ci.value,nights:nights(),rooms:rs.length,adults:tot('a'),children:tot('c'),page:PAGE});
    location.href=u;};
  f.addEventListener('submit',go);$('[data-go]',f).addEventListener('click',go);
  show();render();
}
$$('form[data-booking]').forEach(initBooking);

/* Booking sheet: opened by any [data-book] (header, bottom bar, room price box) */
const md=$('#modal');
function openSheet(room){if(!md)return;const r=$('.bk-room',md);if(r){r.hidden=!room;if(room)$('b',r).textContent=room;}
  last=document.activeElement;md.classList.add('open');md.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  setTimeout(()=>$('.sh-h button',md).focus(),60);track('booking_open',room?{room}:{});}
const closeSheet=()=>{md.classList.remove('open');md.setAttribute('aria-hidden','true');document.body.style.overflow='';last&&last.focus();};
if(md){$$('[data-close]',md).forEach(b=>b.addEventListener('click',closeSheet));
  md.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();else if(!e.target.closest('.rg-pop'))trap($('.sheet',md),e);});}
$$('[data-book]').forEach(b=>b.addEventListener('click',()=>{if(dr.classList.contains('open'))drawer(false);openSheet(b.dataset.room||null);}));

/* Hero slider */
if($('#slides')){
  const hero=$('.hero'),sl=$$('.slide'),sc=$$('.sc'),dots=$$('.dot'),pb=$('#h-pause');
  $$('[data-split]').forEach(el=>{const t=el.textContent.trim().split(/\s+/);el.textContent='';t.forEach((w,i)=>{const s=document.createElement('span');s.className='w';s.style.setProperty('--d',i);s.textContent=w;el.append(s);if(i<t.length-1)el.append(' ');});});
  const DUR=6500,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let cur=0,el=0,last=performance.now(),paused=reduce,hold=false;
  let seen=false;try{seen=sessionStorage.getItem('wa-intro')==='1';sessionStorage.setItem('wa-intro','1');}catch(_){}
  const intro=$('#intro');
  if(!reduce&&!seen&&intro){intro.hidden=false;hold=true;sc[0].classList.remove('on','first');sl[0].classList.remove('on');
    setTimeout(()=>{intro.classList.add('out');sl[0].classList.add('on');setTimeout(()=>sc[0].classList.add('on'),250);},1150);
    setTimeout(()=>{intro.remove();hold=false;},2300);}
  else intro?.remove();
  const bar=i=>dots[i].querySelector('.bar span');
  function go(n){cur=(n+sl.length)%sl.length;el=0;
    sc.forEach(x=>x.classList.remove('first'));sl.forEach((x,i)=>x.classList.toggle('on',i===cur));
    sc.forEach((x,i)=>{x.classList.toggle('on',i===cur);x.setAttribute('aria-hidden',i!==cur);x.querySelectorAll('a').forEach(a=>a.tabIndex=i===cur?0:-1);});
    dots.forEach((d,i)=>{d.classList.toggle('on',i===cur);d.setAttribute('aria-selected',i===cur);bar(i).style.transform=`scaleX(${i<cur?1:0})`;});}
  function loop(t){const dt=t-last;last=t;if(!paused&&!hold&&!document.hidden){el+=dt;bar(cur).style.transform=`scaleX(${Math.min(el/DUR,1)})`;if(el>=DUR)go(cur+1);}requestAnimationFrame(loop);}
  requestAnimationFrame(loop);
  const setPause=p=>{paused=p;hero.classList.toggle('paused',p);pb.setAttribute('aria-pressed',p);pb.setAttribute('aria-label',p?'تشغيل العرض التلقائي':'إيقاف العرض التلقائي');pb.innerHTML=ic(p?'play':'pause');};
  setPause(reduce);
  pb.addEventListener('click',()=>setPause(!paused));
  $('#h-next').addEventListener('click',()=>go(cur+1));
  $('#h-prev').addEventListener('click',()=>go(cur-1));
  dots.forEach((d,i)=>{d.addEventListener('click',()=>go(i));d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(cur+1);dots[cur].focus();}if(e.key==='ArrowRight'){e.preventDefault();go(cur-1);dots[cur].focus();}});});
  $('#book')?.addEventListener('focusin',()=>hold=true);$('#book')?.addEventListener('focusout',()=>hold=false);
  let x0=null;
  hero.addEventListener('pointerdown',e=>{if(e.target.closest('form,button,a'))return;x0=e.clientX;});
  hero.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>50)go(cur+(dx>0?1:-1));});
}
/* Count-up */
{
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const n=e.target,tn=n.firstChild,v=parseFloat(tn.textContent);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now();const f=t=>{const k=Math.min((t-t0)/1200,1),ease=1-Math.pow(1-k,3);tn.textContent=(v*ease).toFixed(1);if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);}),{threshold:.6});
  $$('.pcard .n').forEach(n=>io.observe(n));
}
$('#totop')?.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
/* Parallax + magnetic */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&matchMedia('(pointer:fine)').matches){
  const ps=$$('[data-par]');let tick=false;
  const par=()=>{ps.forEach(p=>{const r=p.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const c=(r.top+r.height/2-innerHeight/2)/innerHeight;p.style.setProperty('--py',(c*-40).toFixed(1)+'px');});tick=false;};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(par);}},{passive:true});par();
  $$('.btn-gold').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=(((e.clientX-r.left)/r.width-.5)*8)+'px '+(((e.clientY-r.top)/r.height-.5)*6)+'px';});b.addEventListener('pointerleave',()=>b.style.translate='');});
}
/* Marquee pause */
$$('.mpause').forEach(b=>b.addEventListener('click',()=>{const m=b.closest('.marq'),p=!m.classList.contains('paused');m.classList.toggle('paused',p);b.setAttribute('aria-pressed',p);b.setAttribute('aria-label',p?'تشغيل حركة شريط الشركاء':'إيقاف حركة شريط الشركاء');b.innerHTML=ic(p?'play':'pause');}));
/* Scrollspy */
{const links=$$('.nav>a[href^="#"]');const map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.remove('cur'));const a=map.get(e.target.id);if(a){a.classList.add('cur');}}}),{rootMargin:'-45% 0px -50% 0px'});
map.forEach((a,id)=>{const el=document.getElementById(id);if(el)io.observe(el);});}
/* Map schematic */
{const ds=$$('.dist li[data-k]');const set=k=>{ds.forEach(d=>d.classList.toggle('on',d.dataset.k===k));$$('.route,.dest').forEach(r=>r.classList.toggle('on',r.dataset.k===k));};
ds.forEach(d=>{d.addEventListener('mouseenter',()=>set(d.dataset.k));d.addEventListener('focus',()=>set(d.dataset.k));d.addEventListener('click',()=>set(d.dataset.k));});
if(ds[0])set(ds[0].dataset.k);}
/* Segments expand */
$$('.seg').forEach(g=>{const on=()=>$$('.seg').forEach(x=>x.classList.toggle('act',x===g));g.addEventListener('mouseenter',on);g.addEventListener('focus',on);});
/* Map on click */
$('#map-load')?.addEventListener('click',function(){const f=document.createElement('iframe');f.src='https://maps.google.com/maps?q=21.56698,39.22460&z=15&hl=ar&output=embed';f.title='خريطة موقع WA Hotels في التحلية';f.loading='lazy';$('#mapbox').append(f);$('.schem','#mapbox')?.remove();$('.schem-note','#mapbox')?.remove();this.closest('.mcard').remove();});

/* Footer accordion */
const mq=matchMedia('(min-width:1080px)');
const sf=()=>$$('.fcols details').forEach((d,i)=>{d.open=mq.matches||i===0;});
mq.addEventListener('change',sf);sf();
$$('.fcols details').forEach(d=>d.addEventListener('toggle',()=>{if(mq.matches&&!d.open)d.open=true;}));

/* Reveal */
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&'IntersectionObserver' in window){
  $$('.h2:not(.ev .h2)').forEach(h=>{if(h.getBoundingClientRect().top<innerHeight)return;const t=h.textContent.trim().split(/\s+/);h.textContent='';t.forEach((w,i)=>{const sp=document.createElement('span');sp.className='w';sp.style.setProperty('--d',i);sp.textContent=w;h.append(sp);if(i<t.length-1)h.append(' ');});h.classList.add('wsplit');if(h.getBoundingClientRect().top<innerHeight)h.classList.add('in');else{const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){h.classList.add('in');o.disconnect();}},{rootMargin:'0px 0px -10% 0px'});o.observe(h);}});
  const els=$$('.mark,.seg,.room,.fac-top,.fcard,.dist li,.rv,.ev,.acc-card,.faq details,.pcard');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
  els.forEach((el,i)=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el);}});
}

/* Tracking + stubs */
document.addEventListener('click',e=>{const t=e.target.closest('[data-event]');if(t&&!t.matches('[data-book],[data-go],[type=submit]'))track(t.dataset.event);});
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#"]');if(a){e.preventDefault();toast('الصفحة الداخلية دي هتتبني في المرحلة الجاية');}});

/* ===== Quote forms (weddings / meetings / catering): validation + redirect ===== */
$$('form[data-component="quote-form"]').forEach(f=>{
  const msg={req:'هذا الحقل مطلوب.',phone:'اكتب رقم جوال سعودي صحيح يبدأ بـ 05 ومكوّن من 10 أرقام.',date:'التاريخ لازم يكون في المستقبل.',num:'اكتب عدداً صحيحاً أكبر من صفر.'};
  const dateIn=f.querySelector('input[type=date]');if(dateIn){const t=new Date();t.setDate(t.getDate()+1);dateIn.min=t.toISOString().slice(0,10);}
  const check=el=>{let m='';const v=(el.value||'').trim();
    if(el.type==='radio'){const g=f.querySelectorAll(`[name="${el.name}"]`);if(el.required&&![...g].some(x=>x.checked))m=msg.req;}
    else if(el.required&&!v)m=msg.req;
    else if(v&&el.dataset.v==='phone'&&!/^05\d{8}$/.test(v.replace(/[\s-]/g,'')))m=msg.phone;
    else if(v&&el.type==='date'&&v<=new Date().toISOString().slice(0,10))m=msg.date;
    else if(v&&el.type==='number'&&!(+v>0))m=msg.num;
    const box=el.closest('.qf'),e=box?.querySelector('.err');
    if(e){e.hidden=!m;e.querySelector('span').textContent=m;}
    if(el.type!=='radio')el.setAttribute('aria-invalid',!!m);
    return !m;};
  f.querySelectorAll('input,select').forEach(el=>{el.addEventListener('blur',()=>check(el));el.addEventListener('input',()=>{if(el.getAttribute('aria-invalid')==='true')check(el);});el.addEventListener('change',()=>check(el));});
  f.addEventListener('submit',e=>{e.preventDefault();const els=[...f.querySelectorAll('input,select')].filter((x,i,a)=>x.type!=='radio'||a.findIndex(y=>y.name===x.name)===i);
    const ok=els.map(check).every(Boolean);if(!ok){f.querySelector('[aria-invalid=true],.err:not([hidden])')?.closest('.qf')?.querySelector('input,select')?.focus();return;}
    track('quote_submit',{type:f.dataset.type});const b=f.querySelector('[type=submit]');b.setAttribute('aria-busy','true');b.textContent='جارٍ الإرسال…';
    setTimeout(()=>{location.href='thank-you.html?type='+f.dataset.type;},700);});
});
/* ===== Package view: cards / compare toggle ===== */
$$('[data-component="tier-view"]').forEach(box=>{const bs=box.querySelectorAll('[data-view]');const panes=document.querySelectorAll('[data-pane]');
  bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));panes.forEach(p=>p.hidden=p.dataset.pane!==b.dataset.view);track('package_view',{view:b.dataset.view});}));});
/* ===== Lightbox (galleries) ===== */
{const lb=$('#lb');if(lb){const im=$('img',lb);let list=[],k=0;
  const show=i=>{k=(i+list.length)%list.length;im.src=list[k].src;im.alt=list[k].alt||'';};
  const open=(items,i)=>{list=items;show(i);last=document.activeElement;lb.classList.add('open');lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';setTimeout(()=>$('.lb-x',lb).focus(),40);};
  const close=()=>{lb.classList.remove('open');lb.setAttribute('aria-hidden','true');document.body.style.overflow='';last&&last.focus();};
  $$('[data-lightbox]').forEach(g=>{const btns=[...g.querySelectorAll('[data-lb]')];const items=btns.map(b=>b.querySelector('img'));btns.forEach((b,i)=>b.addEventListener('click',()=>open(items,i)));});
  $('.lb-x',lb).addEventListener('click',close);$('.lb-p',lb).addEventListener('click',()=>show(k-1));$('.lb-n',lb).addEventListener('click',()=>show(k+1));
  lb.addEventListener('click',e=>{if(e.target===lb)close();});
  lb.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(k+1);if(e.key==='ArrowRight')show(k-1);trap(lb,e);});}}
/* ===== Room gallery slider ===== */
$$('[data-component="room-gallery"]').forEach(g=>{const tr=$('.rgal__track',g),c=$('.rgal__count',g),n=tr.children.length;
  const idx=()=>Math.round(Math.abs(tr.scrollLeft)/tr.clientWidth);
  const upd=()=>{if(c)c.textContent=(idx()+1)+' / '+n;};
  $('[data-dir=next]',g)?.addEventListener('click',()=>tr.scrollBy({left:-tr.clientWidth,behavior:'smooth'}));
  $('[data-dir=prev]',g)?.addEventListener('click',()=>tr.scrollBy({left:tr.clientWidth,behavior:'smooth'}));
  tr.addEventListener('scroll',upd,{passive:true});upd();});
/* ===== Thank-you message by type ===== */
{const t=$('[data-ty]');if(t){const ty=new URLSearchParams(location.search).get('type');const map={wedding:'طلب عرض سعر الفرح',catering:'طلب الضيافة الخارجية',meeting:'طلب الاجتماع أو الفعالية','booking-request':'طلب الحجز'};if(map[ty])t.textContent=map[ty];
  const rb=$('[data-ty-ref]');if(rb&&ty==='booking-request'){const ref=(new URLSearchParams(location.search).get('ref')||'').replace(/[^A-Z0-9-]/gi,'').slice(0,20);if(ref){$('b',rb).textContent=ref;rb.hidden=false;}}}}


/* Event pages: header + bottom bar CTA becomes quote request */
if(document.body.dataset.cta==='quote'&&$('#quote')){
  $$('.hbook,.bk').forEach(b=>{const a=document.createElement('a');a.href='#quote';a.className=b.className;a.dataset.event='quote_open';a.innerHTML=ic('file-lines')+' '+(b.classList.contains('bk')||b.textContent.trim()==='احجز'?'عرض سعر':'اطلب عرض سعر');b.replaceWith(a);});
}

/* ===== Gallery filter ===== */
$$('[data-component="gallery-filter"]').forEach(w=>{const bs=$$('[data-gf]',w),it=$$('.gal__item',w);bs.forEach(b=>b.addEventListener('click',()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));it.forEach(i=>i.hidden=b.dataset.gf!=='all'&&i.dataset.cat!==b.dataset.gf);}));});

/* ===== Booking request form (long stays, packages, groups) ===== */
$$('form[data-component="booking-request"]').forEach(f=>{
  const q=new URLSearchParams(location.search),T=['long-stay','honeymoon','group','other'];
  const typ=q.get('type');if(T.includes(typ)){const r=$(`input[name="br-type"][value="${typ}"]`,f);if(r)r.checked=true;}
  const $f=id=>$('#'+id,f),ci=$f('br-in'),co=$f('br-out');
  ci.min=iso(today);co.min=iso(new Date(today.getTime()+864e5));
  ci.addEventListener('change',()=>{if(ci.value){const d=new Date(ci.value+'T00:00');d.setDate(d.getDate()+1);co.min=iso(d);}});
  const rules={
    'br-type':()=>$('input[name="br-type"]:checked',f)?'':'اختر نوع الطلب.',
    'br-name':()=>$f('br-name').value.trim().length>=2?'':'اكتب اسمك من فضلك.',
    'br-phone':()=>{const v=$f('br-phone').value.replace(/[\s-]/g,'');return /^05\d{8}$/.test(v)||/^\+\d{8,15}$/.test(v)?'':'رقم الجوال غير صحيح.';},
    'br-email':()=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($f('br-email').value.trim())?'':'البريد الإلكتروني غير صحيح.',
    'br-in':()=>!ci.value?'اختر تاريخ الوصول.':ci.value<iso(today)?'تاريخ الوصول يجب أن يكون اليوم أو بعده.':'',
    'br-out':()=>!co.value?'اختر تاريخ المغادرة.':(ci.value&&co.value<=ci.value)?'تاريخ المغادرة يجب أن يكون بعد تاريخ الوصول.':'',
    'br-rooms':()=>+$f('br-rooms').value>=1?'':'اكتب عدد الغرف.',
    'br-guests':()=>+$f('br-guests').value>=1?'':'اكتب عدد الضيوف.'};
  const touched=new Set();
  const check=id=>{const m=rules[id]();const e=$('#'+id+'-e',f);$('span',e).textContent=m;e.hidden=!m;
    const el=id==='br-type'?$f('br-type'):$f(id);el.setAttribute('aria-invalid',m?'true':'false');return !m;};
  Object.keys(rules).forEach(id=>{const el=id==='br-type'?$f('br-type'):$f(id);
    el.addEventListener(id==='br-type'?'change':'input',()=>{touched.add(id);check(id);if(id==='br-in'&&touched.has('br-out'))check('br-out');});
    if(id!=='br-type')el.addEventListener('blur',()=>{if(el.value)touched.add(id);if(touched.has(id))check(id);});});
  const btn=$('.br-submit',f),fail=$('.br-fail',f);
  const busy=b=>{btn.disabled=b;btn.classList.toggle('is-busy',b);btn.setAttribute('aria-busy',b);};
  const makeRef=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let x='';for(let i=0;i<4;i++)x+=a[Math.floor(Math.random()*a.length)];return `WA-${String(d.getFullYear()).slice(2)}${p(d.getMonth()+1)}${p(d.getDate())}-${x}`;};
  f.addEventListener('submit',async e=>{e.preventDefault();fail.hidden=true;
    const ids=Object.keys(rules);ids.forEach(id=>touched.add(id));const bad=ids.filter(id=>!check(id));
    if(bad.length){const el=bad[0]==='br-type'?$('input[name="br-type"]',f):$f(bad[0]);el.focus();return;}
    if($f('br-website').value){return;} /* honeypot: bots fill it, people never see it */
    const type=$('input[name="br-type"]:checked',f).value;busy(true);
    try{let ref;
      if(f.dataset.endpoint){ /* backend creates WA-YYMMDD-XXXX, stores the request, emails reception and guest */
        const r=await fetch(f.dataset.endpoint,{method:'POST',body:new FormData(f)});if(!r.ok)throw 0;ref=(await r.json()).ref;}
      else{await new Promise(r=>setTimeout(r,900));ref=makeRef();} /* prototype only */
      track('booking_request_submit',{type});
      location.href=`thank-you.html?type=booking-request&ref=${encodeURIComponent(ref)}`;
    }catch(_){busy(false);fail.hidden=false;}});
});
})();

/* footer: back to top */
document.querySelectorAll('[data-totop]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const r=matchMedia('(prefers-reduced-motion: reduce)').matches;window.scrollTo({top:0,behavior:r?'auto':'smooth'});const t=document.querySelector('a,button');t&&t.focus({preventScroll:true});}));
