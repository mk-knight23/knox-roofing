/* Knox Roofing — shared site JS */
window.KNOX={phone:"2146466625",phoneFmt:"(214) 646-6625",
  reviewsUrl:"https://search.google.com/local/reviews?placeid=ChIJiaIz7oUVAHwRJzD3Upg5ouQ",
  reviews:[
    {name:"Mike Barnes",date:"7 months ago",stars:5,text:"Knox Roofing did a great job in removing our old roof and installing our new roof! The team was professional and the workmanship was first class. Dakota was extremely knowledgeable in helping us think through the options available and provided clear detailed quotes on each option. Once we decided on our roof, he mobilized immediately to get the job done quickly. The full process was efficient, thorough and expertly performed!!!"},
    {name:"Kyle Yaptangco",date:"9 months ago",stars:5,text:"Extremely fast and responsive. Musa was especially helpful, he took the time to explain everything clearly, kept me updated throughout the project, and made sure the work was done right. The crew was efficient, respectful of my property, and left everything clean when they were done. The roof looks fantastic and I couldn't be happier with the result."},
    {name:"Norah Meier-Maroulis",date:"3 months ago",stars:5,text:"We had a raccoon that got into our attic, we ended up finding Knox Roofing and they responded quickly. Estoban and Dakota were so helpful with sealing and repairing the roof. Great workmanship."},
    {name:"Lauren Barsch",date:"3 months ago",stars:5,text:"Musa and his team did a great job replacing and repairing some siding on my garage. Great communication, fair price, and finished product. I'd recommend them to family and friends."},
    {name:"Kimberly Royal",date:"3 months ago",stars:5,text:"Musa provided excellent customer service! I highly recommend Knox Roofing."},
    {name:"Work Voicemail",date:"3 months ago",stars:5,text:"Musa did a great job, on time and on budget."},
    {name:"Justin",date:"11 months ago",stars:5,text:"Couldn't be happier with our standing seam metal roof. Dakota was professional and detail-oriented, a seamless process from consultation to final inspection, and it's held up beautifully through bad weather."},
    {name:"Randy Goodwin",date:"2 years ago",stars:5,text:"Dakota coordinated the insurance estimate and handled our roof, gutters, siding, and trim. The crew was thorough and respectful throughout the whole project."},
    {name:"Heidi Malone",date:"2 years ago",stars:5,text:"The service provided by Knox Roofing (Derek Chandler) was outstanding from the initial consultation to the completion of our roof installation. Timely service, friendly staff, and outstanding pricing."}
  ]
};
(function(){var D=window.KNOX;
function $(s,r){return (r||document).querySelector(s)}
function $all(s,r){return [].slice.call((r||document).querySelectorAll(s))}
function esc(t){var d=document.createElement('div');d.textContent=t;return d.innerHTML}

/* header scroll + burger */
var hdr=$('.hdr');if(hdr)addEventListener('scroll',function(){hdr.classList.toggle('sc',scrollY>8)},{passive:true});
var b=$('#burger'),m=$('#mnav');if(b&&m){b.addEventListener('click',function(){m.classList.toggle('open')});$all('a',m).forEach(function(a){a.addEventListener('click',function(){m.classList.remove('open')})})}

/* reveal on scroll */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});$all('.reveal,.rule').forEach(function(el){io.observe(el)})}else{$all('.reveal,.rule').forEach(function(el){el.classList.add('in')})}

/* shingle/finish selector */
$all('.sw').forEach(function(s){s.addEventListener('click',function(){$all('.sw').forEach(function(x){x.setAttribute('aria-pressed','false')});s.setAttribute('aria-pressed','true');var c=$('#swcap');if(c)c.textContent=s.getAttribute('data-c')})});

/* 3D hotspots */
$all('.hot').forEach(function(h){h.addEventListener('click',function(e){e.stopPropagation();var t=$('#hottip');if(!t)return;t.textContent=h.getAttribute('data-tip');var st=h.closest('.roofstage').getBoundingClientRect(),hb=h.getBoundingClientRect();t.style.display='block';t.style.left=Math.min(hb.left-st.left+30,st.width-220)+'px';t.style.top=(hb.top-st.top)+'px'})});
document.addEventListener('click',function(){var t=$('#hottip');if(t)t.style.display='none'});

/* instant estimate */
var eb=$('#estBtn');if(eb)eb.addEventListener('click',function(){var s=+($('#estSize').value||0),mt=+($('#estMat').value||0);if(!s||!mt){$('#estOut').innerHTML='<span class="muted">Pick a roof size and material to see your range.</span>';return}var lo=Math.round(s*mt/100)*100,hi=Math.round(lo*1.32/100)*100;$('#estOut').innerHTML='<b>$'+lo.toLocaleString()+' - $'+hi.toLocaleString()+'</b><span class="muted">Ballpark range. Your free on-site inspection confirms the exact, no-obligation quote.</span><button class="btn btn-cta btn-block" style="margin-top:12px" data-open>Book my free estimate</button>';wire()});

/* before/after slider */
var ba=$('#ba'),baR=$('#baR');if(ba&&baR){function up(){ba.style.setProperty('--split',baR.value+'%')}baR.addEventListener('input',up);up()}

/* year */
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();

/* google reviews carousel */
(function(){var cars=$all('[data-greview]');if(!cars.length)return;
function star(n){return '★★★★★'.slice(0,n)}
cars.forEach(function(car){
  var track=$('.gtrack',car),dotsWrap=$('.gdots',car),prev=$('[data-gprev]',car),next=$('[data-gnext]',car);
  var html='';D.reviews.forEach(function(r){
    var ini=r.name.split(' ').map(function(w){return w[0]}).slice(0,2).join('').toUpperCase();
    html+='<a class="gcard" href="'+D.reviewsUrl+'" target="_blank" rel="noopener">'
      +'<div class="who"><div class="av">'+esc(ini)+'<span class="gmark"><span class="b1">G</span></span></div>'
      +'<div><div class="nm">'+esc(r.name)+'<svg class="vchk" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 1.8 3-.2 1 2.8 2.5 1.6-1 2.9 1 2.9-2.5 1.6-1 2.8-3-.2L12 22l-2.4-1.8-3 .2-1-2.8L3.1 16l1-2.9-1-2.9 2.5-1.6 1-2.8 3 .2z"/><path d="M10.4 14.3l-2-2 1.1-1.1.9.9 3-3 1.1 1.1z" fill="#fff"/></svg></div>'
      +'<div class="dt">'+esc(r.date)+'</div></div></div>'
      +'<div class="rstars">'+star(r.stars)+'</div>'
      +'<p class="txt">'+esc(r.text.length>180?r.text.slice(0,180).trim()+'… ':r.text+' ')+'<span class="more">Read more</span></p></a>';
  });
  track.innerHTML=html;
  function per(){return window.innerWidth>=980?3:window.innerWidth>=680?2:1}
  var pos=0;
  function pages(){return Math.max(1,Math.ceil(D.reviews.length/per()))}
  function renderDots(){var h='';for(var i=0;i<pages();i++)h+='<button class="'+(i===pos?'on':'')+'" data-gi="'+i+'" aria-label="Go to review page '+(i+1)+'"></button>';dotsWrap.innerHTML=h;$all('button',dotsWrap).forEach(function(d){d.addEventListener('click',function(){pos=+d.getAttribute('data-gi');apply()})})}
  function apply(){if(pos>=pages())pos=pages()-1;if(pos<0)pos=0;var card=$('.gcard',track);if(!card)return;var step=card.getBoundingClientRect().width+16;track.style.transform='translateX('+(-pos*step*per())+'px)';$all('button',dotsWrap).forEach(function(d,i){d.classList.toggle('on',i===pos)})}
  if(prev)prev.addEventListener('click',function(){pos--;if(pos<0)pos=pages()-1;apply()});
  if(next)next.addEventListener('click',function(){pos++;if(pos>=pages())pos=0;apply()});
  renderDots();apply();
  addEventListener('resize',function(){renderDots();apply()},{passive:true});
});
})();

/* lead modal */
var scrim=$('#scrim');
if(scrim){var body=$('#panelB'),fill=$('#pfill'),state={},step=0;
var STEPS=[{k:'issue',q:"What's going on with your roof?",opts:['Storm / hail damage','Active leak','Missing or damaged shingles','Standing-seam metal / custom metalwork','Old roof, need replacement','Just want an inspection']},{k:'address',q:'What address should we inspect?',input:1,ph:'Street address, City, TX'},{k:'urgency',q:'How urgent is it?',opts:['Emergency, active leak now','This week','Next few weeks','Just planning ahead']},{k:'insurance',q:'Is this an insurance / storm claim?',opts:['Yes, filing or considering a claim','No, paying out of pocket','Not sure, need guidance']},{k:'photo',q:'Add a roof photo? (optional)',photo:1},{k:'contact',q:'Where should we send your estimate details?',contact:1}];
function openM(seed){scrim.classList.add('open');document.body.style.overflow='hidden';state=seed?Object.assign({},seed):{};step=0;rndr()}
function close(){scrim.classList.remove('open');document.body.style.overflow=''}
function rndr(){var s=STEPS[step];fill.style.transform='scaleX('+(step/STEPS.length+0.08).toFixed(3)+')';var h='<div style="font-family:var(--fd);font-weight:700;font-size:1.25rem;margin-bottom:4px">'+s.q+'</div><div class="muted" style="font-size:.84rem;margin-bottom:15px">Step '+(step+1)+' of '+STEPS.length+'</div>';if(s.opts)s.opts.forEach(function(o){h+='<button class="opt" data-val="'+o+'">'+o+'</button>'});else if(s.input)h+='<div class="field"><input id="fin" placeholder="'+s.ph+'" value="'+(state[s.k]||'')+'"></div><button class="btn btn-cta btn-block" id="fnext">Continue</button>';else if(s.photo)h+='<div class="field"><input id="fphoto" type="file" accept="image/*"></div><div style="display:flex;gap:10px"><button class="btn btn-ghost" id="fskip">Skip</button><button class="btn btn-cta" style="flex:1" id="fnext">Continue</button></div>';else if(s.contact)h+='<div class="field"><label>Name</label><input id="c_name" placeholder="Your name"></div><div class="field"><label>Phone</label><input id="c_phone" type="tel" placeholder="(___) ___-____"></div><div class="field"><label>Preferred contact</label><select id="c_pref"><option>Text me (fastest)</option><option>Call me</option><option>Email me</option></select></div><button class="btn btn-cta btn-block" id="fdone">Book my free estimate</button><p class="muted" style="font-size:.78rem;margin-top:10px">Miss our call? We text you right back.</p>';body.innerHTML=h;$all('.opt',body).forEach(function(x){x.addEventListener('click',function(){state[s.k]=x.getAttribute('data-val');nx()})});var fn=$('#fnext',body);if(fn)fn.addEventListener('click',function(){var i=$('#fin',body);if(i){if(!i.value.trim()){i.focus();return}state[s.k]=i.value}var p=$('#fphoto',body);if(p&&p.files[0])state.photo=p.files[0].name;nx()});var sk=$('#fskip',body);if(sk)sk.addEventListener('click',nx);var fd=$('#fdone',body);if(fd)fd.addEventListener('click',function(){var n=$('#c_name',body),p=$('#c_phone',body);if(!n.value.trim()||!p.value.trim()){(n.value?p:n).focus();return}state.name=n.value;state.phone=p.value;state.pref=$('#c_pref',body).value;fin()})}
function nx(){step++;if(step<STEPS.length)rndr();else fin()}
function fin(){fill.style.transform='scaleX(1)';body.innerHTML='<div class="success"><div class="ck"><svg class="ico" style="width:30px;height:30px" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M20 6 9 17l-5-5"/></svg></div><div style="font-family:var(--fd);font-weight:700;font-size:1.4rem;margin-bottom:6px">You\'re booked in, '+(state.name?esc(state.name.split(' ')[0]):'thanks')+'!</div><p class="muted">A Knox Roofing specialist will confirm your free estimate'+(state.address?' at '+esc(state.address):'')+'. '+(state.urgency&&state.urgency.indexOf('Emergency')>-1?'We\'ve flagged this as urgent.':'')+'</p><a class="btn btn-primary btn-block" style="margin-top:13px" href="tel:'+D.phone+'">Or call now: '+D.phoneFmt+'</a><p class="muted" style="font-size:.74rem;margin-top:9px">Demo flow, submissions are simulated.</p></div>'}
window._knoxOpenM=openM;
$('#panelX').addEventListener('click',close);scrim.addEventListener('click',function(e){if(e.target===scrim)close()});
}
function wire(){$all('[data-open]').forEach(function(x){if(x._w)return;x._w=1;x.addEventListener('click',function(){var seed={};if(x.getAttribute('data-issue'))seed.issue=x.getAttribute('data-issue');if(window._knoxOpenM)window._knoxOpenM(seed)})})}
wire();window._knoxWire=wire;

/* AI assistant */
var ap=$('#aiScrim');
if(ap){var alog=$('#aiLog'),abody=$('#aiBody'),as={},ai=0;
var AI=[{ai:"I'm the Knox Roofing AI assistant. If you have storm damage I can triage it and book a free inspection fast. Is there any active leaking inside right now?",opts:['Yes, actively leaking','No active leak'],k:'leak'},{ai:"Got it. Any visible hail or wind damage outside (dented gutters, shingles or panels in the yard)?",opts:['Yes','No','Not sure'],k:'damage'},{ai:"Any interior damage, like ceiling stains?",opts:['Yes','No'],k:'interior'},{ai:"Do you need an emergency tarp or temporary repair?",opts:['Yes, urgent','No, just an inspection'],k:'tarp'},{ai:"What's the property address?",input:1,ph:'Street, City, TX',k:'address'},{ai:"Add a quick photo of the damage? (optional)",photo:1,k:'photo'},{ai:"Last step: your name and phone to confirm your free inspection.",contact:1}];
function aOpen(){ap.classList.add('open');document.body.style.overflow='hidden';as={};ai=0;alog.innerHTML='';abody.innerHTML='';aStep()}
function aClose(){ap.classList.remove('open');document.body.style.overflow=''}
function bub(t,w){var d=document.createElement('div');d.className='bub '+w;d.textContent=t;alog.appendChild(d);alog.scrollTop=alog.scrollHeight}
function aStep(){var s=AI[ai];bub(s.ai,'ai');var h='';if(s.opts)s.opts.forEach(function(o){h+='<button class="opt" data-v="'+o+'">'+o+'</button>'});else if(s.input)h='<div class="field"><input id="ain" placeholder="'+s.ph+'"></div><button class="btn btn-cta btn-block" id="anext">Send</button>';else if(s.photo)h='<div class="field"><input id="aph" type="file" accept="image/*"></div><div style="display:flex;gap:10px"><button class="btn btn-ghost" id="askip">Skip</button><button class="btn btn-cta" style="flex:1" id="anext">Send</button></div>';else if(s.contact)h='<div class="field"><input id="an" placeholder="Your name"></div><div class="field"><input id="ap2" type="tel" placeholder="Phone"></div><button class="btn btn-cta btn-block" id="adone">Book free inspection</button>';abody.innerHTML=h;$all('.opt',abody).forEach(function(x){x.addEventListener('click',function(){bub(x.getAttribute('data-v'),'me');if(s.k)as[s.k]=x.getAttribute('data-v');aNx()})});var an=$('#anext',abody);if(an)an.addEventListener('click',function(){var i=$('#ain',abody);if(i){if(!i.value.trim())return;bub(i.value,'me');as[s.k]=i.value}var p=$('#aph',abody);if(p&&p.files[0]){as.photo=p.files[0].name;bub('Photo added','me')}aNx()});var sk=$('#askip',abody);if(sk)sk.addEventListener('click',function(){bub('Skip','me');aNx()});var ad=$('#adone',abody);if(ad)ad.addEventListener('click',function(){var n=$('#an',abody),p=$('#ap2',abody);if(!n.value.trim()||!p.value.trim())return;as.name=n.value;bub(n.value+' · '+p.value,'me');aFin()})}
function aNx(){ai++;if(ai<AI.length)setTimeout(aStep,260);else aFin()}
function aFin(){abody.innerHTML='';var urgent=(as.leak&&as.leak.indexOf('Yes')>-1)||(as.tarp&&as.tarp.indexOf('Yes')>-1);bub("You're all set"+(as.name?', '+as.name.split(' ')[0]:'')+"! I've booked your free inspection"+(urgent?" and flagged it URGENT for our on-call crew, expect a fast call about emergency tarping":"")+". We'll text you to confirm, and if we miss you, we text right back.",'ai');var d=document.createElement('div');d.style.marginTop='6px';d.innerHTML='<a class="btn btn-primary btn-block" href="tel:'+D.phone+'">Call Knox Roofing now</a><p class="muted" style="font-size:.74rem;margin-top:8px">Demo assistant, responses are scripted.</p>';abody.appendChild(d)}
var fab=$('#aiFab');if(fab)fab.addEventListener('click',aOpen);$('#aiX').addEventListener('click',aClose);ap.addEventListener('click',function(e){if(e.target===ap)aClose()});['#aiFab2','#aiFab3','#triageBtn'].forEach(function(id){var el=$(id);if(el)el.addEventListener('click',aOpen)});
window._knoxAiOpen=aOpen;
}

/* video facade play (click poster to play) */
$all('[data-playbtn]').forEach(function(btn){btn.addEventListener('click',function(){var v=btn.parentNode.querySelector('video');if(v){v.play();btn.style.display='none'}})});
})();
