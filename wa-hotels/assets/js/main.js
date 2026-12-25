/* WA Hotels — site scripts. Vanilla JS; every block checks its elements exist so the file runs on any page. */
(()=>{
const ic=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
window.dataLayer=window.dataLayer||[];
const track=(event,d={})=>window.dataLayer.push(Object.assign({event},d));

/* Rooms (sample data) */
const rooms=[
  {n:'غرفة ديلوكس',img:'assets/img/room-a.webp',alt:'غرفة مشرقة بنوافذ واسعة',cat:'room',fam:false,area:32,bed:'سرير كينج',g:2,p:450},
  {n:'جناح العرسان',img:'assets/img/room-b.webp',alt:'جناح بسرير كبير وإضاءة دافئة',cat:'suite',fam:false,area:48,bed:'سرير كينج',g:2,p:890},
  {n:'غرفة عائلية',img:'assets/img/lounge.webp',alt:'غرفة عائلية بجلسة واسعة',cat:'room',fam:true,area:42,bed:'سريران',g:4,p:620},
  {n:'جناح جونيور',img:'assets/img/lobby.webp',alt:'جناح بصالة جلوس منفصلة',cat:'suite',fam:true,area:60,bed:'كينج + أريكة',g:3,p:780}
];
const amen=[['snowflake','تكييف'],['tv','تلفزيون'],['briefcase','مكتب'],['vault','خزنة'],['mug-hot','أدوات شاي وقهوة']];
if($('#rgrid'))$('#rgrid').innerHTML=rooms.map(r=>`
  <article class="room" data-item data-cat="${r.cat}" data-fam="${r.fam}" data-acc="false">
    <div class="photo" data-alt="${r.alt}"><img src="${r.img}" alt="${r.alt}" width="1464" height="823" loading="lazy" decoding="async">
      <span class="rcat">${ic(r.cat==='suite'?'crown':'bed')} ${r.cat==='suite'?'جناح':'غرفة'}</span>
      <span class="rprice"><small>تبدأ من</small><b class="num">${r.p}</b> <span>ر.س / الليلة</span></span>
    </div>
    <div class="rbody">
      <h3>${r.n}</h3>
      <div class="rspecs"><span><svg class="i" aria-hidden="true"><use href="#i-up-right-and-down-left-from-center"/></svg>${r.area} م²</span><span><svg class="i" aria-hidden="true"><use href="#i-bed"/></svg>${r.bed}</span><span><svg class="i" aria-hidden="true"><use href="#i-user-group"/></svg>حتى ${r.g} ضيوف</span></div>
      <div class="amen" aria-label="في الغرفة">${amen.map(a=>`<span title="${a[1]}">${ic(a[0])}<span class="sr-only">${a[1]}</span></span>`).join('')}</div>
      <p class="tax">الأسعار شاملة الضريبة</p>
      <div class="racts"><button type="button" class="btn btn-gold" data-book data-event="booking_open" data-room="${r.n}">احجز هذه الغرفة</button><a href="rooms-deluxe.html" class="btn btn-line" data-event="room_view">التفاصيل</a></div>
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

/* Dropdown */
const ddb=$('#dd-btn'),ddm=$('#dd-menu');
const dd=o=>{ddb.setAttribute('aria-expanded',o);ddm.classList.toggle('open',o);};
ddb.addEventListener('click',e=>{e.stopPropagation();dd(ddb.getAttribute('aria-expanded')!=='true');});
ddb.parentElement.addEventListener('mouseenter',()=>matchMedia('(hover:hover)').matches&&dd(true));
ddb.parentElement.addEventListener('mouseleave',()=>matchMedia('(hover:hover)').matches&&dd(false));
document.addEventListener('click',()=>dd(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ddb.getAttribute('aria-expanded')==='true'){dd(false);ddb.focus();}});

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


/* Booking bar (only on pages that have #book) */
const form=$('#book'),ci=$('#ci'),co=$('#co'),err=$('#b-err');
const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10);};
const today=new Date();today.setHours(0,0,0,0);
let g=2;const gv=$('#g-v');
const guestsText=()=>gv?gv.textContent:(g+' ضيوف');
const fmt=v=>new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{day:'numeric',month:'long'}).format(new Date(v+'T00:00'));
let valid=()=>false;
if(form){
const gm=$('#g-m'),gp=$('#g-p');
ci.min=iso(today);co.min=iso(new Date(today.getTime()+864e5));
const rg=()=>{gv.textContent=g===1?'ضيف واحد':g+' ضيوف';gm.disabled=g<=1;gp.disabled=g>=8;};
gm.addEventListener('click',()=>{g=Math.max(1,g-1);rg();});gp.addEventListener('click',()=>{g=Math.min(8,g+1);rg();});rg();
const dFmt=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{weekday:'short',day:'numeric',month:'long'});
const show=()=>[[ci,'#ci-s'],[co,'#co-s']].forEach(([i,id])=>{const el=$(id);if(i.value){el.textContent=dFmt.format(new Date(i.value+'T00:00'));el.classList.remove('empty');}else{el.textContent='اختر التاريخ';el.classList.add('empty');}});
valid=function(showErr){let m='';$('#f-in').classList.remove('bad');$('#f-out').classList.remove('bad');
  if(!ci.value){m='اختر تاريخ الوصول.';$('#f-in').classList.add('bad');}
  else if(ci.value<iso(today)){m='تاريخ الوصول لازم يكون اليوم أو بعده.';$('#f-in').classList.add('bad');}
  else if(!co.value){m='اختر تاريخ المغادرة.';$('#f-out').classList.add('bad');}
  else if(co.value<=ci.value){m='تاريخ المغادرة لازم يكون بعد تاريخ الوصول.';$('#f-out').classList.add('bad');}
  if(showErr||err.textContent)err.textContent=m;return !m;}
ci.addEventListener('change',()=>{if(ci.value){const n=new Date(ci.value+'T00:00');n.setDate(n.getDate()+1);co.min=iso(n);if(!co.value||co.value<=ci.value)co.value=iso(n);}show();valid(false);});
co.addEventListener('change',()=>{show();valid(false);});
[ci,co].forEach(i=>i.closest('.fld').addEventListener('click',e=>{if(e.target!==i){try{i.showPicker();}catch(_){i.focus();}}}));
show();
form.addEventListener('submit',e=>{e.preventDefault();if(!valid(true)){(ci.value?co:ci).focus();return;}
  const n=Math.round((new Date(co.value)-new Date(ci.value))/864e5);
  track('booking_search',{checkin:ci.value,checkout:co.value,guests:g,nights:n});open({n});});

}

/* Modal */
const md=$('#modal');
function chip(name,t){const s=document.createElement('span');s.innerHTML=ic(name);s.append(t);return s;}
let nights=0;
function renderResults(){
  const list=$('#results');const n=nights||1;
  const order=[...rooms].sort((a,b)=>(b.n===room)-(a.n===room));
  list.innerHTML=order.map(r=>`<article class="res${r.n===room?' sel':''}" data-n="${r.n}" data-p="${r.p}">
    <img src="${r.img}" alt="" width="150" height="110" loading="lazy">
    <div><h3>${r.n}${r.n===room?'<span class="tagb"><svg class="i" aria-hidden="true"><use href="#i-check"/></svg> اختيارك</span>':''}</h3>
      <div class="meta"><span><svg class="i" aria-hidden="true"><use href="#i-up-right-and-down-left-from-center"/></svg>${r.area} م²</span><span><svg class="i" aria-hidden="true"><use href="#i-bed"/></svg>${r.bed}</span><span><svg class="i" aria-hidden="true"><use href="#i-user-group"/></svg>حتى ${r.g}</span><span><svg class="i" aria-hidden="true"><use href="#i-rotate-left"/></svg>إلغاء واضح قبل الدفع</span></div></div>
    <div class="pr"><div><small>${nights?('لـ '+(n===1?'ليلة واحدة':n===2?'ليلتين':n+' ليالٍ')):'لليلة الواحدة'}</small><b><span class="num">${(r.p*n).toLocaleString('en-US')}</span> ر.س</b></div><button type="button" class="btn btn-line pick" aria-pressed="${r.n===room}">${r.n===room?'تم الاختيار':'اختيار'}</button></div>
  </article>`).join('');
  $$('.res .pick',list).forEach(b=>b.addEventListener('click',()=>{room=b.closest('.res').dataset.n;renderResults();updSum();track('booking_search',{room});}));
  updSum();
}
function updSum(){const sb=$('#sumbar');const r=rooms.find(x=>x.n===room);if(!r){sb.hidden=true;return;}sb.hidden=false;const n=nights||1;$('#sum-v').textContent=(r.p*n).toLocaleString('en-US');$('#sum-d').textContent=r.n+' · '+(nights?(n===1?'ليلة واحدة':n===2?'ليلتان':n+' ليالٍ'):'لليلة الواحدة')+' · '+guestsText();}
$('#sum-go')?.addEventListener('click',()=>toast('في النسخة الفعلية ينتقل الزائر لإتمام الحجز والدفع في Swiftbook'));
function open(d){const c=$('#chips');c.innerHTML='';nights=d?d.n:0;
  if(d){if(room)c.append(chip('bed',room));c.append(chip('calendar-o',fmt(ci.value)+' ← '+fmt(co.value)),chip('moon-o',d.n===1?'ليلة واحدة':d.n===2?'ليلتان':d.n+' ليالٍ'),chip('user-group',guestsText()));}
  else{if(room)c.append(chip('bed',room));c.append(chip('circle-info','اختر التواريخ داخل محرك الحجز'));}
  last=document.activeElement;md.classList.add('open');md.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  renderResults();
  setTimeout(()=>$('.sh-h button',md).focus(),60);track('booking_open');}
const close=()=>{md.classList.remove('open');md.setAttribute('aria-hidden','true');document.body.style.overflow='';last&&last.focus();};
$$('[data-close]',md).forEach(b=>b.addEventListener('click',close));
md.addEventListener('keydown',e=>{if(e.key==='Escape')close();trap($('.sheet',md),e);});
let room=null;
$$('[data-book]').forEach(b=>b.addEventListener('click',()=>{room=b.dataset.room||null;if(dr.classList.contains('open'))drawer(false);if(form&&ci.value&&co.value&&valid(false))form.requestSubmit();else open(null);}));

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
document.addEventListener('click',e=>{const t=e.target.closest('[data-event]');if(t&&!t.matches('[data-book],#sum-go,[type=submit]'))track(t.dataset.event);});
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
{const t=$('[data-ty]');if(t){const ty=new URLSearchParams(location.search).get('type');const map={wedding:'طلب عرض سعر الفرح',catering:'طلب الضيافة الخارجية',meeting:'طلب الاجتماع أو الفعالية'};if(map[ty])t.textContent=map[ty];}}


/* Event pages: header + bottom bar CTA becomes quote request */
if(document.body.dataset.cta==='quote'&&$('#quote')){
  $$('.hbook,.bk').forEach(b=>{const a=document.createElement('a');a.href='#quote';a.className=b.className;a.dataset.event='quote_open';a.innerHTML=ic('file-lines')+' '+(b.classList.contains('bk')||b.textContent.trim()==='احجز'?'عرض سعر':'اطلب عرض سعر');b.replaceWith(a);});
}
})();
