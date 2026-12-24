// everything on the page that is not the 3D window
(()=>{const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],root=document.documentElement,world=q('.world'),caps=qa('.caps>li');
// solid header once the plain page is under it, and the captions until the 3D takes over
const N=5,scroll=()=>{const b=world.getBoundingClientRect();root.classList.toggle('solid',root.classList.contains('live')?b.bottom<innerHeight-30:scrollY>40);
 if(root.classList.contains('live')&&!root.classList.contains('ready')){const u=Math.min(1,Math.max(0,-b.top/Math.max(1,b.height-innerHeight)))*(N+.42);caps.forEach((e,i)=>e.classList.toggle('on',u>i+.58&&(i==N-1?b.bottom>innerHeight*.91:u<i+1.46)));q('.hero').classList.toggle('past',u>.36);root.classList.toggle('gone',u>.58);if(u>.2)qa('.caps img').forEach(i=>i.loading='eager')}else root.classList.remove('gone')};
addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();

// the window: evening, sun by keyboard, glass samples
const L=[['hammered','Clear hammered'],['reeded','Reeded'],['seedy','Seedy'],['opal','White opal'],['sky','Sky blue'],['cobalt','Cobalt'],['violet','Violet'],['sea','Sea green'],['leaf','Leaf green'],['gold','Yellow'],['amber','Amber'],['ruby','Ruby']],tray=q('#tray'),box=q('#sheets'),name=q('#tname');let made=false,chosen={};
const say=()=>{const i=SG.pick,k=chosen[i];name.textContent=k?L.find(l=>l[0]==k)[1]:'Choose a glass for the marked pane';qa('#sheets button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k==k))};
const open=()=>{if(!made){made=true;SG.samples(L.map(l=>l[0])).forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.dataset.k=L[i][0];b.setAttribute('aria-label',L[i][1]);b.title=L[i][1];b.append(c);b.onclick=()=>{chosen[SG.pick]=L[i][0];SG.recolour(SG.pick,SG.sheets[L[i][0]]);say()};box.append(b)})}tray.hidden=false;say()};
addEventListener('sg',()=>{scroll();q('#eve').onclick=e=>{const b=e.currentTarget,v=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',v);b.textContent=v?'Day sun':'Evening sun';SG.evening(v);q('#sun').value=0};
 q('#swap').onclick=()=>{if(SG.pick>=0)return q('#shut').click();SG.choose(SG.pieces.findIndex(p=>p.name=='petal2'));box.querySelector('button')?.focus({preventScroll:true})};
 q('#sun').oninput=e=>{const v=e.target.value/100;SG.nudge(v-SG.hand[0],0)};
 const go=d=>{let i=SG.pick;do i=(i+d+SG.pieces.length)%SG.pieces.length;while(SG.pieces[i].name=='fill'||SG.pieces[i].a<.0012);SG.choose(i)};q('#prev').onclick=()=>go(-1);q('#next').onclick=()=>go(1);q('#shut').onclick=()=>{SG.choose(-1);q('#swap').focus({preventScroll:true})};
 addEventListener('keydown',e=>{if(e.key=='Escape'&&!tray.hidden)q('#shut').click()})});
addEventListener('pane',e=>{if(e.detail<0)tray.hidden=true;else open()});

// leadlight or overlay
const M=q('.methods');qa('.pick button').forEach(b=>b.onclick=()=>{qa('.pick button').forEach(x=>x.setAttribute('aria-pressed',x==b));M.classList.toggle('b',b.dataset.m=='b')});

// the panel to scale beside a door, and the email
const w=q('#gw'),h=q('#gh'),err=q('#err'),svg=q('#size'),num=e=>{const v=Math.round(+e.value);return v>=100&&v<=3000?v:0};
const draw=()=>{const a=num(w),b=num(h);w.setAttribute('aria-invalid',!a);h.setAttribute('aria-invalid',!b);err.textContent=a&&b?'':'Use a width and a height between 100 and 3000 mm.';if(!a||!b)return;
 const W=810+260+a+20,H=Math.max(1980,b)+40;svg.setAttribute('viewBox',`-10 ${-H} ${W} ${H+14}`);
 svg.innerHTML=`<defs><clipPath id="cp"><rect x="1070" y="${-b-(b<1500?(1980-b)*.42:0)}" width="${a}" height="${b}"/></clipPath></defs><g fill="none" stroke="#24212F" stroke-width="9"><rect x="0" y="-1980" width="810" height="1980" fill="#fff"/><rect x="110" y="-1850" width="590" height="820"/><rect x="110" y="-880" width="590" height="740"/><circle cx="735" cy="-960" r="20" fill="#24212F"/><path d="M-10 0H${W}"/></g>`+(()=>{const y=-b-(b<1500?(1980-b)*.42:0),s=Math.max(a/1,b/1.78),iw=s,ih=s*1.78;return`<image href="img/flat.webp" x="${1070+(a-iw)/2}" y="${y+(b-ih)*.42}" width="${iw}" height="${ih}" clip-path="url(#cp)" preserveAspectRatio="none"/><rect x="1070" y="${y}" width="${a}" height="${b}" fill="none" stroke="#24212F" stroke-width="14"/>`})();
 q('#scale').textContent=`${a} × ${b} mm, beside a door of 810 × 1980 mm.`+(a==270&&b==1000?' Their standard designs are drawn for this size. Changing it costs nothing extra.':' Their standard designs are 270 × 1000 mm, and are redrawn to fit at no extra cost.')};
w.oninput=h.oninput=draw;draw();
q('#form').onsubmit=e=>{e.preventDefault();draw();const a=num(w),b=num(h);if(!a||!b){(a?h:w).focus();return}
 const t=`Hello Dave and Debbie,\n\nThe job: ${q('#job').value}\nWhere it goes: ${q('#place').value}\nGlass size: ${a} x ${b} mm\n\nWhen could we meet?\n`;location.href=`mailto:sgohamilton@outlook.co.nz?subject=${encodeURIComponent('A panel: '+q('#place').value.toLowerCase())}&body=${encodeURIComponent(t)}`;q('#note').textContent='If no email opened, write to sgohamilton@outlook.co.nz or call 0274 534 550.'};
})();
