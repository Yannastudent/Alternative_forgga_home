/* Load the All products mega menu on every page */
(function(){if(document.querySelector('script[data-mega]'))return;return})();
/* Site-wide EN/FR switch for pages without the homepage dictionary: uses the Google Translate widget (hidden UI), remembers the choice per session. */
(function(){
 if(document.querySelector('script[src*="home.js"],.lang [data-lang]'))return;
 var fr=false;try{fr=sessionStorage.getItem('fb-lang')==='fr'}catch(e){}
 var st=document.createElement('style');st.textContent='.lng{display:inline-flex;gap:2px;padding:2px;border:1px solid #cfd2d6;border-radius:999px;margin-left:12px}.lng button{font:600 13px/1 inherit;border:0;background:none;border-radius:999px;padding:6px 11px;cursor:pointer;color:#111}.lng button[aria-pressed="true"]{background:#111;color:#fff}.goog-te-banner-frame,.skiptranslate iframe,#goog-gt-tt{display:none!important}body{top:0!important}#gt-el{display:none}';document.head.appendChild(st);
 var host=document.querySelector('.topbar .hwrap')||document.querySelector('.topbar')||document.querySelector('.acts');
 if(host){var w=document.createElement('span');w.className='lng';w.setAttribute('role','group');w.setAttribute('aria-label','Language');w.innerHTML='<button type="button" data-l="en" aria-pressed="'+(!fr)+'">EN</button><button type="button" data-l="fr" aria-pressed="'+fr+'">FR</button>';host.appendChild(w);
  w.addEventListener('click',function(ev){var b=ev.target.closest('button');if(!b)return;var l=b.getAttribute('data-l');try{sessionStorage.setItem('fb-lang',l)}catch(e){}
   var v=l==='fr'?'/en/fr':'/en/en';document.cookie='googtrans='+v+'; path=/';try{document.cookie='googtrans='+v+'; path=/; domain='+location.hostname}catch(e){}
   location.reload()})}
 if(fr){var d=document.createElement('div');d.id='gt-el';document.body.appendChild(d);
  window.gtInit=function(){new google.translate.TranslateElement({pageLanguage:'en',includedLanguages:'fr',autoDisplay:false},'gt-el')};
  var sc=document.createElement('script');sc.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.head.appendChild(sc);document.documentElement.lang='fr'}
})();
(function(){
 var bar=document.getElementById('hnavbar');if(!bar)return;
 var btns=[].slice.call(bar.querySelectorAll('button.hmt'));
 function closeAll(except){btns.forEach(function(b){if(b===except)return;b.setAttribute('aria-expanded','false');b.parentNode.classList.remove('open');var p=document.getElementById(b.getAttribute('aria-controls'));if(p)p.hidden=true})}
 function open(b){closeAll(b);b.setAttribute('aria-expanded','true');b.parentNode.classList.add('open');var pn=document.getElementById(b.getAttribute('aria-controls'));pn.hidden=false;var c=pn.querySelector('.hmm-v .hmc,.hmc');if(pn.classList.contains('hmm-v')){c.style.marginLeft='0';var inner=pn.querySelector('.hmmi').getBoundingClientRect().left;c.style.marginLeft=Math.max(0,b.parentNode.getBoundingClientRect().left-inner)+'px'}}
 function toggle(b){b.getAttribute('aria-expanded')==='true'?closeAll():open(b)}
 var timer=null;
 btns.forEach(function(b){
  b.addEventListener('click',function(){if(matchMedia('(hover:hover)').matches){open(b)}else{toggle(b)}});
  b.parentNode.addEventListener('mouseenter',function(){if(!matchMedia('(hover:hover)').matches)return;clearTimeout(timer);open(b)});
  b.parentNode.addEventListener('mouseleave',function(){if(!matchMedia('(hover:hover)').matches)return;timer=setTimeout(closeAll,180)});
  var p=document.getElementById(b.getAttribute('aria-controls'));
  p.addEventListener('mouseenter',function(){clearTimeout(timer)});
  p.addEventListener('mouseleave',function(){if(!matchMedia('(hover:hover)').matches)return;timer=setTimeout(closeAll,180)});
 });
 document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=btns.filter(function(b){return b.getAttribute('aria-expanded')==='true'})[0];if(o){closeAll();o.focus()}}});
 document.addEventListener('click',function(e){if(!bar.contains(e.target))closeAll()});
 bar.addEventListener('focusout',function(e){if(!bar.contains(e.relatedTarget))closeAll()});
})();

(function(){document.querySelectorAll('[data-hg]').forEach(function(g){var main=g.querySelector('[data-hgmain]'),bs=[].slice.call(g.querySelectorAll('.hgb')),i=0;
function show(n){i=(n+bs.length)%bs.length;main.src=bs[i].dataset.src;bs.forEach(function(b,k){if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
bs.forEach(function(b,k){b.addEventListener('click',function(){show(k)})});
g.querySelectorAll('[data-hgd]').forEach(function(a){a.addEventListener('click',function(){show(i+ +a.dataset.hgd)})})})})();
(function(){var s=document.querySelector('[data-hpb]');if(!s)return;var L=[].slice.call(s.querySelectorAll('.hpbl')),D=[].slice.call(s.querySelectorAll('.hpd button')),i=0,t;
function go(n){i=(n+L.length)%L.length;L.forEach(function(e,k){e.classList.toggle('on',k===i);e.setAttribute('aria-hidden',k!==i)});D.forEach(function(e,k){e.classList.toggle('on',k===i)})}
function auto(){}
s.querySelector('.hpp').onclick=function(){go(i-1);auto()};s.querySelector('.hpn').onclick=function(){go(i+1);auto()};
D.forEach(function(e,k){e.onclick=function(){go(k);auto()}});
s.addEventListener('focusin',function(){clearInterval(t)});s.addEventListener('mouseenter',function(){clearInterval(t)});s.addEventListener('mouseleave',auto);go(0);auto()})();
(function(){var inp=document.getElementById('q');if(!inp)return;var box=inp.closest('.search');if(!box)return;
var P=[['Premium Filter Tips','pdp-filter-tips.html','img/ft/main.jpg','$89.00'],['FroggaBio Nitrile Gloves','pdp-gloves.html','img/gloves.jpg','$18.50'],['Cell Culture Dish, TC-treated','pdp-cell-culture-dish.html','img/promo/t00.jpg','$64.00'],['Lite Filter Tips','promotions.html#froggabio-lite-tips','img/promo/t02.jpg','$49.00'],['Conical Tubes 15 mL','promotions.html#conical-tubes','img/promo/t03.jpg','$95.00'],['Optika Digital Microscope','pdp-microscope.html','img/microscope.jpg','$2,990.00'],['RedSafe Staining Solution','promotions.html#redsafe','img/promo/t10.jpg','$95.00'],['Microcentrifuge Tubes 0.5 mL','promotions.html#microcentrifuge-tubes','img/promo/t04.jpg','$29.00']];
var S=['Filter tips','Pipette tips','Nitrile gloves','Cell culture','Microscopes','Protein ladders','Centrifuge tubes','Cryovials'];
var C=[['Consumables','consumables.html'],['Instruments','instruments.html'],['Reagents','reagents.html'],['Microscopes','microscopes.html'],['Cryo Solutions','cryo-solutions.html']];
var el=document.createElement('div');el.className='ksp';el.id='ksp';el.setAttribute('role','region');el.setAttribute('aria-label','Search suggestions');box.appendChild(el);
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function hl(s,q){if(!q)return s;var i=s.toLowerCase().indexOf(q);return i<0?s:s.slice(0,i)+'<mark>'+s.slice(i,i+q.length)+'</mark>'+s.slice(i+q.length)}
function render(){var q=inp.value.trim().toLowerCase();
var s=S.filter(function(x){return !q||x.toLowerCase().indexOf(q)>-1}).slice(0,6),c=C.filter(function(x){return !q||x[0].toLowerCase().indexOf(q)>-1}),p=P.filter(function(x){return !q||x[0].toLowerCase().indexOf(q)>-1}).slice(0,6);
var h='<div class="ksp-b"><div class="ksp-l"><h3>'+(q?'Suggestions':'Popular searches')+'</h3><ul>'+(s.map(function(x){return'<li><a href="plp.html">'+hl(esc(x),q)+'</a></li>'}).join('')||'<li class="ksp-none">No suggestions</li>')+'</ul><h3>Categories</h3><ul>'+(c.map(function(x){return'<li><a href="'+x[1]+'">'+hl(x[0],q)+'</a></li>'}).join('')||'<li class="ksp-none">None</li>')+'</ul></div><div class="ksp-r"><h3>'+(q?'Products':'Trending products')+'</h3>'+(p.length?'<div class="ksp-p">'+p.map(function(x){return'<a href="'+x[1]+'"><img src="'+x[2]+'" alt="" width="56" height="56"><div><b>'+hl(x[0],q)+'</b><span>'+x[3]+'</span></div></a>'}).join('')+'</div>':'<p class="ksp-none">No products match &ldquo;'+esc(inp.value.trim())+'&rdquo;. Try a different term.</p>')+'</div></div><div class="ksp-f"><span>Search products, brands, Cat#</span><a href="plp.html">View all results'+(q?' for &ldquo;'+esc(inp.value.trim())+'&rdquo;':'')+' &rarr;</a></div>';
el.innerHTML=h}
function open(){render();el.classList.add('open')}function close(){el.classList.remove('open')}
inp.addEventListener('focus',open);inp.addEventListener('input',open);
document.addEventListener('click',function(e){if(!box.contains(e.target))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&el.classList.contains('open')){close();inp.focus()}});
box.addEventListener('focusout',function(){setTimeout(function(){if(!box.contains(document.activeElement))close()},0)})})();
/* Secure payment icons: Visa, Mastercard, Interac (Canadian debit) */
(function(){
var css='.payicons{display:inline-flex;gap:8px;align-items:center;flex-wrap:wrap}.payicons svg{display:block;height:28px;width:auto;border:1px solid #d5d9de;border-radius:5px;background:#fff}.hwhy .payrow{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:16px}.hwhy .payrow .hwi{margin:0!important}.hwhy .payicons{margin:0}.hbar .payicons{margin-left:16px}@media(max-width:640px){.hbar .hwrap{flex-wrap:wrap;justify-content:center}.hbar .payicons{margin-left:0;width:100%;justify-content:center}}';
var icons='<svg viewBox="0 0 48 30" role="img" aria-label="Visa"><rect width="48" height="30" rx="4" fill="#fff"/><text x="24" y="20.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="15" font-weight="800" font-style="italic" fill="#1a1f71" letter-spacing="-.5">VISA</text></svg>'+
'<svg viewBox="0 0 48 30" role="img" aria-label="Mastercard"><rect width="48" height="30" rx="4" fill="#fff"/><circle cx="19" cy="15" r="9" fill="#eb001b"/><circle cx="29" cy="15" r="9" fill="#f79e1b"/><path d="M24 8.2a9 9 0 0 1 0 13.6 9 9 0 0 1 0-13.6z" fill="#ff5f00"/></svg>'+
'<svg viewBox="0 0 48 30" role="img" aria-label="Interac Debit"><rect width="48" height="30" rx="4" fill="#fdb913"/><text x="24" y="19.5" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11.5" font-weight="700" fill="#1d1d1b">Interac</text></svg>';
function add(host){var s=document.createElement('span');s.className='payicons';s.setAttribute('role','group');s.setAttribute('aria-label','Accepted payment methods: Visa, Mastercard, Interac');s.innerHTML=icons;host.appendChild(s)}
function run(){var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var li=[].slice.call(document.querySelectorAll('.hwhy li')).filter(function(l){return /Secured payment/i.test(l.textContent)})[0];if(li){var hi=li.querySelector('.hwi');if(hi){var row=document.createElement('div');row.className='payrow';hi.parentNode.insertBefore(row,hi);row.appendChild(hi);add(row)}else add(li)}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();
/* Service tab (with service agreement) in the main menu, drawer and footer on every page */
(function(){
function run(){
var here=/service\.html/.test(location.pathname);
var st=document.createElement('style');st.textContent='.hml .hmi.hsv{position:relative}.hsv .hsvp{position:absolute;left:0;top:100%;min-width:230px;background:#fff;border:1px solid #d5e0d9;border-radius:10px;box-shadow:0 12px 28px rgba(4,50,30,.16);padding:8px;display:none;z-index:60}.hsv:hover .hsvp,.hsv:focus-within .hsvp{display:block}.hsvp a{display:block;padding:10px 12px;border-radius:7px;color:#0b1f15;text-decoration:none;font-weight:600;font-size:14px}.hsvp a:hover,.hsvp a:focus-visible{background:#eaf6ee}.hsvp small{display:block;font-weight:400;color:#4a5f54;font-size:12px}';document.head.appendChild(st);
var ul=document.querySelector('.hnavbar .hml');
if(ul&&!ul.querySelector('.hsv')){var li=document.createElement('li');li.className='hmi hsv';
li.innerHTML='<a class="hmb" href="service.html"'+(here?' aria-current="page"':'')+'>Service</a>';
var promo=[].slice.call(ul.children).filter(function(x){return x.querySelector('a[href="promotions.html"]')})[0];
ul.insertBefore(li,promo||null)}
var dn=document.querySelector('#oc nav > ul');
if(dn&&!dn.querySelector('#subS')){var d=document.createElement('li');
d.id='subS';d.innerHTML='<div class="row"><a href="service.html">Service</a></div>';
var pr=[].slice.call(dn.children).filter(function(x){return x.querySelector('a[href="promotions.html"]')})[0];
dn.insertBefore(d,pr||null);
}
var fc=[].slice.call(document.querySelectorAll('footer .hfg > div')).filter(function(x){var h=x.querySelector('h2');return h&&/Shopping Tools/i.test(h.textContent)})[0];
if(fc&&!fc.querySelector('a[href="service.html#agreement"]')){var a=document.createElement('a');a.href='service.html#agreement';a.textContent='Service Agreement';var pa=fc.querySelector('a[href="promotions.html"]');fc.insertBefore(a,pa?pa.nextSibling:null)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();
