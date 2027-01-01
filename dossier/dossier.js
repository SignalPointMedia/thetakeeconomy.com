/* The Dossier: how its pages turn, fit and open. Shared by every Dossier and magazine page. No storage. No network, but for two cases: a button marked data-a="embed" loads another site's own embed, and a clip card loads YouTube's player. Both load only when a reader presses (Charter C-34). */
/* The Take Economy: helpers. One classic script; assigns window.TTE. No imports, no network.
   TTE.cells(text, cols)      the cells of a stoichedon grid, as an array of strings ("" is an empty cell)
   TTE.markup(text, cols)     the same as the inner HTML of a .tte-nameplate
   TTE.stoichedon(el, opts)   set an element as a nameplate: opts = { text, cols }
   TTE.upgrade(root)          set every [data-stoichedon] under root, and wire take cards to turn over */
(function () {
  'use strict';

  var CUTS = { frieze: 16, stele: 8, seal: 4 };
  // Letters cut as circles. Attic masons cut these smaller and floated them at the middle of the cell.
  var ROUND = { 'O': 1, 'Q': 1, '\u0398': 1, '\u039F': 1, '\u03A9': 1 };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/[<]/g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Text flows across the grid one letter per cell. A space is an empty cell, except at the
  // start of a row, where the row break already does its work. "|" ends a row early.
  function cells(text, cols) {
    cols = Math.max(1, Math.floor(cols) || 16);
    var out = [];
    var rows = String(text == null ? '' : text).toUpperCase().split('|');
    for (var r = 0; r < rows.length; r++) {
      var chars = Array.from(rows[r].replace(/\s+/g, ' ').trim());
      for (var i = 0; i < chars.length; i++) {
        if (chars[i] === ' ') {
          if (out.length % cols === 0) continue;
          out.push('');
        } else {
          out.push(chars[i]);
        }
      }
      while (out.length % cols !== 0) out.push('');
    }
    return out;
  }

  function markup(text, cols) {
    var list = cells(text, cols);
    var html = '<span class="tte-nameplate__grid" aria-hidden="true">';
    for (var i = 0; i < list.length; i++) {
      var ch = list[i];
      html += ch === '' ? '<span></span>' : '<span' + (ROUND[ch] ? ' class="tte-o"' : '') + '>' + esc(ch) + '</span>';
    }
    return html + '</span>';
  }

  function stoichedon(el, opts) {
    if (!el) return el;
    opts = opts || {};
    var text = opts.text != null ? opts.text : (el.getAttribute('data-stoichedon') || el.textContent || '');
    var cut = el.getAttribute('data-cut');
    var cols = opts.cols || Number(el.getAttribute('data-cols')) || CUTS[cut] || 16;
    var plain = String(text).replace(/\|/g, '').replace(/\s+/g, ' ').trim();
    el.classList.add('tte-nameplate');
    if (!CUTS[cut] || CUTS[cut] !== cols) el.style.setProperty('--tte-cols', String(cols));
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', plain);
    if (!el.hasAttribute('href') && !el.hasAttribute('role')) el.setAttribute('role', 'img');
    el.innerHTML = markup(text, cols);
    el.setAttribute('data-ready', '');
    return el;
  }

  function turn(event) {
    var target = event.target;
    var button = target && target.closest ? target.closest('[data-tte-turn]') : null;
    if (!button) return;
    var card = button.closest('.tte-take');
    if (!card) return;
    var faces = card.querySelectorAll('.tte-take__face');
    if (faces.length < 2) return;
    var shown = null;
    for (var i = 0; i < faces.length; i++) {
      var hide = !faces[i].hidden;
      faces[i].hidden = hide;
      if (!hide) shown = faces[i];
    }
    if (shown) {
      var next = shown.querySelector('[data-tte-turn]');
      if (next) next.focus();
      card.dispatchEvent(new CustomEvent('tte:turn', { bubbles: true, detail: { face: shown.getAttribute('data-face') || '' } }));
    }
  }

  var wired = false;
  function upgrade(root) {
    root = root || document;
    var list = root.querySelectorAll('[data-stoichedon]:not([data-ready])');
    for (var i = 0; i < list.length; i++) stoichedon(list[i]);
    if (!wired) {
      wired = true;
      document.addEventListener('click', turn);
    }
  }

  window.TTE = { cuts: CUTS, cells: cells, markup: markup, stoichedon: stoichedon, upgrade: upgrade };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { upgrade(document); });
  } else {
    upgrade(document);
  }
})();
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const sc=$('#scroller'),stage=$('#stage'),coach=$('#coach'),over=$('#over'),stops=$('#stops');
const mq=q=>window.matchMedia?matchMedia(q):{matches:false};
const wideQ=mq('(min-width:880px) and (min-aspect-ratio:11/10)'),calmQ=mq('(prefers-reduced-motion:reduce)');
let part=0,cur=0,H=1,anim=null,S=[],T=[],step=-1;
function group(){S=$$('.show').filter(e=>+e.dataset.p===part);T=$$('.tell').filter(e=>+e.dataset.p===part);
 $$('.show,.tell').forEach(e=>{e.classList.remove('on');e.inert=true;wipe(e)});
 stops.innerHTML=T.map(()=>'<div class="stop"></div>').join('')}
function measure(){H=sc.clientHeight||innerHeight||800;const r=document.body.style;r.setProperty('--H',H+'px');r.setProperty('--SH',Math.round((H-48)*.39)+'px');
 T.forEach(fitTell);S.forEach(fitShow);
 sc.scrollTop=cur*H;render()}
/* fit: first the size of the type in Tell, then the parts marked t1 to t3 and k1 to k3 are left out. c4 leaves a line and a button. What is left out opens in the sheet */
const left=t=>$$('.carry',t).filter(e=>(e.matches('.t1')&&t.classList.contains('c1'))||(e.matches('.t2')&&t.classList.contains('c2'))||(e.matches('.t3')&&t.classList.contains('c3')));
const over1=n=>n.scrollHeight>n.clientHeight+1,lv=(e,l)=>[1,2,3,4].forEach(i=>e.classList.toggle('c'+i,l>=i));
const gone=t=>{const w=$('.tte-cover__words',S[T.indexOf(t)]);return w&&getComputedStyle(w).display==='none'?$$('.tte-deck,.tte-cover__status',w):[]};
function fitTell(t){const n=t.firstElementChild;const at=k=>{t.style.setProperty('--fs',(k/100).toFixed(2));return !over1(n)};for(let l=0;l<4;l++){lv(t,l);t.classList.toggle('rest',!!$('.rst',t)&&(left(t).length>0||gone(t).length>0));if(at(84)){n.classList.remove('spill');for(let k=100;!at(k)&&k>84;)k-=2;return}}n.classList.add('spill')}
function fitShow(s){const vs=$$('.view',s),was=vs.find(v=>v.classList.contains('on'));if(!was)return;
 vs.forEach(v=>{vs.forEach(x=>x.classList.toggle('on',x===v));v.classList.remove('spill');lv(v,0);mark(s);let l=0;while(over1(v)&&l<4){lv(v,++l);mark(s)}v.classList.toggle('spill',over1(v))});
 vs.forEach(x=>x.classList.toggle('on',x===was));mark(s)}
function mark(s){const v=$('.view.on',s),t=T[S.indexOf(s)],hd=$('.s-head .tte-label',s);if(hd){hd.dataset.w=hd.dataset.w||hd.textContent;hd.textContent=v&&v.dataset.h&&v.classList.contains('c2')?v.dataset.h:hd.dataset.w}s.classList.toggle('has',!!v&&!$('.opn',v)&&!(v.classList.contains('c4')&&$('button.kx',v))&&(v.classList.contains('c1')||left(t).length>0))}
function wipe(e){const s=e.style;s.transform=s.clipPath=s.opacity=s.zIndex=s.filter=''}
function render(){const n=T.length,p=Math.max(0,Math.min(n-1,sc.scrollTop/H));let k=Math.floor(p+.0005),t=p-k;if(t<.001||k>=n-1)t=0;if(t>.999){k++;t=0}
 for(let i=0;i<n;i++){const on=i===k||(t>0&&i===k+1),live=i===Math.round(p);S[i].classList.toggle('on',on);T[i].classList.toggle('on',on);wipe(S[i]);wipe(T[i]);S[i].inert=T[i].inert=!live}
 if(t>0){const a=T[k],b=T[k+1],x=S[k+1];b.style.zIndex=1;a.style.zIndex=6;x.style.zIndex=6;
  if(calmQ.matches){a.style.zIndex=1;b.style.zIndex=6;b.style.opacity=x.style.opacity=t}
  else if(wideQ.matches){const d=t*180,f=Math.sin(d*Math.PI/180);a.style.transform=`rotateY(${-d}deg)`;x.style.transform=`rotateY(${180-d}deg)`;a.style.filter=x.style.filter=`brightness(${(1-.2*f).toFixed(3)})`}
  else{a.style.clipPath=`inset(0 0 ${(t*100).toFixed(1)}% 0)`;x.style.opacity=t}}
 const c=Math.round(p);if(c!==cur){cur=c;shut();if(step>=0&&STEPS[step].at()!==cur&&!anim)endGuide()}}
let tick=false;sc.addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;render()})}},{passive:true});
function go(i,q){i=Math.max(0,Math.min(T.length-1,i));const from=sc.scrollTop,to=i*H;if(Math.abs(to-from)<1){render();return}
 if(anim)cancelAnimationFrame(anim);const ms=calmQ.matches||q?1:Math.min(1200,640+200*(Math.abs(to-from)/H-1)),t0=performance.now();sc.style.scrollSnapType='none';
 const f=now=>{const x=Math.min(1,Math.max(0,(now-t0)/ms)),e=x<.5?4*x*x*x:1-Math.pow(2-2*x,3)/2;sc.scrollTop=from+(to-from)*e;render();if(x<1)anim=requestAnimationFrame(f);else{anim=null;sc.scrollTop=to;render();setTimeout(()=>{if(!anim)sc.style.scrollSnapType=''},60)}};anim=requestAnimationFrame(f)}
function open(p,i){if(!$$('.tell').some(t=>+t.dataset.p===p))return;shut();if(p!==part){if(anim){cancelAnimationFrame(anim);anim=null;sc.style.scrollSnapType=''}part=p;cur=0;group();measure();sc.scrollTop=0;cur=i;sc.scrollTop=i*H;render()}else go(i)}
let from=null;
function shut(){over.classList.remove('on');$$('iframe',over).forEach(f=>f.remove())}
function back(){const on=over.classList.contains('on');shut();if(on&&from&&from.isConnected)from.focus({preventScroll:true})}
function sheet(id,by){const same=over.classList.contains('on')&&id!=='o-view'&&!$('#'+id).hidden;endGuide();if(same)return back();['o-toc','o-notes','o-view'].forEach(x=>$('#'+x).hidden=x!==id);from=by||$('#tocb');
 $$('#o-toc [data-go]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===part+','+cur));over.classList.add('on');over.scrollTop=0;$('[data-a=close]',$('#'+id)).focus({preventScroll:true})}
/* the whole of what Show holds now, with anything Tell left out */
function full(by){const v=$('.view.on',S[cur]),t=T[cur];if(!v)return;const m=v.firstElementChild.cloneNode(true),h=m.querySelector(':scope>h3'),box=$('#o-view');
 const title=h&&!h.classList.contains('k1')?h.textContent:($('.pick[aria-pressed=true] .t,.pick[aria-pressed=true] span',t)||$('h2,h1',t)).textContent;if(h&&!h.classList.contains('k1'))h.remove();
 $$('.tte-take',m).forEach(c=>{$$('[data-face]',c).forEach(f=>f.hidden=false);$$('.tte-take__foot',c).forEach(f=>f.remove())});
 $$('[id]',m).forEach(e=>e.id+='-s');$$('label[for]',m).forEach(e=>e.htmlFor+='-s');
 box.innerHTML='<div class="top"><span class="tte-label tte-label--sm"></span><button class="tte-btn tte-btn--line" type="button" data-a="close">Close</button></div><h2></h2><div class="view"></div>';
 $('.top span',box).textContent=($('.s-head .tte-label',S[cur]).dataset.w||'');$('h2',box).textContent=title;$('.view',box).append(m);
 const x=left(t);if(x.length){const d=document.createElement('div');d.className='also';d.innerHTML='<span class="tte-label tte-label--sm">Also on this page</span>';x.forEach(e=>{const c=e.cloneNode(true);c.classList.remove('t1','t2','t3','hint');const p=c.tagName==='SPAN'?document.createElement('p'):null;if(p){p.textContent=c.textContent.trim();d.append(p)}else d.append(c)});box.append(d)}
 sheet('o-view',by)}
/* find your state: at the top of each full list, shows who we found from one state on all the lists. It works from the lists on the page, and nothing is sent or kept.
   A person is an <li> in .ppl, or anything with data-st. The state is data-st (its two letters), or what follows the last comma in the first line. data-id is kept for the member's Bioguide ID */
const ST='AL Alabama|AK Alaska|AZ Arizona|AR Arkansas|CA California|CO Colorado|CT Connecticut|DE Delaware|FL Florida|GA Georgia|HI Hawaii|ID Idaho|IL Illinois|IN Indiana|IA Iowa|KS Kansas|KY Kentucky|LA Louisiana|ME Maine|MD Maryland|MA Massachusetts|MI Michigan|MN Minnesota|MS Mississippi|MO Missouri|MT Montana|NE Nebraska|NV Nevada|NH New Hampshire|NJ New Jersey|NM New Mexico|NY New York|NC North Carolina|ND North Dakota|OH Ohio|OK Oklahoma|OR Oregon|PA Pennsylvania|RI Rhode Island|SC South Carolina|SD South Dakota|TN Tennessee|TX Texas|UT Utah|VT Vermont|VA Virginia|WA Washington|WV West Virginia|WI Wisconsin|WY Wyoming|AS American Samoa|DC District of Columbia|GU Guam|MP Northern Mariana Islands|PR Puerto Rico|VI U.S. Virgin Islands'.split('|').map(x=>[x.slice(0,2),x.slice(3)]);
const inSt=n=>(/^(District|Northern|U\.S\.)/.test(n)?'the ':'')+n;
function stOf(e){if(e.dataset.st)return e.dataset.st;const p=$('p',e),n=p?p.textContent.trim().split(/,\s*/).pop():'',s=ST.find(x=>x[1]===n);return s?s[0]:''}
function finder(){$$('.show .view[data-v=all]').forEach(v=>{const l=$('.ppl',v);if(!l)return;const d=document.createElement('div');d.className='find';
 d.innerHTML='<label><span class="tte-label">Find your state</span><select><option value="">Choose a state or territory</option>'+ST.map(s=>`<option value="${s[0]}">${s[1]}</option>`).join('')+'</select></label><div class="found" aria-live="polite"></div><p class="src">Not sure who represents you? <a class="tte-link" target="_blank" rel="noopener" href="https://www.congress.gov/members/find-your-member">Find your members by address on Congress.gov</a>. The state you pick here stays on this page.</p>';l.before(d)})}
function find(sel){const box=$('.found',sel.closest('.find')),c=sel.value;box.innerHTML='';if(!c)return;const n=inSt(ST.find(s=>s[0]===c)[1]);let any=false;
 const line=(t,k)=>{const p=document.createElement('p');p.textContent=t;if(k)p.className=k;box.append(p)};
 S.forEach((s,i)=>{const v=$('.view[data-v=all]',s);if(!v||!$('.ppl',v))return;const hit=$$('.ppl li,[data-st]',v).filter(e=>stOf(e)===c);if(!hit.length)return;any=true;
  const h=document.createElement('span');h.className='tte-label tte-label--sm';h.textContent=T[i].getAttribute('aria-label').split(': ').pop();box.append(h);
  const li=hit.filter(e=>e.matches('li'));if(li.length){const u=document.createElement('ul');u.className='ppl';li.forEach(e=>u.append(e.cloneNode(true)));box.append(u)}
  const g={};hit.filter(e=>e.dataset.g).forEach(e=>(g[e.dataset.g]=g[e.dataset.g]||[]).push(e.textContent));for(const k in g)line(k+': '+g[k].join(', ')+'.');
  hit.filter(e=>!e.matches('li')&&!e.dataset.g).forEach(e=>box.append(e.cloneNode(true)))});
 line(any?`Others from ${n} may have a position we didn’t find.`:`We found no position on this question from any member of Congress from ${n}. They may still have one.`,any?'src':'')}
stage.addEventListener('change',e=>{if(e.target.matches('.find select'))find(e.target)});
/* another site's post, in the sheet. Nothing is asked of that site before the press. The space is set first, so nothing jumps, and the words and link on the page stay if the post doesn't load */
function embed(b){const d=b.dataset,box=$('#o-view'),[w0,w1]=d.w.split(',').map(Number),[h0,h1]=d.h.split(',').map(Number);
 box.innerHTML='<div class="top"><span class="tte-label tte-label--sm"></span><button class="tte-btn tte-btn--line" type="button" data-a="close">Close</button></div><h2></h2><p class="src">If nothing shows here, the post was blocked or taken down. <a class="tte-link" target="_blank" rel="noopener"></a></p><div class="emb"></div>';
 $('.top span',box).textContent='From '+d.from;$('h2',box).textContent=d.title;const l=$('a',box);l.href=d.link;l.textContent='Open it on '+d.from;
 sheet('o-view',b);const e=$('.emb',box),room=e.clientWidth||w1,w=Math.max(w0,Math.min(w1,Math.floor(room))),h=Math.round(h0+(h1-h0)*(w-w0)/(w1-w0||1)),z=Math.min(1,room/w);
 e.style.height=Math.ceil(h*z)+'px';const f=document.createElement('iframe');f.title=d.title;f.width=w;f.height=h;f.style.transform='scale('+z+')';f.referrerPolicy='strict-origin-when-cross-origin';f.src=d.src.replace('{w}',w);e.append(f)}
/* a clip plays on this page, in YouTube's own player, once it is pressed. The link still opens YouTube with scripts off, or with a key held down */
function clip(a){const m=a.href.match(/(?:youtu\.be\/|[?&]v=)([\w-]{11})/);if(!m)return false;
 const t=+(a.href.match(/[?&]t=(\d+)/)||[0,0])[1],go=a.matches('.clipbox__card')?$('.clipbox__go a',a.closest('.clipbox')):a,n=+((go.getAttribute('aria-label')||'').match(/(\d+) seconds/)||[0,0])[1],
  mm=s=>(s>=3600?Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0'):Math.floor(s/60))+':'+String(s%60).padStart(2,'0'),
  card=a.closest('.tte-take'),claim=card&&$('.tte-take__claim',card),by=over.contains(a)?from:a,title=$('.clipbox img',card||a.closest('.view')).alt.replace(/^.*portrait of /,''),box=$('#o-view');
 box.innerHTML='<div class="top"><span class="tte-label tte-label--sm">From YouTube</span><button class="tte-btn tte-btn--line" type="button" data-a="close">Close</button></div><h2></h2><div class="tube"></div><p class="src"></p><p class="src">If nothing plays here, <a class="tte-link" target="_blank" rel="noopener">open it on YouTube</a>.</p>';
 $('h2',box).textContent=title;$('.src',box).textContent=$('.clipbox__words b',a.closest('.clipbox')).textContent+'. '+(n?'This clip runs from '+mm(t)+' to '+mm(t+n)+'.':t?'Starts at '+mm(t)+'.':'The full recording.');
 $('.src a',box).href=a.href;if(claim&&t){const q=claim.cloneNode(true);q.className='tte-take__claim';box.insertBefore(q,box.lastChild)}
 sheet('o-view',by);const f=document.createElement('iframe');f.title=title+', on YouTube';f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
 f.src='https://www.youtube-nocookie.com/embed/'+m[1]+'?autoplay=1&playsinline=1&rel=0'+(t?'&start='+t:'')+(n?'&end='+(t+n):'');$('.tube',box).append(f);return true}
stage.addEventListener('click',e=>{const a=e.target.closest('.clipbox a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;if(clip(a))e.preventDefault()});
/* Home and a magazine have a cover in Show, so their button opens the whole of Tell */
function rest(by){const t=T[cur],box=$('#o-view');box.innerHTML='<div class="top"><span class="tte-label tte-label--sm"></span><button class="tte-btn tte-btn--line" type="button" data-a="close">Close</button></div><h2></h2>';$('.top span',box).textContent=$('.foot .tte-label',t).textContent;$('h2',box).textContent=$('h1',t).textContent;
 [...gone(t),...t.firstElementChild.children].forEach(e=>{if(e.matches('.tte-label,h1,.row,.foot'))return;const c=e.cloneNode(true);[c,...$$('*',c)].forEach(x=>x.classList.remove('t1','t2','t3'));box.append(c)});sheet('o-view',by)}
function pick(b){const s=S[cur],v=b.dataset.v;shut();$$('.view',s).forEach(x=>{x.classList.toggle('on',x.dataset.v===v);if(x.dataset.v===v)x.scrollTop=0});$$('.pick',T[cur]).forEach(x=>x.setAttribute('aria-pressed',x===b));mark(s);if('sheet' in b.dataset)full(b)}
/* a row can name what Show opens on */
function choose(i,v){$$('.view',S[i]).forEach(x=>x.classList.toggle('on',x.dataset.v===v));$$('.pick',T[i]).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v));mark(S[i])}
/* the guide: five short steps on the real page */
const L=(a,b)=>wideQ.matches?a:b;
const P=+$('.tell').dataset.p,first=()=>T.findIndex(t=>$('.pick[data-v=p0]',t)),nameOf=()=>$('.pick[data-v=p0] span',T[first()]).textContent;
const STEPS=[
 {at:()=>0,box:'tell',lit:()=>S[0],h:()=>L('The left page shows','The top half shows'),t:()=>'Pictures, clips and people’s own words appear here.'},
 {at:()=>0,box:'show',lit:()=>$('[data-a=next]',T[0]),h:()=>L('The right page tells','The bottom half tells'),t:()=>'It says where you are and lists what you can open.'},
 {at:()=>1,box:'show',lit:()=>$('.tte-box',T[1]),h:()=>'This is a Dossier',t:()=>'It takes one question, gives both sides, and shows the record.'},
 {at:first,box:'show',lit:()=>$('.pick[data-v=p0]',T[first()]),h:()=>'Inside, tap a name',t:()=>`Try it with ${nameOf()}. Their words will open on the other page.`,tap:'p0'},
 {at:first,box:'show',lit:()=>$('#tocb'),h:()=>'Never lost',t:()=>'Next turns the page. Contents lists every page, and Guide brings this help back.'}];
function unlit(){$$('.lit').forEach(e=>e.classList.remove('lit'))}
function endGuide(){step=-1;unlit();coach.classList.remove('on')}
function guide(n){shut();unlit();if(n>=STEPS.length){endGuide();open(P,1);return}
 const s=STEPS[n];if(cur!==s.at())open(P,s.at());step=n;coach.dataset.at=s.box;
 coach.innerHTML=`<span class="tte-label tte-label--sm">Step ${n+1} of ${STEPS.length}</span><h2>${s.h()}</h2><p>${s.t()}</p><div class="row"><button class="tte-btn tte-btn--line" type="button" data-a="endguide">${n===STEPS.length-1?'Close':'Skip'}</button><button class="tte-btn" type="button" data-a="gnext">${n===STEPS.length-1?'Start reading':s.tap?'Show me':'Next'}</button></div>`;
 s.lit().classList.add('lit');coach.classList.add('on');$('[data-a=gnext]',coach).focus({preventScroll:true})}
function tapped(){step=3;unlit();coach.dataset.at='tell';coach.innerHTML='<span class="tte-label tte-label--sm">Step 4 of 5</span><h2>That is all there is to it</h2><p>Names, dates and questions all work this way.</p><div class="row"><button class="tte-btn tte-btn--line" type="button" data-a="endguide">Skip</button><button class="tte-btn" type="button" data-a="gnext" data-done="1">Next</button></div>';$('[data-a=gnext]',coach).focus({preventScroll:true})}
stage.addEventListener('click',e=>{const b=e.target.closest('[data-a],.pick[data-v],[data-go]');if(!b||b.disabled)return;const a=b.dataset.a;
 if(b.dataset.go){if(b.tagName==='A')e.preventDefault();const[p,i,v]=b.dataset.go.split(',');endGuide();open(+p,+i);if(v)choose(+i,v)}
 else if(a==='next'){endGuide();go(cur+1)}else if(a==='prev'){endGuide();go(cur-1)}
 else if(a==='guide')guide(0);else if(a==='endguide')endGuide();
 else if(a==='gnext'){const s=STEPS[step];if(s.tap&&!b.dataset.done){pick($(`.pick[data-v=${s.tap}]`,T[cur]));tapped()}else guide(step+1)}
 else if(a==='toc')sheet('o-toc',b);else if(a==='notes')sheet('o-notes',b);else if(a==='full')full(b);else if(a==='rest')rest(b);else if(a==='embed')embed(b);else if(a==='close')back()
 else{pick(b);if(step===3)tapped()}});
let acc=0,spent=false,last=0;
sc.addEventListener('wheel',e=>{if(e.ctrlKey)return;const x=e.target.closest('.view,.tell-in,#over');if(x&&x.scrollHeight>x.clientHeight+2){const up=e.deltaY<0;if((up&&x.scrollTop>0)||(!up&&x.scrollTop+x.clientHeight<x.scrollHeight-1))return}
 e.preventDefault();if(e.target.closest('#over'))return;const now=performance.now();if(now-last>170){acc=0;spent=false}last=now;if(spent||anim)return;acc+=e.deltaMode===1?e.deltaY*32:e.deltaMode===2?e.deltaY*H:e.deltaY;if(Math.abs(acc)<26)return;spent=true;endGuide();go(cur+(acc>0?1:-1))},{passive:false});
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='Escape'){endGuide();back();return}
 const f=/^(BUTTON|A|INPUT|SUMMARY)$/.test(e.target.tagName),d={ArrowDown:1,PageDown:1,ArrowRight:1,ArrowUp:-1,PageUp:-1,ArrowLeft:-1}[e.key]||(e.key===' '&&!f?(e.shiftKey?-1:1):0);
 if(!d||over.classList.contains('on'))return;e.preventDefault();if(!anim){endGuide();go(cur+d)}});
function route(){const h=location.hash.slice(1);if(h==='notes')sheet('o-notes');else if(h==='part-1')open(1,0);else if(h==='guide')guide(0);else{const m=h.match(/^p([0-2])-(\d+)$/);if(m)open(+m[1],+m[2]-1)}}
addEventListener('hashchange',route);addEventListener('resize',measure);
part=P;finder();
group();measure();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);route();
})();
