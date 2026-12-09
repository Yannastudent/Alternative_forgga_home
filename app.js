/* FroggaBio mockup interactions (static demo, no backend) */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var mem={};
function ssGet(k){try{return sessionStorage.getItem(k)}catch(e){return mem[k]||null}}
function ssSet(k,v){try{sessionStorage.setItem(k,v)}catch(e){mem[k]=v}}
function money(n){return '$'+n.toLocaleString('en-CA',{minimumFractionDigits:2,maximumFractionDigits:2})}
function toast(msg){var t=$('#toast');if(!t)return;t.textContent=msg;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},3200)}
window.toast=toast;

/* ---------- Off-canvas menu (#1, #2, #3, #6) ---------- */
var oc=$('#oc'),ov=$('#ov'),bg=$('#burger');
var lastFocus=null;
function openOC(){lastFocus=document.activeElement;oc.classList.add('on');ov.classList.add('on');bg.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';setTimeout(function(){$('.oc-x').focus()},50)}
function closeOC(){oc.classList.remove('on');ov.classList.remove('on');bg.setAttribute('aria-expanded','false');document.body.style.overflow='';(lastFocus||bg).focus()}
if(bg){bg.addEventListener('click',openOC);ov.addEventListener('click',closeOC);$('.oc-x').addEventListener('click',closeOC);
 $$('.oc .tg').forEach(function(b){b.addEventListener('click',function(){var open=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!open));var s=document.getElementById(b.getAttribute('aria-controls'));s.classList.toggle('on',!open)})});
 document.addEventListener('keydown',function(e){
  if(!oc.classList.contains('on'))return;
  if(e.key==='Escape'){closeOC();return}
  if(e.key==='Tab'){var f=$$('a,button',oc).filter(function(x){return x.offsetParent!==null});var a=f[0],z=f[f.length-1];
   if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
 });
}

/* ---------- Generic modal helpers ---------- */
var modalFocus=null;
function openModal(id){var m=document.getElementById(id);modalFocus=document.activeElement;m.classList.add('on');var f=$('button.x',m)||$('button',m);setTimeout(function(){f&&f.focus()},30);m._trap=function(e){if(e.key==='Escape'){closeModal(id)}
 if(e.key==='Tab'){var els=$$('a,button,input',m).filter(function(x){return x.offsetParent!==null});var a=els[0],z=els[els.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}};document.addEventListener('keydown',m._trap)}
function closeModal(id){var m=document.getElementById(id);if(m.dataset.dkey){ssSet('dismiss-'+m.dataset.dkey,'1')}m.classList.remove('on');document.removeEventListener('keydown',m._trap);modalFocus&&modalFocus.focus()}
window.openModal=openModal;window.closeModal=closeModal;
$$('[data-close]').forEach(function(b){b.addEventListener('click',function(){var m=b.closest('.mo');closeModal(m.id);if(b.dataset.dismiss){ssSet('dismiss-'+b.dataset.dismiss,'1')}})});
$$('.mo').forEach(function(m){m.addEventListener('click',function(e){if(e.target===m){closeModal(m.id)}})});

/* ---------- Hero slider (no autoplay: WCAG 2.2.2) ---------- */
var sl=$$('.slide');
if(sl.length){var i=0;function show(n){i=(n+sl.length)%sl.length;sl.forEach(function(s,k){s.classList.toggle('on',k===i)});var c=$('#slcount');if(c)c.textContent='Slide '+(i+1)+' of '+sl.length}
 $('#sprev').addEventListener('click',function(){show(i-1)});$('#snext').addEventListener('click',function(){show(i+1)});show(0)}

/* ---------- Supplier carousel (About us only, #12) ---------- */
var st=$('.suptrack');
if(st){$('#cprev').addEventListener('click',function(){st.scrollBy({left:-st.clientWidth*.6,behavior:'smooth'})});$('#cnext').addEventListener('click',function(){st.scrollBy({left:st.clientWidth*.6,behavior:'smooth'})})}

/* ---------- Add to wishlist / quote (demo) ---------- */
$$('[data-wish]').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')==='true';b.setAttribute('aria-pressed',String(!on));toast(on?'Removed from wishlist':'Added to wishlist')})});
$$('[data-quote]').forEach(function(b){b.addEventListener('click',function(){var q=$('#qcount');if(q)q.textContent=String(+q.textContent+1);toast('Added to My Quote')})});
$$('[data-cart]').forEach(function(b){b.addEventListener('click',function(){var q=$('#ccount');if(q)q.textContent=String(+q.textContent+1);toast('Added to cart')})});

function plu(n,u){return n+' '+u+(n===1?'':(/(x|s)$/.test(u)?'es':'s'))}
function fillUp(have,need,cfg){
 var more=need-have,u=cfg.unit,m=$('#upsell');
 $('.upe',m).textContent=cfg.rule;
 $('.uph',m).textContent='Upgrade to '+plu(need,u);
 $('.uph2',m).innerHTML='You have <b>'+plu(have,u)+'</b> in your order. Add <b>'+more+'</b> more to unlock '+cfg.benefit+'.';
 $('#up-delta').textContent='Save '+money(cfg.save);
 $('#up-dsub').textContent='when you add '+plu(more,u);
 $('#up-foot').innerHTML='Your order: <b>'+plu(cfg.total,u)+' for '+money(cfg.pay)+'</b> &middot; you save '+money(cfg.save)+' vs regular price';
 var bt=$$('.acts2 button',m);bt[0].textContent='Continue with '+plu(have,u);bt[1].textContent='Upgrade to '+plu(need,u);
}
/* ---------- Simple product page: promo upsell popup (#17) ---------- */
var pdp=$('#pdp-promo');
if(pdp){
 var need=+pdp.dataset.need,give=pdp.dataset.give,unit=+pdp.dataset.unit,key=pdp.dataset.key;
 var qi=$('#pqty');
 $$('[data-step]').forEach(function(b){b.addEventListener('click',function(){qi.value=Math.max(1,(+qi.value||1)+(+b.dataset.step));paintBan()})});
 var ban=$('#pdp-banner');
 function paintBan(){if(!ban)return;var q=+qi.value||1;
  if(q>=need){ban.className='promo-banner ok';ban.innerHTML='<b>Promo applied!</b> '+q+' boxes \u2014 you get '+give+'.'}
  else{ban.className='promo-banner';ban.innerHTML='You have <b>'+q+'</b> of '+need+' boxes\u00a0\u2014\u00a0add <b>'+(need-q)+'</b> more to get '+give+'.'}}
 qi.addEventListener('input',paintBan);paintBan();
 $('#pdp-add').addEventListener('click',function(){
  var q=+qi.value||1;
  var c=$('#ccount');c.textContent=String(+c.textContent+1);
  if(q<need && !ssGet('dismiss-'+key)){
   var more=need-q;
   fillUp(q,need,{unit:'box',rule:'BUY '+need+', GET 1 FREE',benefit:'1 free box',save:unit,total:need+1,pay:need*unit});
   $('#up-cta').dataset.qty=need;
   openModal('upsell');
  } else toast('Added to cart');
 });
 $('#up-cta').addEventListener('click',function(){qi.value=this.dataset.qty;closeModal('upsell');toast('Quantity updated to '+this.dataset.qty+' — '+give)});
}

/* ---------- Grouped product (filter tips): live price tier (#15, #17) ---------- */
var gt=$('#gt');
if(gt){
 var BASE=+gt.dataset.base||99,PROMO=+gt.dataset.promo||89,TIER=10,gkey=gt.dataset.key||'filtertips';
 function totalQ(){return $$('.gq',gt).reduce(function(s,i){return s+(+i.value||0)},0)}
 function upd(){
  var t=totalQ(),hit=t>=TIER,p=hit?PROMO:BASE,sum=0;
  $$('tbody tr',gt).forEach(function(r){var q=+$('.gq',r).value||0;var c=$('.gp',r);c.innerHTML=hit?'<span class="old">'+money(BASE)+'</span><b>'+money(PROMO)+'</b>':'<b>'+money(BASE)+'</b>';sum+=q*p});
  var pb=$('#gbanner');
  if(hit){pb.className='promo-banner ok';pb.innerHTML='<b>Promo applied!</b> '+t+' cases at '+money(PROMO)+' each (Mix &amp; Match). You save <span class="save">'+money(t*(BASE-PROMO))+'</span>.'}
  else{pb.className='promo-banner';pb.innerHTML='You have <b>'+t+'</b> of '+TIER+' cases\u00a0\u2014\u00a0add <b>'+(TIER-t)+'</b> more to unlock '+money(PROMO)+' each.'}
  $('#gtotal').textContent=money(sum);$('#gtotq').textContent=t;
 }
 $$('[data-gstep]',gt).forEach(function(b){b.addEventListener('click',function(){var i=b.parentNode.querySelector('.gq');i.value=Math.max(0,(+i.value||0)+(+b.dataset.gstep));upd()})});
 $$('.gq',gt).forEach(function(i){i.addEventListener('input',upd)});
 upd();
 var _e=$('.upe');if(_e)_e.textContent='BUY '+TIER+', PAY '+money(PROMO)+' EACH';var _l=$$('.upl li').filter(function(x){return /Every case drops/.test(x.textContent)})[0];if(_l)_l.lastChild.textContent='Every case drops from '+money(BASE)+' to '+money(PROMO);
 $('#gadd').addEventListener('click',function(){
  var t=totalQ();if(!t){toast('Enter a quantity for at least one item');return}
  var c=$('#ccount');c.textContent=String(+c.textContent+t);ssSet('tipsp',String(PROMO));
  ssSet('tips',JSON.stringify($$('tbody tr',gt).map(function(r){return{name:$('td b',r).textContent,cat:r.children[1].textContent,size:r.children[2].textContent,qty:+$('.gq',r).value||0}}).filter(function(x){return x.qty>0})));
  if(t<TIER&&!ssGet('dismiss-'+gkey)){fillUp(t,TIER,{unit:'case',rule:'BUY '+TIER+', PAY '+money(PROMO)+' EACH',benefit:money(PROMO)+' per case',save:TIER*(BASE-PROMO),total:TIER,pay:TIER*PROMO});openModal('upsell')}else toast('Added '+t+' items to cart')
 });
 $('#up-cta').addEventListener('click',function(){var first=$$('.gq',gt).filter(function(i){return +i.value>0})[0]||$$('.gq',gt)[0];first.value=(+first.value||0)+(TIER-totalQ());upd();ssSet('tips',JSON.stringify($$('tbody tr',gt).map(function(r){return{name:$('td b',r).textContent,cat:r.children[1].textContent,size:r.children[2].textContent,qty:+$('.gq',r).value||0}}).filter(function(x){return x.qty>0})));closeModal('upsell');toast('Promo price unlocked')});
}

/* ---------- Cart (#13, #14, #16) ---------- */
var cart=$('#cart');
if(cart){
 var THRESH=300,TAX=.13;
 var saved=null;try{saved=JSON.parse(ssGet('tips')||'null')}catch(e){}
 if(saved&&saved.length){var base=$('tr[data-id=t]',cart);var tpl=base.outerHTML;var holder=base.parentNode;
  saved.forEach(function(s,i){var tr=document.createElement('tbody');tr.innerHTML=tpl;var row=tr.firstElementChild;row.dataset.id='t'+i;row.dataset.group='tips';var tp=ssGet('tipsp');if(tp)row.dataset.tierp=tp;
   $('b',row).textContent='FroggaBio Premium Filter Tips';$('.hint',row).textContent='Cat # '+s.cat+' \u00b7 '+s.name+' \u00b7 '+s.size;
   $('.cq',row).value=s.qty;if(i>0){var m=$('.pmsg',row);if(m)m.remove()}
   $('.cq',row).setAttribute('aria-label','Quantity of '+s.name);holder.insertBefore(row,base)});base.remove()}
 else{var b0=$('tr[data-id=t]',cart);if(b0)b0.dataset.group='tips'}
 var items=$$('tr[data-id]',cart).map(function(r){return{r:r,unit:+r.dataset.unit,type:r.dataset.type,need:+r.dataset.need||0,tier:+r.dataset.tier||0,tierp:+r.dataset.tierp||0}});
 function calc(){
  var sub=0,save=0,vsave=0;
  items.forEach(function(it){
   var q=+$('.cq',it.r).value||0,line,msg=$('.pmsg',it.r),unit=it.unit,txt='',ok=false,btn='';
   if(it.type==='bxgy'){var free=Math.floor(q/it.need);line=q*unit;save+=free*unit;
     if(free>0){ok=true;txt='<b>Promotion applied:</b> '+free+' free box'+(free>1?'es':'')+' added at no extra cost.'}
     var nextAt=(free+1)*it.need,more=nextAt-q;
     txt+=(ok?' ':'')+'Buy '+it.need+', get 1 free — add <b>'+more+' more</b> to get '+(free?'another':'1')+' free.';
     btn='<button class="btn o" type="button" data-add="'+more+'">Add '+more+' more</button>'}
   else if(it.type==='plain'){line=q*unit}
   else{var gq=it.r.dataset.group?items.filter(function(o){return o.r.dataset.group===it.r.dataset.group}).reduce(function(s,o){return s+(+$('.cq',o.r).value||0)},0):q;var hit=gq>=it.tier;if(hit){unit=it.tierp;ok=true;vsave+=q*(it.unit-it.tierp)}line=q*unit;
     $('.pu',it.r).innerHTML=hit?'<span class="old">'+money(it.unit)+'</span>'+money(unit)+' each':money(unit)+' each';
     if(hit)txt='<b>Promotion applied:</b> '+money(it.tierp)+' each when you buy '+it.tier+'+ (Mix &amp; Match). You save <span class="save">'+money(gq*(it.unit-it.tierp))+'</span> on '+gq+' cases.';
     else{var m=it.tier-gq;txt='Buy '+it.tier+' for '+money(it.tierp)+' each (Mix &amp; Match) instead of '+money(it.unit)+' — add <b>'+m+' more</b>.';btn='<button class="btn o" type="button" data-add="'+m+'">Add '+m+' more</button>'}}
   if(msg){msg.className='pmsg'+(ok?' ok':'');msg.innerHTML='<span>'+txt+'</span>'+btn;var bb=$('button[data-add]',msg);if(bb)bb.addEventListener('click',function(){var i=$('.cq',it.r);i.value=(+i.value||0)+(+bb.dataset.add);calc()})}
   $('.lt',it.r).textContent=money(line);sub+=line;
  });
  var after=sub-save;
  var pct=Math.min(100,after/THRESH*100),left=Math.max(0,THRESH-after);
  $('#sbar').style.width=pct+'%';$('#sbarbox').setAttribute('aria-valuenow',Math.round(pct));
  $('#smsg').innerHTML=left>0?'Add <b style="color:#b3261e">'+money(left)+'</b> more to get <b>FREE SHIPPING</b>!':'🎉 You have unlocked <b>FREE SHIPPING</b>!';
  $('#ssub').textContent=money(sub);$('#ssave').textContent='−'+money(save+vsave);
  $('#sship').textContent=left>0?'Calculated at checkout':'FREE';
  var tax=after*TAX;$('#stax').textContent=money(tax);$('#stot').textContent=money(after+tax);
  var n=items.reduce(function(s,it){return s+(+$('.cq',it.r).value||0)},0);$('#cnt').textContent=n+' items';
 }
 $$('[data-cstep]',cart).forEach(function(b){b.addEventListener('click',function(){var i=b.parentNode.querySelector('.cq');i.value=Math.max(1,(+i.value||1)+(+b.dataset.cstep));calc()})});
 $$('.cq',cart).forEach(function(i){i.addEventListener('input',calc)});
 $$('.rm',cart).forEach(function(b){b.addEventListener('click',function(){var r=b.closest('tr');items=items.filter(function(it){return it.r!==r});r.remove();calc();toast('Item removed')})});
 calc();
 $('#checkout').addEventListener('click',function(e){e.preventDefault();openModal('deal')});
 function goCk(){var lines=$$('tbody tr',cart).map(function(r){return{n:$('b',r).textContent,q:$('.cq',r).value,t:$('.lt',r).textContent}});
  ssSet('ckout',JSON.stringify({lines:lines,sub:$('#ssub').textContent,save:$('#ssave').textContent,tax:$('#stax').textContent,tot:$('#stot').textContent}));location.href='checkout.html'}
 $('#deal-add').addEventListener('click',function(){closeModal('deal');toast('Daily deal added to your cart');setTimeout(goCk,700)});
 $('#deal-go').addEventListener('click',function(){closeModal('deal');goCk()});
}

/* ---------- FAQ / misc ---------- */
$$('.faq button').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!o));document.getElementById(b.getAttribute('aria-controls')).hidden=o})});
$$('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();toast(f.dataset.demo)})});
})();

/* ---------- Accessibility options ---------- */
(function(){
var d=document,h=d.documentElement,btn=d.getElementById('a11y-btn'),pn=d.getElementById('a11y-panel');
var mem={};function get(){try{return JSON.parse(localStorage.getItem('a11y')||'{}')}catch(e){return mem}}
function put(s){try{localStorage.setItem('a11y',JSON.stringify(s))}catch(e){mem=s}}
var M={hc:'a11y-hc',ul:'a11y-ul',nm:'a11y-nm',rf:'a11y-rf'};
function apply(){var s=get();h.style.fontSize=(s.size||100)+'%';Object.keys(M).forEach(function(k){h.classList.toggle(M[k],!!s[k]);var b=d.querySelector('[data-a11y-toggle="'+k+'"]');if(b)b.setAttribute('aria-pressed',s[k]?'true':'false')})}
apply();
if(btn&&pn){function close(r){btn.setAttribute('aria-expanded','false');pn.hidden=true;if(r)btn.focus()}
btn.addEventListener('click',function(){var o=pn.hidden;pn.hidden=!o;btn.setAttribute('aria-expanded',o?'true':'false');if(o)pn.querySelector('button').focus()});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pn.hidden)close(true)});
d.addEventListener('click',function(e){if(!pn.hidden&&!e.target.closest('#a11y'))close(false)});}
Array.prototype.forEach.call(d.querySelectorAll('[data-a11y]'),function(b){b.addEventListener('click',function(){var s=get(),z=s.size||100,a=b.dataset.a11y;z=a==='size+'?Math.min(150,z+10):a==='size-'?Math.max(80,z-10):100;s.size=z;put(s);apply()})});
Array.prototype.forEach.call(d.querySelectorAll('[data-a11y-toggle]'),function(b){b.addEventListener('click',function(){var s=get(),k=b.dataset.a11yToggle;s[k]=!s[k];put(s);apply()})});
})();

/* ---------- Account popover, tabs, compare, dish table, checkout ---------- */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function money(n){return '$'+n.toLocaleString('en-CA',{minimumFractionDigits:2,maximumFractionDigits:2})}
var ab=$('#acct-btn'),ap=$('#acct-pop');
if(ab){
 function cl(f){ab.setAttribute('aria-expanded','false');ap.hidden=true;if(f)ab.focus()}
 ab.addEventListener('click',function(){var o=ap.hidden;ap.hidden=!o;ab.setAttribute('aria-expanded',o?'true':'false');if(o)$('a',ap).focus()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ap.hidden)cl(true)});
 document.addEventListener('click',function(e){if(!ap.hidden&&!e.target.closest('#acct'))cl(false)});
 ap.addEventListener('focusout',function(e){if(!ap.hidden&&e.relatedTarget&&!e.relatedTarget.closest('#acct'))cl(false)});
}
var tl=$('.tabs [role=tablist]');
if(tl){
 var tabs=$$('[role=tab]',tl);
 function sel(t,f){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on});if(f)t.focus()}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t,false)});t.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowRight')n=tabs[(i+1)%tabs.length];if(e.key==='ArrowLeft')n=tabs[(i+tabs.length-1)%tabs.length];if(e.key==='Home')n=tabs[0];if(e.key==='End')n=tabs[tabs.length-1];if(n){e.preventDefault();sel(n,true)}})});
}
var ct=$('#cmpt');
if(ct){$$('[data-rm]',ct).forEach(function(b){b.addEventListener('click',function(){var c=b.dataset.rm;$$('[data-col="'+c+'"]',ct).forEach(function(x){x.remove()});var n=$$('thead th[data-col]',ct).length;$('#cmp-n').textContent=n;if(!n)$('#cmp-msg').textContent='No products to compare. Add products from any product page.';var nx=$('.cmp-rm',ct);if(nx)nx.focus()})})}
var gd=$('#gd');
if(gd){
 function ud(){var t=0,s=0;$$('tbody tr',gd).forEach(function(r){var q=+$('.dq',r).value||0;t+=q;s+=q*(+$('.pr1',r).dataset.p)});$('#dtotq').textContent=t;$('#dtot').textContent=money(s);return t}
 $$('[data-gstep]',gd).forEach(function(b){b.addEventListener('click',function(){var i=b.parentNode.querySelector('.dq');i.value=Math.max(0,(+i.value||0)+(+b.dataset.gstep));ud()})});
 $$('.dq',gd).forEach(function(i){i.addEventListener('input',ud)});
 $('#dadd').addEventListener('click',function(){var t=ud();if(!t){toast('Enter a quantity for at least one size');return}var c=$('#ccount');c.textContent=String(+c.textContent+t);toast('Added '+t+' items to cart')});
}
var ci=$('#ck-items');
if(ci){
 var d=null;try{d=JSON.parse(sessionStorage.getItem('ckout')||'null')}catch(e){}
 if(!d)d={lines:[{n:'FroggaBio Nitrile Gloves',q:'2',t:'$37.00'},{n:'FroggaBio Premium Filter Tips',q:'1',t:'$99.00'},{n:'FroggaBio 25 mm Syringe Filters, PES',q:'1',t:'$89.00'}],sub:'$225.00',save:'\u2212$0.00',tax:'$29.25',tot:'$254.25'};
 ci.innerHTML=d.lines.map(function(l){return '<li><span>'+l.n+' <small>&times; '+l.q+'</small></span><b>'+l.t+'</b></li>'}).join('');
 $('#ck-sub').textContent=d.sub;$('#ck-save').textContent=d.save;$('#ck-tax').textContent=d.tax;
 var tv=parseFloat(String(d.tot).replace(/[^0-9.]/g,''))||0;$('#ck-tot').textContent=money(tv+14.95);
 var pb=$('[data-demo-btn]');if(pb)pb.addEventListener('click',function(){toast('Order placed (demo)')});
}
})();

/* ---------- Quick view + store links ---------- */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function money(n){return '$'+n.toLocaleString('en-CA',{minimumFractionDigits:2,maximumFractionDigits:2})}
function tst(m){var t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},3200)}
$$('[data-store]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();tst('Store switching is not part of this mockup')})});

var m=document.createElement('div');m.className='mo';m.id='qv';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','qv-t');
m.innerHTML='<div class="md qvm"><button class="x" type="button" data-close aria-label="Close quick view">&times;</button><div class="qvb"><img id="qv-i" src="" alt=""><div><h2 id="qv-t"></h2><div class="meta"><b id="qv-p"></b><span>SKU#: <span id="qv-s"></span></span></div><div class="stp"><button type="button" aria-label="Decrease quantity" id="qv-m">&minus;</button><input id="qv-q" type="number" min="1" value="1" aria-label="Quantity"><button type="button" aria-label="Increase quantity" id="qv-pl">+</button></div><button class="btn" type="button" id="qv-c">Add to Cart</button><button class="btn o" type="button" id="qv-qt">Add to Quote</button><a class="btn" id="qv-g" href="#">Go to product</a></div></div></div>';
document.body.appendChild(m);
m.addEventListener('click',function(e){if(e.target===m)closeModal('qv')});
$$('[data-close]',m).forEach(function(b){b.addEventListener('click',function(){closeModal('qv')})});
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-qv]');if(!b)return;ev.preventDefault();(function(){
 $('#qv-t').textContent=b.dataset.name;$('#qv-p').textContent=b.dataset.price?money(+b.dataset.price):'Price TBD';$('#qv-s').textContent=b.dataset.sku;$('#qv-i').src='img/'+b.dataset.img;$('#qv-i').alt=b.dataset.name;$('#qv-g').href=b.dataset.href;$('#qv-q').value=1;openModal('qv')})()});
$('#qv-m').addEventListener('click',function(){var q=$('#qv-q');q.value=Math.max(1,(+q.value||1)-1)});
$('#qv-pl').addEventListener('click',function(){var q=$('#qv-q');q.value=(+q.value||1)+1});
$('#qv-c').addEventListener('click',function(){var c=$('#ccount');if(c)c.textContent=String(+c.textContent+(+$('#qv-q').value||1));closeModal('qv');tst('Added to cart')});
$('#qv-qt').addEventListener('click',function(){var q=$('#qcount');if(q)q.textContent=String(+q.textContent+1);closeModal('qv');tst('Added to My Quote')});
})();

/* ---------- Compare feedback ---------- */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var mem={};function g(){try{return JSON.parse(sessionStorage.getItem('cmpset')||'[]')}catch(e){return mem.c||[]}}function s(a){try{sessionStorage.setItem('cmpset',JSON.stringify(a))}catch(e){mem.c=a}}
var badge=$('#cmpcount'),link=$('#cmplink');
var bt;function paint(flash){var n=g().length;if(!badge)return;badge.textContent=n;link.setAttribute('aria-label',n?'Compare products, '+n+' added':'Compare products');clearTimeout(bt);if(flash&&n){badge.hidden=false;bt=setTimeout(function(){badge.hidden=true},4000)}else badge.hidden=true}
function say(html){var t=$('#toast');if(!t)return;t.innerHTML=html;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},4500)}
paint();
$$('.cmp input[type=checkbox]').forEach(function(c){
 var card=c.closest('.pc'),name=card?$('h3',card).textContent:($('h1')?$('h1').textContent:'Product');
 var a=g();if(a.indexOf(name)>-1)c.checked=true;
 c.addEventListener('change',function(){var a=g(),i=a.indexOf(name);
  if(c.checked&&i<0){a.push(name);s(a);paint(true);say('<b>Added to compare</b> &mdash; '+name+'. <a href="compare.html" style="color:#fff;text-decoration:underline">View comparison ('+a.length+')</a>')}
  else if(!c.checked&&i>-1){a.splice(i,1);s(a);paint(true);say('Removed from compare')}});
});
})();

/* ---------- Request a Demo popup ---------- */
(function(){
var d=document.getElementById('demo');if(!d)return;
var $=function(s,r){return (r||document).querySelector(s)};
var prod=($('h1')||{}).textContent||'this product';
var m=document.createElement('div');m.className='mo';m.id='demom';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','dm-t');
m.innerHTML='<div class="md dmm"><button class="x" type="button" data-close aria-label="Close">&times;</button>'+
'<div id="dm-form"><h2 id="dm-t">Request a demo</h2><p class="hint" style="margin:0 0 14px">Tell us a little about you and we&rsquo;ll arrange a demo of <b id="dm-p"></b>.</p>'+
'<form id="dm-f" novalidate><div class="fr c2"><div><label class="l" for="dm1">First name <span class="req" aria-hidden="true">*</span></label><input id="dm1" type="text" autocomplete="given-name" required></div><div><label class="l" for="dm2">Last name <span class="req" aria-hidden="true">*</span></label><input id="dm2" type="text" autocomplete="family-name" required></div></div>'+
'<div class="fr"><div><label class="l" for="dm3">Email <span class="req" aria-hidden="true">*</span></label><input id="dm3" type="email" autocomplete="email" required></div></div>'+
'<div class="fr c2"><div><label class="l" for="dm4">Company / institution</label><input id="dm4" type="text" autocomplete="organization"></div><div><label class="l" for="dm5">Preferred date (optional)</label><input id="dm5" type="date"></div></div>'+
'<div class="fr"><div><label class="l" for="dm6">Message (optional)</label><textarea id="dm6" rows="3"></textarea></div></div>'+
'<p id="dm-err" role="alert" style="color:#b3261e;margin:0 0 8px;font-weight:600"></p>'+
'<button class="btn lg w" type="submit">Request demo</button></form></div>'+
'<div id="dm-ok" hidden tabindex="-1" style="text-align:center;padding:24px 0"><h2>Thank you!</h2><p>Your demo request for <b id="dm-p2"></b> has been sent. A FroggaBio specialist will contact you shortly.</p><button class="btn lg" type="button" data-close>Close</button></div></div>';
document.body.appendChild(m);
m.addEventListener('click',function(e){if(e.target===m)closeModal('demom')});
Array.prototype.forEach.call(m.querySelectorAll('[data-close]'),function(b){b.addEventListener('click',function(){closeModal('demom')})});
d.addEventListener('click',function(){$('#dm-p').textContent=prod;$('#dm-p2').textContent=prod;$('#dm-form').hidden=false;$('#dm-ok').hidden=true;$('#dm-err').textContent='';$('#dm-f').reset();openModal('demom')});
$('#dm-f').addEventListener('submit',function(e){e.preventDefault();var bad=['dm1','dm2','dm3'].filter(function(i){var el=document.getElementById(i);return !el.value.trim()||(i==='dm3'&&el.value.indexOf('@')<1)});
 if(bad.length){$('#dm-err').textContent='Please complete the required fields (first name, last name and a valid email).';document.getElementById(bad[0]).focus();return}
 $('#dm-form').hidden=true;$('#dm-ok').hidden=false;$('#dm-ok').focus()});
})();

/* ---------- Promotions page ---------- */
(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function money(n){return '$'+n.toLocaleString('en-CA',{minimumFractionDigits:2,maximumFractionDigits:2})}
function tst(m){var t=$('#toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('on')},3200)}
var pbk=$('#pbk');
if(pbk){
 var pitems=$$('.pbi',pbk),pidx=0,ptimer=null,pPaused=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function pvis(){return Math.round(+getComputedStyle(pbk).getPropertyValue('--n'))||4}
 function pmove(){var max=Math.max(0,pitems.length-pvis());if(pidx>max)pidx=0;if(pidx<0)pidx=max;var w=pitems[0].getBoundingClientRect().width+parseFloat(getComputedStyle(pbk).columnGap||14);pbk.style.transform='translateX('+(-pidx*w)+'px)'}
 function pnext(){var max=Math.max(0,pitems.length-pvis());pidx=pidx>=max?0:pidx+1;pmove()}
 function pprev(){var max=Math.max(0,pitems.length-pvis());pidx=pidx<=0?max:pidx-1;pmove()}
 function pstart(){pstop();if(!pPaused)ptimer=setInterval(pnext,3000)}
 function pstop(){if(ptimer){clearInterval(ptimer);ptimer=null}}
 $('#pbnext').addEventListener('click',function(){pnext();pstart()});
 $('#pbprev').addEventListener('click',function(){pprev();pstart()});
 var pbs=pbk.closest('.pbs');
 pbs.addEventListener('mouseenter',pstop);pbs.addEventListener('mouseleave',function(){if(!pPaused)pstart()});
 pbs.addEventListener('focusin',pstop);pbs.addEventListener('focusout',function(){if(!pPaused)pstart()});
 window.addEventListener('resize',pmove);
 pstart();
}
var plist=$('#plist');
if(plist){
 var cards=$$('.pr',plist),keys=$$('[data-ptab]'),lastFocus=null,pm=$('#pmb'),pmenu=$('#pmenu');
 function closeM(){pmenu.hidden=true;pm.setAttribute('aria-expanded','false')}
 function setTab(id,scroll){
  var all=id==='all',n=0,found=all;
  cards.forEach(function(c){var on=all||c.id===id;c.hidden=!on;if(on){n++;found=true}});
  if(!found)return;
  keys.forEach(function(t){if(t.classList.contains('pcd'))return;var on=t.dataset.ptab===id;t.classList.toggle('on',on);if(t.getAttribute('aria-pressed')!==null)t.setAttribute('aria-pressed',on?'true':'false')});
  var inMore=$$('#pmenu [data-ptab]').filter(function(t){return t.dataset.ptab===id})[0];
  pm.classList.toggle('on',!!inMore);pm.firstChild.textContent=inMore?inMore.textContent+' ':'More ('+$$('#pmenu [data-ptab]').length+') ';
  $('#pcount').textContent=all?'Showing all '+n+' promotions':'Showing 1 promotion';
  closeM();
  if(scroll){var bar=$('.ptabbar');window.scrollTo({top:bar.getBoundingClientRect().top+window.pageYOffset-90,behavior:'smooth'});}
 }
 var lastTab=0;
 keys.forEach(function(t){t.addEventListener('dblclick',function(e){e.preventDefault()});t.addEventListener('click',function(e){var now=Date.now();if(e.detail>1||now-lastTab<700||(t.classList.contains('on')&&t.dataset.ptab!=='all')){e.preventDefault();return}lastTab=now;setTab(t.dataset.ptab,true)})});
 pm.addEventListener('click',function(){var o=pmenu.hidden;pmenu.hidden=!o;pm.setAttribute('aria-expanded',o?'true':'false');if(o){var f=$('button',pmenu);if(f)f.focus()}});
 document.addEventListener('click',function(e){if(!e.target.closest('.pmore'))closeM()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pmenu.hidden){closeM();pm.focus()}});
 pmenu.addEventListener('keydown',function(e){var b=$$('button',pmenu),i=b.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();b[(i+1)%b.length].focus()}if(e.key==='ArrowUp'){e.preventDefault();b[(i-1+b.length)%b.length].focus()}});
 if(location.hash)setTab(location.hash.slice(1),false);
 $$('button.pth[data-pth]').forEach(function(b){b.addEventListener('click',function(){var card=b.closest('.pr'),m=$('.pfm',card);m.dataset.zoom=b.dataset.pth;$('img',m).src=b.dataset.pth;$$('button.pth[data-pth]',card).forEach(function(o){var on=o===b;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on?'true':'false')})})});
 var fb=$('#fbox'),fi=$('#fbimg');
 function closeF(){fb.classList.remove('on');if(lastFocus)lastFocus.focus()}
 $$('[data-zoom]').forEach(function(b){b.addEventListener('click',function(){lastFocus=b;fi.src=b.dataset.zoom;fb.classList.add('on');$('[data-fclose]',fb).focus()})});
 $('[data-fclose]',fb).addEventListener('click',closeF);
 fb.addEventListener('click',function(e){if(e.target===fb)closeF()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&fb.classList.contains('on'))closeF()});
}
$$('.ptab').forEach(function(t){
 var need=+t.dataset.need||0,banner=$('#b-'+t.id);
 function upd(){
  var tot={},all=0;$$('tbody tr',t).forEach(function(r){var q=+(($('.pq',r)||{}).value)||0;var g=r.dataset.group;tot[g]=(tot[g]||0)+q;all+=q});
  $$('tbody tr',t).forEach(function(r){var base=+r.dataset.base,pr=+r.dataset.promo,g=r.dataset.group,hit=need&&pr&&tot[g]>=need;var c=$('.pp',r);if(!c)return;c.innerHTML=hit?'<span class="old">'+money(base)+'</span> <b>'+money(pr)+'</b>':money(base)});
  if(banner){var hits=Object.keys(tot).filter(function(g){return tot[g]>=need});
   if(hits.length){banner.className='promo-banner ok';banner.innerHTML='<b>Promo applied!</b> Promotional prices apply to the items in your order (mix &amp; match).'}
   else{banner.className='promo-banner';banner.innerHTML='Buy '+need+' cases (mix &amp; match) to get the promotional price. You have <b>'+all+'</b>.'}}
 }
 $$('[data-pstep]',t).forEach(function(b){b.addEventListener('click',function(){var i=b.parentNode.querySelector('.pq');i.value=Math.max(0,(+i.value||0)+(+b.dataset.pstep));upd()})});
 $$('.pq',t).forEach(function(i){i.addEventListener('input',upd)});
 upd();
});
$$('[data-padd]').forEach(function(b){b.addEventListener('click',function(){var t=document.getElementById(b.dataset.padd);var n=$$('.pq',t).reduce(function(s,i){return s+(+i.value||0)},0);if(!n){tst('Enter a quantity for at least one item');return}var c=$('#ccount');if(c)c.textContent=String(+c.textContent+n);tst('Added '+n+' items to cart')})});
})();

/* about page: video placeholder + photo carousel */
(function(){var v=document.getElementById('vid');if(v)v.addEventListener('click',function(){toast('On the live site the company video plays here (YouTube embed).')});
var t=document.querySelector('.gtrack');if(!t)return;document.getElementById('gprev').addEventListener('click',function(){t.scrollBy({left:-t.clientWidth,behavior:'smooth'})});document.getElementById('gnext').addEventListener('click',function(){t.scrollBy({left:t.clientWidth,behavior:'smooth'})})})();

(function(){var b=document.getElementById('chat-btn'),p=document.getElementById('chat-panel');if(!b||!p)return;
var m=document.getElementById('chat-m'),f=document.getElementById('chat-f'),i=document.getElementById('chat-i');
var R={'track':'You can track an order from My Account > Orders, or reply with your order number and your area rep will confirm its status.','quote':'Add items to My Quote and submit the request, or call 1-877-318-7277. We reply within one business day.','rep':'Your area rep can be reached at info@froggabio.com or 1-877-318-7277 (demo reply).'};
function add(c,t){var e=document.createElement('p');e.className=c;e.textContent=t;m.appendChild(e);m.scrollTop=m.scrollHeight}
function reply(t){var l=t.toLowerCase(),r=l.indexOf('track')>-1||l.indexOf('order')>-1?R.track:l.indexOf('quote')>-1?R.quote:l.indexOf('rep')>-1?R.rep:'Thanks! A FroggaBio specialist will follow up shortly. You can also email info@froggabio.com (demo reply).';setTimeout(function(){add('bot',r)},400)}
var A=document.getElementById('a11y');function close(r){p.hidden=true;b.setAttribute('aria-expanded','false');if(A)A.style.visibility='';if(r)b.focus()}
b.addEventListener('click',function(){var o=p.hidden;p.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false');if(o){var a=document.getElementById('a11y-btn');if(a&&a.getAttribute('aria-expanded')==='true')a.click();if(A)A.style.visibility='hidden';i.focus()}else if(A)A.style.visibility=''});
document.getElementById('chat-x').addEventListener('click',function(){close(true)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden)close(true)});
Array.prototype.forEach.call(document.querySelectorAll('[data-cq]'),function(q){q.addEventListener('click',function(){add('me',q.dataset.cq);reply(q.dataset.cq)})});
f.addEventListener('submit',function(e){e.preventDefault();var t=i.value.trim();if(!t)return;add('me',t);i.value='';reply(t)});
var a=document.getElementById('a11y-btn');if(a)a.addEventListener('click',function(){if(!p.hidden&&a.getAttribute('aria-expanded')==='true')close(false)});
})();

/* gallery thumbnails + arrows (filter-tips page) */
(function(){var m=document.getElementById('gmain');if(!m)return;var th=Array.prototype.slice.call(document.querySelectorAll('[data-gth]')),cur=0;
function show(n){cur=(n+th.length)%th.length;var b=th[cur];m.src=b.dataset.gth;m.alt=b.dataset.galt;th.forEach(function(o){var on=o===b;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on?'true':'false')})}
th.forEach(function(b,i){b.addEventListener('click',function(){show(i)})});
var p=document.getElementById('gprv'),n=document.getElementById('gnxt');if(p)p.addEventListener('click',function(){show(cur-1)});if(n)n.addEventListener('click',function(){show(cur+1)});
})();
