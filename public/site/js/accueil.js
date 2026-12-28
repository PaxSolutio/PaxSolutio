
/* Prix de l'admin (window.PX_PRIX, fourni par le serveur), sinon celui de la maquette. */
window.PXP=(s,f)=>{const p=window.PX_PRIX&&window.PX_PRIX[s];return p?new Intl.NumberFormat('fr-FR').format(p).replace(/[\u202f ]/g,'\u00a0'):f};
document.querySelectorAll('[data-prix]').forEach(e=>{e.textContent=window.PXP(e.dataset.prix,e.textContent)});
/* Envoi d'une demande vers l'admin (même enregistrement que l'ancien site). */
window.__pxLead=(o,p,projet)=>{const t=/v[ée]hicule/i.test(projet)?'automotive':/transport/i.test(projet)?'logistics':/contr[ôo]l/i.test(projet)?'quality':/fournisseur/i.test(projet)?'supplier':/dropshipping/i.test(projet)?'dropshipping':/sourc|import/i.test(projet)?'sourcing':'general';const al=document.getElementById(p+'-alertes'),w=document.getElementById(p+'-website');const body={type:t,name:o.nom||undefined,email:o.mail,phone:o.tel||undefined,message:[projet,o.msg].filter(Boolean).join('\n'),sourcePage:location.pathname,website:w?w.value:undefined,payload:{projectType:projet,codePostal:o.cp||undefined,formulaire:p==='q'?'Fenêtre devis (accueil)':'Formulaire projet (accueil)',consentementAlertes:al&&al.checked?'Oui (case cochée sur le site)':'Non',...(al&&al.checked?{dateConsentement:new Date().toISOString()}:{})}};if(window.__pxSubmitLead)return window.__pxSubmitLead(body);return fetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(r=>r.json().catch(()=>({})).then(j=>{if(!r.ok||j.success===false)throw new Error(j.message||'Envoi impossible pour le moment. Réessayez ou écrivez-nous sur WhatsApp.');return j}))};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,lis=t=>t*t*(3-2*t);
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,fr=(x,d=2)=>x.toFixed(d).replace('.',',');
const prog=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))};
const dlg=$('#dlg'),menu=$('#menu'),ouvre=$('#ouvre'),barre=$('#barre');
const maj=()=>{const v=i=>$('#q-'+i).value.trim();const q=v('projet');let m='Bonjour PaxSolutio, je souhaite '+(/^(Rejoindre|Partir)/.test(q)?q[0].toLowerCase()+q.slice(1):'un devis'+(q?' pour : '+q:''))+'.';if(v('nom'))m+='\nNom / société : '+v('nom');if(v('cp'))m+='\nCode postal : '+v('cp');if(v('msg'))m+='\nPrécisions : '+v('msg');$('#dw').href='https://wa.me/33743574234?text='+encodeURIComponent(m)};
const devis=q=>{if(q)$('#q-projet').value=q;maj();ferme();dlg.showModal()};
function ferme(){if(!menu.classList.contains('on'))return;menu.classList.remove('on');menu.inert=true;ouvre.setAttribute('aria-expanded','false');document.body.style.overflow='';ouvre.focus({preventScroll:true})}
ouvre.onclick=()=>{menu.inert=false;menu.classList.add('on');ouvre.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';$('#ferme').focus()};
$('#ferme').onclick=ferme;addEventListener('keydown',e=>{if(e.key==='Escape')ferme()});
$('#fd').addEventListener('input',maj);$('#fd').addEventListener('submit',e=>e.preventDefault());$('#dx').onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
/* chaque style definit window.aller(univers) */
document.addEventListener('click',e=>{const d=e.target.closest('[data-devis]');if(d){e.preventDefault();return devis(d.dataset.devis)}
 const u=e.target.closest('a[data-u]');if(u){e.preventDefault();ferme();setTimeout(()=>window.aller?.(u.dataset.u),60);return}
 const h=e.target.closest('a[href="#haut"]');if(h){e.preventDefault();scrollTo({top:0,behavior:calme?'auto':'smooth'})}
 const l=e.target.closest('.lire');if(l){const v=l.parentNode.querySelector('video');if(v.paused){v.play().catch(()=>{});l.textContent='Pause'}else{v.pause();l.textContent='Lire'}}});
const vers=(y,doux=1)=>scrollTo({top:y,behavior:calme||!doux?'auto':'smooth'});
const versEl=(el,f=0)=>{const r=el.getBoundingClientRect();vers(r.top+scrollY+(f?(r.height-innerHeight)*f:0))};
const SEQ=self.SEQ={},suite=(dir,n,ok)=>{const t=Array.from({length:n},()=>new Image());t.forEach((im,i)=>im.onload=()=>ok&&ok(i));const s=document.createElement('script');s.src=`seq/${dir}.js`;s.onload=()=>SEQ[dir].forEach((d,i)=>{if(t[i])t[i].src='data:image/webp;base64,'+d});document.head.append(s);return t};
const dess=(c,im,eff=1)=>{if(!im||!im.complete||!im.naturalWidth)return false;const x=c.getContext('2d'),k=Math.min(c.width/im.naturalWidth,c.height/im.naturalHeight),w=im.naturalWidth*k,h=im.naturalHeight*k;if(eff)x.clearRect(0,0,c.width,c.height);x.drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h);return true};
/* une seule boucle de defilement, calee sur l'affichage */
const suiveurs=[];let prevu=false;const tick=()=>{prevu=false;barre.classList.toggle('plein',scrollY>30);suiveurs.forEach(f=>f())};const defile=()=>{if(!prevu){prevu=true;requestAnimationFrame(tick)}};
addEventListener('scroll',defile,{passive:true});addEventListener('resize',defile);const suis=f=>{suiveurs.push(f);defile()};
/* entrees a l'ecran */
const vu=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');vu.unobserve(e.target)}}),{threshold:.18});$$('[data-vu]').forEach(e=>vu.observe(e));
const balaye=(el,g,d)=>{let x=0,y=0;el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener('touchend',e=>{const a=e.changedTouches[0].clientX-x,b=e.changedTouches[0].clientY-y;if(Math.abs(a)>55&&Math.abs(a)>Math.abs(b)*1.4)a<0?g():d()},{passive:true})};

;

{const E='\u00a0€',UN=[
['engins','Engins de chantier','Mini-pelles, broyeurs et chariots, contrôlés à l’usine et essayés devant vous.','Mini-pelle dès '+PXP('mini-pelle-1t-koop','5\u00a0039')+E,'Demander un devis','Mini-pelle','/engins'],
['sourcing','Sourcing en Chine','Dites-nous ce que vous cherchez. Nous trouvons le fabricant.','Étude dès 49,99'+E,'Lancer un sourcing','Sourcing en Chine','/sourcing'],
['deux-roues','Deux-roues électriques','Scooters urbains : phare LED, écran numérique, rangement sous la selle.','Dès '+PXP('scooter-electrique-tailg-x51-mobilite-urbaine','420')+E,'Demander un devis','Scooter électrique TAILG','/deux-roues'],
['maisons','Maisons et capsules','Fabriquées en usine, posées sur votre terrain.','Sur devis','Demander un devis','Maison capsule ou pliable','/maisons'],
['meubles','Meubles et aménagement','Canapés en stock près de chez vous, livrés dans un rayon de 100 km.','Canapé dès '+PXP('canapes-premium-familial-cuir-tissus','599')+E,'Demander un devis','Canapé','/amenagement'],
['innovations','Innovations','La débroussailleuse radiocommandée : la machine avance, vous restez à distance.','Dès '+PXP('broyeur-radiocommande-chenilles-mk800-g','4\u00a0290')+E,'Demander un devis','Débroussailleuse radiocommandée','/innovations'],
['sport','Équipements sportifs','Le ring de boxe 5 × 5 m qui se replie contre le mur.',''+PXP('ring-de-boxe-escamotable','3\u00a0199')+E,'Demander un devis','Ring de boxe escamotable','/equipements-sportifs']];
/* ---------- film ---------- */
const ROUTE=[[121.9,31.2],[122.9,29.6],[121.2,26.2],[119.2,23.8],[115.5,20.4],[111,14],[108.8,8.5],[105.4,3.6],[104.2,1.35],[102.6,1.9],[100.6,3.4],[97.6,5.8],[94.6,6.3],[88,5.8],[80.6,5.5],[72,8.4],[60,12],[51.6,12.7],[45,12],[43.3,12.9],[41,16.2],[37.9,20.4],[35,25.4],[33.3,28.3],[32.55,29.9],[32.35,31.4],[30,32.7],[25,34.2],[18,35.8],[11.4,37.7],[5,37.8],[0,36.5],[-5.4,35.95],[-9.6,36.7],[-10.2,40],[-9.9,43.8],[-6,47.4],[-5.6,49],[-2,49.9],[1.3,50.9],[2.2,51.15]];
const CAM_T=[[0,112,27,40,19,-62],[.12,114,26,34,23,-62],[.27,107,8,32,34,-58],[.42,78,11,36,40,-56],[.58,40,23,32,44,-50],[.7,17,38,25,46,-34],[.79,4,47.2,14,47,-14],[.89,3.1,50.1,8,55,-6],[1,3.3,50.4,3,72,0]];
const CAM_C=[[0,112,32,36,20,-8],[.14,112,31,31,26,-8],[.45,114.5,30,24,44,-4],[.7,115.5,27,17,50,0],[.86,113.5,23.6,9,56,2],[1,113.3,23.1,2.6,72,4]];

const film=$('#film'),sc=$('#sc'),t0=$('#t0'),mob=innerWidth<=700;
const dv=(t,q)=>`<button class="btn" data-devis="${q}">${t}</button>`,li=(t,h)=>`<a class="btn" href="${h}">${t}</a>`,lg=(t,h)=>`<a class="ln" href="${h}">${t}</a>`;
const F={1:{et:[[.2,.4,'Sourcing en Chine','Nous trouvons l’usine qui fabrique votre produit, et nous négocions avec elle.',dv('Lancer un sourcing','Sourcing en Chine')+lg('Voir la méthode','#sourcing')],[.45,.63,'Accompagnement Chine','Entrez dans l’usine avec nous : visites, traduction et négociation sur place.',li('Voir les départs','#accompagnement')+lg('Déposer ma candidature','/accompagnement-chine#candidature')],[.68,.86,'Contrôlé avant départ','Machine, documents et options sont vérifiés avant le chargement.',dv('Demander un devis','Mini-pelle')+lg('Le contrôle qualité','#qualite')]],lab:[]},
2:{et:[[.15,.32,'Choisi en Chine','Sourcing, négociation et contrôle à l’usine. Vous pouvez aussi venir avec nous.',dv('Lancer un sourcing','Sourcing en Chine')+lg('Accompagnement Chine','#accompagnement')],[.4,.64,'Suivi jusqu’au port','Transport, douane et documents : nous organisons l’importation.',`<a class="btn" href="/suivi">Suivre mon projet</a>`],[.7,.87,'Livré chez vous','Basés à Escaudain, nous livrons en main propre dans les Hauts-de-France.',dv('Demander un devis','')]],lab:[['Shanghai',121.5,31.2,0,.34,'gr g'],['Singapour',103.9,1.3,.16,.42,''],['Suez',32.5,30,.46,.72,''],['Escaudain',3.35,50.33,.68,.95,'gr']]},
3:{et:[[.17,.38,'Sourcing en Chine','Nous cherchons le bon fabricant, région par région, puis nous allons le voir.',dv('Lancer un sourcing','Sourcing en Chine')],[.44,.64,'Accompagnement Chine','Venez visiter vos usines avec nous : sélection, traduction, négociation.',li('Voir les départs','#accompagnement')],[.69,.87,'Foire de Canton','Printemps 2027 : deux départs prévus, en petit groupe et sur candidature.',`<a class="btn" href="/accompagnement-chine#candidature">Déposer ma candidature</a>`]],lab:[['Qingdao',120.4,36.1,.16,.66,''],['Shanghai',121.5,31.2,.16,.78,''],['Yiwu',120.1,29.3,.3,.8,'g'],['Shenzhen',114.1,22.6,.3,.9,''],['Canton',113.3,23.1,.16,.94,'gr g']]}};
const fu=()=>{const e=$('#ens');return calme?$('#univers').offsetTop:e.offsetTop+e.offsetHeight-$('#univers').offsetHeight-innerHeight*.45};window.__fu=fu;window.__vers=vers;const FIN=calme?1:1-.95*innerHeight/Math.max(1,film.offsetHeight-sc.offsetHeight);let v=0,A={},ps=0,pv=-1,img=[],mx=0,my=0,sx=0,sy=0,lent=0;const LB=$('#labs'),ES=$('#ets'),PT=$('#pts');
/* 1 : usine, images calculees puis fondues */
let x1=$('#c1').getContext('2d',{alpha:false});const X1=x1,OF=document.createElement('canvas'),OX=OF.getContext('2d'),IM={};let pret1=0;
/* le hall : une image nette, plus les vraies machines posees en perspective. c = avance de la camera (m), CF facade, CL porte du fond */
const CST=mob?27:26,CF=-6,CL=71,HC=1.28,LX=mob?2.2:3.2,XE=mob?{w:1080,h:2340,vx:540,vy:1496,s:1.35,r:[133,1274,945,1580]}:{w:2400,h:1666,vx:1200,vy:1121.4,s:1.7857,r:[661.6,827.7,1735.7,1232.2]},VH=437.5;
const RG=[];for(let i=0;i<13;i++)for(const s of[-1,1])RG.push([4.5+i*5.1+(s>0?.9:0),s,(i+(s>0))%2]);RG.sort((a,b)=>b[0]-a[0]);
const pose=m=>{const L=[];let w=m.naturalWidth,h=m.naturalHeight,sc_=1;while(w*sc_>60){const c=document.createElement('canvas'),W=Math.round(w*sc_),H=Math.round(h*sc_);c.width=Math.round(W*1.2);c.height=Math.round(H*1.5);const g=c.getContext('2d'),ox=W*.1;g.imageSmoothingQuality='high';g.save();g.translate(ox,H*1.965);g.scale(1,-1);g.globalAlpha=.17;g.drawImage(L.length?L[L.length-1].m:m,0,0,W,H);g.restore();g.globalCompositeOperation='destination-in';const l=g.createLinearGradient(0,H*.96,0,H*1.36);l.addColorStop(0,'rgba(0,0,0,.9)');l.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=l;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over';g.save();g.translate(ox+W*.54,H*.95);g.scale(1,.085);const o=g.createRadialGradient(0,0,0,0,0,W*.52);o.addColorStop(0,'rgba(20,24,32,.6)');o.addColorStop(.6,'rgba(20,24,32,.34)');o.addColorStop(1,'rgba(20,24,32,0)');g.fillStyle=o;g.fillRect(-W,-W*.6,W*2,W*1.2);g.restore();const q=document.createElement('canvas');q.width=W;q.height=H;const z=q.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(L.length?L[L.length-1].m:m,0,0,W,H);g.drawImage(q,ox,0);L.push({c,m:q,W,H});sc_/=2}return L};
const charge=()=>{if(pret1)return;pret1=1;const T={ext:mob?'extm.jpg':'ext.jpg',hall:'hall.jpg',flou:'hallf.jpg',cent:'hallc.jpg',F0_:'m15gf.webp',F0d:'m15df.webp',F1_:'m10gf.webp',F1d:'m10df.webp','0-1':'m15g.webp','01':'m15d.webp','1-1':'m10g.webp','11':'m10d.webp'};for(const k in T){const m=new Image();m.onload=()=>{IM[k]=k.length>2&&k!=='0-1'&&k!=='1-1'?m:pose(m);pv=-1};m.src='/site/img/'+T[k]}};
/* le hall passe hors mise au point, le decor derriere la porte reste net */
const flou=(W,H,a)=>{const g=x1.createLinearGradient(0,0,0,H);[[0,.1],[.42,.16],[.62,.62],[.74,.9],[1,.96]].forEach(([s,o])=>g.addColorStop(s,`rgba(241,244,246,${o*a})`));x1.fillStyle=g;x1.fillRect(0,0,W,H)};
/* porte sectionnelle du fond, peinte une fois en texture */
const PT_=document.createElement('canvas');let ptOK=0;const LG=new Image();LG.src='/site/img/logo.png';
const fairePorte=()=>{const W=1400,H=1139,c=PT_;c.width=W;c.height=H;const g=c.getContext('2d');let l;
const N=6,R0=34,top=30,bot=H-14,ph=(bot-top)/N;
/* acier laque bleu */l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,'#3A5D88');l.addColorStop(1,'#23426A');g.fillStyle=l;g.fillRect(0,0,W,H);
for(let k=0;k<N;k++){const y=top+k*ph;l=g.createLinearGradient(0,y,0,y+ph);l.addColorStop(0,'rgba(255,255,255,.10)');l.addColorStop(.12,'rgba(255,255,255,.02)');l.addColorStop(.85,'rgba(0,0,0,.03)');l.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=l;g.fillRect(R0,y,W-2*R0,ph);
 /* fines nervures */for(let yy=y+14;yy<y+ph-8;yy+=13){g.fillStyle='rgba(255,255,255,.045)';g.fillRect(R0,yy,W-2*R0,1.4);g.fillStyle='rgba(0,0,0,.06)';g.fillRect(R0,yy+1.4,W-2*R0,1.4)}}
/* hublots */{const y=top+ph*.5-34,n=8,ww=104,hh=68,gap=(W-2*R0-n*ww)/(n+1);for(let k=0;k<n;k++){const x=R0+gap+k*(ww+gap);g.fillStyle='#16263D';g.beginPath();g.roundRect(x-6,y-6,ww+12,hh+12,14);g.fill();l=g.createLinearGradient(x,y,x+ww,y+hh);l.addColorStop(0,'#9FB8D2');l.addColorStop(.45,'#5E7FA4');l.addColorStop(1,'#2E4868');g.fillStyle=l;g.beginPath();g.roundRect(x,y,ww,hh,10);g.fill();g.save();g.clip();g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(x+ww*.15,y);g.lineTo(x+ww*.42,y);g.lineTo(x+ww*.12,y+hh);g.lineTo(x-ww*.15,y+hh);g.fill();g.restore();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.roundRect(x-5,y-5,ww+10,hh+10,13);g.stroke()}}
/* texte peint */const cx=W/2,ly=top+ph*2.05;if(LG.complete&&LG.naturalWidth){const lw=620,lh=lw*LG.naturalHeight/LG.naturalWidth,q=document.createElement('canvas');q.width=lw;q.height=lh;const u=q.getContext('2d');u.drawImage(LG,0,0,lw,lh);u.globalCompositeOperation='source-in';u.fillStyle='#F6F7F8';u.fillRect(0,0,lw,lh);g.drawImage(q,cx-lw/2,ly)}
g.fillStyle='#F28C28';g.textAlign='center';g.textBaseline='alphabetic';g.font='800 132px Brico';try{g.fontStretch='condensed'}catch(e){}g.fillText('DE LA CHINE',cx,top+ph*4.05);g.fillText('À VOTRE PORTE',cx,top+ph*4.05+124);
/* joints entre panneaux, par-dessus la peinture */for(let k=1;k<N;k++){const y=top+k*ph;g.fillStyle='rgba(8,18,34,.7)';g.fillRect(R0,y-3,W-2*R0,4);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(R0,y+1,W-2*R0,2);
 /* charnieres et galets */for(const x of[R0+46,W/2-6,W-R0-58]){g.fillStyle='#1A2E4A';g.fillRect(x,y-14,12,28);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x,y-14,12,2)}}
/* rails lateraux, caisson haut, joint au sol */for(const x of[0,W-R0]){l=g.createLinearGradient(x,0,x+R0,0);l.addColorStop(0,'#5C6B7E');l.addColorStop(.5,'#9AA7B6');l.addColorStop(1,'#4A586A');g.fillStyle=l;g.fillRect(x,0,R0,H)}
l=g.createLinearGradient(0,0,0,top);l.addColorStop(0,'#4D5C70');l.addColorStop(1,'#8996A6');g.fillStyle=l;g.fillRect(0,0,W,top);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(R0,top,W-2*R0,6);
g.fillStyle='#111A26';g.fillRect(R0,bot,W-2*R0,H-bot);
/* lumiere des lampes du plafond, ombre aux bords */l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,'rgba(255,248,236,.16)');l.addColorStop(.45,'rgba(255,248,236,0)');l.addColorStop(1,'rgba(0,0,0,.18)');g.fillStyle=l;g.fillRect(0,0,W,H);
l=g.createLinearGradient(0,0,W,0);l.addColorStop(0,'rgba(0,0,0,.22)');l.addColorStop(.12,'rgba(0,0,0,0)');l.addColorStop(.88,'rgba(0,0,0,0)');l.addColorStop(1,'rgba(0,0,0,.22)');g.fillStyle=l;g.fillRect(0,0,W,H);
/* grain de peinture */const d=g.getImageData(0,0,W,H),p=d.data;for(let k=0;k<p.length;k+=4){const n=(Math.random()-.5)*7;p[k]+=n;p[k+1]+=n;p[k+2]+=n}g.putImageData(d,0,0);ptOK=1};
document.fonts.load('800 132px Brico').then(()=>{const go=()=>{fairePorte();dispatchEvent(new Event('scroll'));dispatchEvent(new Event('resize'))};LG.complete?go():LG.onload=go}).catch(()=>fairePorte());
const porte=(vx,vy,z,e,af)=>{if(!ptOK)fairePorte();const a=vx-77.7*z,w=155.4*z,t=vy-109.6*z,h=126.4*z,b=t+h;let g;
x1.save();x1.imageSmoothingQuality='high';x1.drawImage(PT_,a,t,w,h);if(af>0){x1.fillStyle=`rgba(238,241,244,${Math.min(.8,af*.8)})`;x1.fillRect(a,t,w,h)}
g=x1.createLinearGradient(0,t,0,t+7*z);g.addColorStop(0,'rgba(16,30,52,.45)');g.addColorStop(1,'rgba(16,30,52,0)');x1.fillStyle=g;x1.fillRect(a,t,w,7*z);x1.restore();
/* reflet sur le sol brillant et ombre de contact */x1.save();x1.beginPath();x1.rect(a,b,w,34*z);x1.clip();x1.globalAlpha=.1*(1-af*.5);x1.translate(0,2*b);x1.scale(1,-1);x1.drawImage(PT_,a,t,w,h);x1.restore();
g=x1.createLinearGradient(0,b,0,b+34*z);g.addColorStop(0,'rgba(240,242,244,.15)');g.addColorStop(.6,'rgba(240,242,244,.9)');g.addColorStop(1,'rgba(240,242,244,.95)');x1.fillStyle=g;x1.fillRect(a,b,w,34*z);g=x1.createLinearGradient(0,b,0,b+2.5*z);g.addColorStop(0,'rgba(10,18,30,.45)');g.addColorStop(1,'rgba(10,18,30,0)');x1.fillStyle=g;x1.fillRect(a,b,w,2.5*z)};
const usine=p=>{const c=$('#c1'),W=c.clientWidth,H=c.clientHeight,r=Math.min(mob?2:1.75,devicePixelRatio||1);if(c.width!==Math.round(W*r)||c.height!==Math.round(H*r)){c.width=Math.round(W*r);c.height=Math.round(H*r)}if(!IM.ext)return;const cw=c.width,ch=c.height,k=Math.max(cw/1344,ch/768)*1.2,KE=Math.max(cw/XE.w,ch/XE.h)*1.015,y0=(ch-XE.h*KE)*(mob?.5:.2*clamp((cw/ch-1.65)/.2))+XE.vy*KE,yf=ch*.575,u=clamp(p/.9),cz=-33+(CST+33)*(u<.05?u*u/.1:u<.7?u-.025:(w=>.675+.3*(w-w*w*w/3)*1.0833)((u-.7)/.3));
x1.imageSmoothingQuality='high';const E=cz<CF-.4?27/(CF-cz):1e3,t=lis(clamp(Math.log(E)/1.35)),vx=cw/2+sx*cw*.006*(1-t*.5),vy=mix(y0,yf,t)+sy*ch*.005,ke=KE*E,R=[vx+(XE.r[0]-XE.vx)*ke,vy+(XE.r[1]-XE.vy)*ke,vx+(XE.r[2]-XE.vx)*ke,vy+(XE.r[3]-XE.vy)*ke];const dehors=R[0]>0||R[1]>0||R[2]<cw||R[3]<ch;
/* vue de l'interieur : kh = echelle du hall ; clip = vue par l'ouverture */
const dedans=(kh,clip)=>{x1.save();if(clip){x1.beginPath();x1.rect(R[0],R[1],R[2]-R[0],R[3]-R[1]);x1.clip()}
if(IM.hall){const z=CL/(CL-cz)*kh;x1.drawImage(IM.hall,vx-672*z,vy-VH*z,1344*z,768*z);if(IM.cent&&z/kh>1.05&&!dehors){x1.globalAlpha=clamp((z/kh-1.05)/.15);x1.drawImage(IM.cent,vx-336*z,vy+(230.4-VH)*z,672*z,384*z);x1.globalAlpha=1}const af=lis(fz);if(af>0&&IM.flou){x1.globalAlpha=af;x1.drawImage(IM.flou,vx-672*z,vy-VH*z,1344*z,768*z);x1.globalAlpha=1}porte(vx,vy,z,170/(170-cz)*kh,af);
const f=1000*kh,fin=Math.min(CL-cz,200);x1.fillStyle=`rgba(236,172,24,${.92*(1-af*.82)})`;for(const s of[-1,1]){const n=Math.max(.8,HC*f/(ch*1.1-vy)),a=LX-.06,b=LX+.06;x1.beginPath();x1.moveTo(vx+s*a*f/n,vy+HC*f/n);x1.lineTo(vx+s*b*f/n,vy+HC*f/n);x1.lineTo(vx+s*b*f/fin,vy+HC*f/fin);x1.lineTo(vx+s*a*f/fin,vy+HC*f/fin);x1.fill()}
let dv=0;for(const[zm,sd,ty]of RG){const d=zm-cz;if(d<2.4)continue;const L=IM[ty+''+sd];if(!L)continue;const h=(ty?2.28:2.42)*f/d,w=h*L[0].W/L[0].H,X=vx+sd*(LX+.2)*f/d+(sd>0?0:-w),Y=vy+HC*f/d-h*.97;if(X>cw||X+w<0)continue;let q=0;while(q<L.length-1&&L[q+1].H>=h)q++;const e=L[q],u_=h/e.H,al=clamp((d-2.4)/1.2),mf=IM['F'+ty+(sd>0?'d':'_')];if(af>0&&mf){x1.globalAlpha=al*Math.min(1,af*1.6)*.9;const W2=w*1.2,H2=h*1.2;x1.drawImage(mf,X-w*.1,Y-h*.1,W2,H2)}x1.globalAlpha=al*clamp(1-af*1.25);if(x1.globalAlpha>0)x1.drawImage(e.c,X-e.W*.1*u_,Y,e.c.width*u_,e.c.height*u_)}x1.globalAlpha=1}x1.restore()};
/* l'interieur avance a son rythme naturel (decor au loin), toujours a la meme echelle ; la facade et le sol exterieur s'effacent ensuite en fondu a la vue interieure, sans ligne de coupe au sol */
const zz=CL/(CL-cz),zz1=CL/(CL+33),R1=[cw/2+(XE.r[0]-XE.vx)*KE,y0+(XE.r[1]-XE.vy)*KE,cw/2+(XE.r[2]-XE.vx)*KE,y0+(XE.r[3]-XE.vy)*KE].map((a,i)=>i%2?Math.min(ch,Math.max(0,a)):Math.min(cw,Math.max(0,a))),n1=Math.max((cw/2-R1[0])/672,(R1[2]-cw/2)/672,(y0-R1[1])/VH,(R1[3]-y0)/(768-VH))/zz1*1.04,kh1=Math.min(k,Math.max(n1,KE*XE.s*1.35)),khL=kh1*zz1*E/zz;
const B=R.map((a,i)=>i%2?Math.min(ch,Math.max(0,a)):Math.min(cw,Math.max(0,a))),cov=(B[2]-B[0])*(B[3]-B[1])/(cw*ch),G=dehors?lis(clamp((cov-.5)/.4)):1;
const exterieur=()=>{x1.drawImage(IM.ext,vx-XE.vx*ke,vy-XE.vy*ke,XE.w*ke,XE.h*ke);dedans(k,1)};
if(G<=0)exterieur();else{dedans(k,0);if(G<1){if(OF.width!==cw||OF.height!==ch){OF.width=cw;OF.height=ch}OX.imageSmoothingQuality='high';x1=OX;exterieur();x1=X1;x1.globalAlpha=1-G;x1.drawImage(OF,0,0);x1.globalAlpha=1}}
if(fz>0&&so===1)flou(cw,ch,lis(fz))};
const mont=n=>{if(n===1){charge();return}if(A[n]!==undefined)return;A[n]=null;const c=$('#c'+n),go=()=>{try{A[n]=Relief(c,n===3?{chine:1,nuit:.9,cam:CAM_C,dec:.2,decM:.16,mob}:{route:ROUTE,cam:CAM_T,avance:p=>clamp((p-.1)/.76),dec:.2,decM:.16,mob});A[n].pret.then(()=>{A[n].ok=1;pv=-1;if(v===n)c.classList.add('act_')})}catch(e){const i=new Image();i.className='aff';i.src=`/site/img/aff${n}.jpg`;i.alt='';c.replaceWith(i);i.id='c'+n;if(v===n)i.classList.add('act_')}};if(window.Relief)go();else{const s=document.createElement('script');s.src='relief.min.js';s.onload=go;document.head.append(s)}};
const choisir=(n,h)=>{if(n===v)return;v=n;film.dataset.v=n;pv=-1;$$('.choix button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===n));mont(n);[1].forEach(i=>$('#c'+i).classList.toggle('act_',i===n&&(i===1||!A[i]||A[i].ok===1)));
ES.innerHTML=F[n].et.map(e=>`<div class="et_"><h3 class="h2_">${e[2]}</h3><p>${e[3]}</p><div class="rang">${e[4]}</div></div>`).join('');LB.innerHTML=F[n].lab.map(l=>`<div class="lab ${l[5]}"><i></i><b>${l[0]}</b></div>`).join('');PT.innerHTML=['Accueil',...F[n].et.map(e=>e[2]),'Nos univers'].map(t=>`<button aria-label="${t}"></button>`).join('');[...PT.children].forEach((b,i)=>b.onclick=()=>{const H=film.offsetHeight-sc.offsetHeight;i===4?vers(fu()):vers(i?((F[v].et[i-1][0]+F[v].et[i-1][1])/2)*H*FIN:0)});if(h){vers(0,0);ps=0;try{history.replaceState(0,'','#accueil'+n)}catch(e){}}};
$$('.choix button').forEach(b=>b.onclick=()=>choisir(+b.dataset.v,1));
const vo=$('#por'),vi=vo.firstElementChild;let fz=0,so=1;const uni=$('#univers'),rid=$('#rid');if(calme){$('#ens').style.cssText='display:block;height:auto';$('#univers').style.cssText='position:relative;visibility:visible'}
const dessine=(p,t)=>{const q=clamp(p/.15);t0.style.opacity=1-q*1.3;t0.style.transform=`translateY(${-q*9}svh)`;t0.style.visibility=q>.8?'hidden':'visible';$('#def_').style.opacity=p>.02?0:1;{const a=$('#acc');a.style.opacity=1-q*1.6;a.style.visibility=q>.6?'hidden':'visible'}[...ES.children].forEach((e,i)=>{const [a,b]=F[v].et[i],k=clamp((p-a)/.035)*clamp((b-p)/.03);e.style.opacity=k;e.style.visibility=k>.02?'visible':'hidden';e.style.transform=`translateY(${p<(a+b)/2?(1-k)*34:-(1-k)*22}px)`});
let n=0;F[v].et.forEach((e,i)=>{if(p>e[0]-.03)n=i+1});[...PT.children].forEach((b,i)=>b.setAttribute('aria-current',i===n));
fz=calme?0:clamp((p-.885)/.095);LB.style.opacity=1-fz*4;PT.style.opacity=1-fz*4;if(so===2)rid.style.transform=`translateY(${(lis(clamp(fz/.92))-1)*101}%)`;else rid.style.transform='translateY(-101%)';if(so===3&&!calme){const o=uni.classList.contains('ouv_');uni.classList.toggle('gl_',fz>0&&!o);uni.style.transform=o||fz<=0?'':`translateY(${(1-lis(fz))*100}%)`;uni.style.borderRadius=o||fz<=0?'':`${34*(1-fz)}px ${34*(1-fz)}px 0 0`;$('#c1').style.transform=`scale(${1+.05*lis(fz)})`}else{uni.classList.remove('gl_');uni.style.transform=uni.style.borderRadius='';$('#c1').style.transform=''}
if(v===1)usine(p);else{const a=A[v];if(a&&a.ok){a.rendre(p,t,sx,sy);[...LB.children].forEach((e,i)=>{const l=F[v].lab[i],o=a.ou(l[1],l[2]),on=p>=l[3]&&p<l[4]&&o.v&&o.x>10&&o.x<sc.clientWidth-10&&o.y>80&&o.y<sc.clientHeight;e.style.opacity=on?1:0;e.style.transform=`translate(${o.x}px,${o.y}px)`})}}};
let der=0,acc=0,nb=0;const bou=n=>{requestAnimationFrame(bou);if(document.hidden||scrollY>film.offsetTop+film.offsetHeight)return;const d=n-der;if(v!==1&&d<(lent?30:15)){return}der=n;const p=calme?0:clamp(prog(film)/FIN);ps+=(p-ps)*(1-Math.exp(-Math.min(d,80)/110));if(Math.abs(p-ps)<.0002)ps=p;if(!calme){if(ps>.985)window.__ouv?.();else if(ps<.95&&p<.95)window.__fer?.()}sx+=(mx-sx)*.06;sy+=(my-sy)*.06;const k=ps+sx*.01+sy*.01;if(v===1&&Math.abs(k-pv)<1e-5)return;if(calme&&pv===0&&(v===1||A[v]?.ok===1&&A[v].fait))return;pv=calme?0:k;const a=performance.now();dessine(ps,n/1000);if(v!==1&&A[v]?.ok){A[v].fait=1;acc+=Math.max(d,performance.now()-a);if(++nb===40){const m=acc/nb;if(m>34&&!lent){lent=1;A[v].ratio&&A[v].ratio(.8)}acc=nb=0}}};
if(matchMedia('(hover:hover)').matches&&!calme)sc.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});addEventListener('resize',()=>{pv=-1;Object.values(A).forEach(a=>a&&a.taille&&a.taille())});
choisir(+(location.hash.match(/accueil([123])/)||[,1])[1]);requestAnimationFrame(bou);window.__ps=p=>{ps=p;dessine(p,12)};
/* ---------- univers ---------- */
const arc=$('#arc'),ut=$('#uti'),M6=UN.length;let uc=0,up=0,ur=0,uauto=!calme,uder=0;const UP={engins:['p_engins',118,-4,7,'#FFC98A'],'deux-roues':['p_deux-roues',104,0,8,'#F2A58C'],innovations:['p_innovations',120,0,9,'#A9C98B'],sport:['p_ring',134,0,9,'#C7A48C'],maisons:[0,0,0,0,'#E9B98A'],meubles:[0,0,0,0,'#C9A98A'],sourcing:[0,0,0,0,'#7FA9CF']};UN.forEach((u,i)=>{const q=UP[u[0]],f=document.createElement('div');f.className='ci_';f.style.background=`linear-gradient(${q[4]}5c,${q[4]}30 55%,transparent)`;$('#ufo').append(f);const c=document.createElement('div');c.className='uca';c.style.cssText=`--pw:${q[1]};--px:${q[2]};--py:${q[3]}`;c.innerHTML=`<div class="rf" style="background-image:url(/site/img/d_${u[0]}.jpg)"></div><div class="im"><img src="/site/img/d_${u[0]}.jpg" alt="${q[0]?'':u[1]}" draggable="false"></div>`+(q[0]?`<div class="om"></div><img class="pr" src="/site/img/${q[0]}.webp" alt="${u[1]}" draggable="false">`:'');arc.append(c)});const ucs=[...arc.children];
const place=()=>{const w=ucs[0].offsetWidth;ucs.forEach((c,i)=>{let d=((i-up)%M6+M6)%M6;if(d>M6/2)d-=M6;const a=Math.abs(d),s=Math.sign(d),x=s*w*(a<1?1.2*a:1.2+.93*(a-1)),r=-s*(a<1?16*a:16+8*(a-1)),k=a<1?1-.16*a:.84-.12*(a-1),o=clamp((2.75-a)/.5)*(c.dataset.e?+c.dataset.e:1);c.style.transform=`translate3d(${x.toFixed(1)}px,0,${(-40*a).toFixed(0)}px) rotateY(${r.toFixed(2)}deg) scale(${k.toFixed(3)})`;c.style.opacity=o;c.style.zIndex=10-Math.round(a*3);c.style.visibility=o>0?'inherit':'hidden';c.style.setProperty('--c',clamp(1-a))})};
const texte=()=>{const i=((uc%M6)+M6)%M6,u=UN[i];[...$('#ufo').children].forEach((f,k)=>f.classList.toggle('on',k===i));const m=()=>{ut.innerHTML=`<h3 class="h2_">${u[1]}</h3><p>${u[2]}</p><div class="rang"><a class="btn" href="${u[6]}">Découvrir l’univers</a><span class="prix">${u[3]}</span><button class="ln" data-devis="${u[5]}">${u[4]}</button></div>`;if(!calme)[...ut.children].forEach((e,k)=>e.animate([{opacity:0,transform:'translateY(34px)'},{opacity:1,transform:'none'}],{duration:620,delay:k*65,fill:'backwards',easing:'cubic-bezier(.16,.8,.3,1)'}))};if(calme||!ut.children.length)m();else{const g=ut.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-18px)'}],{duration:190,fill:'forwards'});g.onfinish=()=>{g.cancel();m()}}};
const anime=()=>{cancelAnimationFrame(ur);if(calme){up=uc;return place()}const f=()=>{up+=(uc-up)*.11;if(Math.abs(uc-up)<.001){up=uc;place();return}place();ur=requestAnimationFrame(f)};f()};const va=k=>{if(k===uc)return anime();uc=k;uder=performance.now();anime();texte()};
$('#ug').onclick=()=>{uauto=false;va(uc-1)};$('#ud').onclick=()=>{uauto=false;va(uc+1)};uni.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();uauto=false;va(uc+(e.key==='ArrowRight'?1:-1))}});
{let x=0,y=0,p0=0,t=0,gl=false,b=false;arc.style.touchAction='pan-y';uni.addEventListener('pointerdown',e=>{if(e.target.closest('button,a'))return;b=true;gl=false;x=e.clientX;p0=up;t=performance.now()});addEventListener('pointermove',e=>{if(!b)return;const d=e.clientX-x;if(Math.abs(d)>6){gl=true;uauto=false;cancelAnimationFrame(ur);up=p0-d/(ucs[0].offsetWidth*1.05);place()}});const fin=e=>{if(!b)return;b=false;if(gl){const vt=(e.clientX-x)/(performance.now()-t);va(Math.round(up-vt*.6))}else if(e.type==='pointerup'){const c=e.target.closest('.uca');if(c){uauto=false;let d=((ucs.indexOf(c)-uc)%M6+M6)%M6;if(d>M6/2)d-=M6;va(uc+d)}}};addEventListener('pointerup',fin);addEventListener('pointercancel',fin);uni.style.touchAction='pan-y'}
place();texte();addEventListener('resize',place);const ouv=()=>{if(uni.classList.contains('ouv_'))return;uni.classList.add('ouv_');uder=performance.now();if(!calme&&so!==3)ucs.forEach(c=>{let d=((ucs.indexOf(c)-uc)%M6+M6)%M6;if(d>M6/2)d-=M6;const o=c.style.opacity;c.animate(so===1?[{translate:`${-d*innerWidth*.16}px ${innerHeight*.14}px`,scale:.12,opacity:0},{opacity:o,offset:.35},{translate:'0 0',scale:1,opacity:o}]:[{translate:'0 46svh',opacity:0},{translate:'0 0',opacity:o}],{duration:so===1?1150:1150,delay:(so===1?60:420)+Math.abs(d)*(so===1?150:110),fill:'backwards',easing:'cubic-bezier(.16,.8,.3,1)'})})};if(calme){uni.classList.add('fixe_');ouv()}window.__ouv=ouv;window.__fer=()=>uni.classList.remove('ouv_');window.__S={vider:()=>{uni.classList.remove('ouv_','gl_');pv=-1},so:k=>{so=k},rejoue:()=>{if(calme)return;const H=(film.offsetHeight-sc.offsetHeight)*FIN,y0=film.offsetTop+H*.8,y1=fu(),t0_=performance.now(),D=2600;ps=.8;scrollTo(0,y0);let ok=1;const st=()=>{ok=0};['wheel','touchstart','keydown'].forEach(e=>addEventListener(e,st,{once:true,passive:true}));const f=t=>{if(!ok)return;const u=clamp((t-t0_)/D);scrollTo(0,y0+(y1-y0)*u);if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)},y:k=>film.offsetTop+(film.offsetHeight-sc.offsetHeight)*FIN*k,fu};
setInterval(()=>{if(uauto&&uni.classList.contains('ouv_')&&!document.hidden&&!uni.matches(':hover,:focus-within')&&!dlg.open&&performance.now()-uder>5200){const r=uni.getBoundingClientRect();if(r.top<innerHeight*.3&&r.bottom>innerHeight*.6)va(uc+1)}},400);
window.aller=u=>{uauto=false;vers(fu());const k=UN.findIndex(x=>x[0]===u);let d=((k-uc)%M6+M6)%M6;if(d>M6/2)d-=M6;va(uc+d)};window.__uv=va;
/* machines : section refaite, plus de défilement */
const mac=$('#offres'),ray=document.createElement('div');const L=0;
/* services empiles, ruban */
const cs=$$('.ca'),emp=matchMedia('(min-width:1001px) and (min-height:680px)'),def=$('#def'),n0=def.children.length;const lib_=()=>{const bas=innerHeight-(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bas'))||0)-12;cs.forEach(c=>{c.style.top=emp.matches?Math.min(92,bas-c.offsetHeight)+'px':''})};lib_();addEventListener('resize',lib_);document.fonts.ready.then(lib_);addEventListener('load',lib_);let pau=calme;if(!calme){[...def.children].forEach(e=>{const c=e.cloneNode(true);c.setAttribute('aria-hidden','true');def.append(c)})}else $('#preuves').classList.add('lent');
let dx=0,dt0=0,vis=false;new IntersectionObserver(e=>{vis=e[0].isIntersecting;def.querySelectorAll('video').forEach(v=>vis&&!pau?v.play().catch(()=>{}):v.pause())}).observe(def);const rb=n=>{const d=Math.min(50,n-dt0);dt0=n;if(vis&&!pau&&!def.matches(':hover,:focus-within')){const w=def.children[n0].offsetLeft-def.children[0].offsetLeft;dx=(dx+d*.045)%w;def.style.transform=`translate3d(${-dx}px,0,0)`}requestAnimationFrame(rb)};if(!calme)requestAnimationFrame(rb);$('#pau').hidden=calme;$('#pau').onclick=e=>{pau=!pau;e.currentTarget.textContent=pau?'Reprendre':'Mettre en pause';e.currentTarget.setAttribute('aria-pressed',pau);def.querySelectorAll('video').forEach(v=>pau?v.pause():v.play().catch(()=>{}))};
const gd=$('#gd');gd.innerHTML=gd.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');const gs=[...gd.children];
const zo=[['univers'],['sourcing'],['accompagnement','departs']].map(i=>[i.map(x=>$('#'+x)),$$(`.bas a[href="#${i[0]}"],.nav a[href="#${i[0]}"]`)]);
suis(()=>{const r=gd.getBoundingClientRect(),q=clamp((innerHeight*.9-r.top)/(innerHeight*.5));gs.forEach((s,i)=>s.classList.toggle('ok',i<q*gs.length+.01));
if(L){const a=clamp(-mac.getBoundingClientRect().top/L);ray.style.transform=`translate3d(${-a*L}px,0,0)`;$('#jau').style.setProperty('--a',a)}
const em=emp.matches&&!calme;cs.forEach((c,i)=>{const s=cs[i+1];if(!s)return;const p=em?clamp(1-(s.getBoundingClientRect().top-Math.max(92,parseFloat(s.style.top)||92))/(innerHeight*.9)):0;c.style.transform=p?`scale(${1-.06*p})`:'';c.style.filter=p?`brightness(${1-.22*p})`:''});
let qui=-1;zo.forEach(([s],k)=>s.forEach(x=>{const b=x.getBoundingClientRect();if((x.id!=='univers'||x.classList.contains('ouv_'))&&b.top<innerHeight*.5&&b.bottom>innerHeight*.5)qui=k}));zo.forEach(([,a],k)=>a.forEach(x=>x.classList.toggle('ici',k===qui)))});
const haut=c=>{if(c.id==='univers')return fu();let y=0,e=c;if(c.classList.contains('ca')&&emp.matches){const p=$('#pil .max');y=p.getBoundingClientRect().top+scrollY;for(const x of cs){if(x===c)break;y+=x.offsetHeight+parseFloat(getComputedStyle(x.nextElementSibling).marginTop)+parseFloat(getComputedStyle(p).rowGap||0)}return y-92}return c.getBoundingClientRect().top+scrollY+parseFloat(getComputedStyle(c).paddingTop)-(c.id==='univers'||c.id==='offres'&&L?0:innerWidth<=620?76:94)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]:not([data-u])'),c=a&&a.hash.length>1&&$(a.hash);if(c&&a.hash!=='#haut'){e.preventDefault();ferme();setTimeout(()=>vers(haut(c)),30)}});
$('#vpb').onclick=()=>{$('#vp').classList.add('joue');const v=$('#vpv');v.controls=true;v.play().catch(()=>{})};
const ET=['On s’assoit avec les fabricants, on compare, on négocie.', 'On va voir l’usine et les machines avant de vous les proposer.', 'Produit, documents et options sont vérifiés avant le départ.', 'Les marchandises sont regroupées et chargées en conteneur.', 'Maritime, aérien, ferroviaire ou routier, douane comprise.', 'Déchargée, démarrée, remise en main propre.'],eb=$$('#et button'),ei=[...$$('#ti .pv>img')],ee=k=>{eb.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));ei.forEach((m,i)=>m.classList.toggle('on',i===k));$('#ed').textContent=ET[k]};eb.forEach((b,k)=>{b.onclick=()=>ee(k);b.onpointerenter=e=>e.pointerType==='mouse'&&ee(k)});ee(0);
const Q=['Machine recherchée','Produit recherché','Produit à importer','Véhicule recherché','Marchandise et trajet','Usine ou commande','Votre activité','Produit et période souhaitée','Votre activité'],H=['Mini-pelle 2,5 t','Nom du produit','Nom du produit','Marque, modèle, année','Type, poids, départ, arrivée','Ville, produit','Produits, volumes','Mobilier, avril 2027','Métier, commune'];let bes=$('#bes').children[0].textContent;[...$('#bes').children].forEach((b,k)=>b.onclick=()=>{[...$('#bes').children].forEach(x=>x.setAttribute('aria-pressed',x===b));bes=b.textContent;$('#lb span').textContent=Q[k];$('#p-quoi').placeholder=H[k]});
const wa=(o)=>{let m='Bonjour PaxSolutio, je souhaite '+(/^(Rejoindre|Partir)/.test(o.projet)?o.projet[0].toLowerCase()+o.projet.slice(1):'un devis'+(o.projet?' pour : '+o.projet:''))+'.';for(const[k,l]of[['nom','Nom / société'],['tel','Téléphone'],['mail','E-mail'],['cp','Code postal'],['msg','Précisions']])if(o[k])m+='\n'+l+' : '+o[k];return 'https://wa.me/33743574234?text='+encodeURIComponent(m)};
const lit=p=>{const o={};for(const k of['projet','nom','tel','mail','cp','msg','quoi']){const e=$('#'+p+'-'+k);o[k]=e?e.value.trim():''}return o};
const majD=()=>{$('#dw').href=wa(lit('q'))};$('#fd').addEventListener('input',majD);dlg.addEventListener('toggle',()=>{if(dlg.open){majD();$('#fd .fo_').hidden=false;$('#qok').hidden=true;$('#qe').hidden=true}});
$('#fd').addEventListener('submit',e=>{e.preventDefault();const o=lit('q');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.mail)){$('#qe').textContent='Indiquez une adresse e-mail valide pour qu’on puisse vous répondre.';$('#qe').hidden=false;$('#q-mail').focus();return}$('#qe').hidden=true;window.__pxLead(o,'q',o.projet||'Demande de devis').then(()=>{$('#fd .fo_').hidden=true;$('#qok').hidden=false;$('#qf').focus()}).catch(er=>{$('#qe').textContent=er.message;$('#qe').hidden=false})});$('#qf').onclick=()=>dlg.close();
const majP=()=>{const o=lit('p');o.projet=bes+(o.quoi?' : '+o.quoi:'');$('#pw').href=wa(o)};$('#fp').addEventListener('input',majP);$('#bes').addEventListener('click',()=>setTimeout(majP));majP();
$('#fp').onsubmit=e=>{e.preventDefault();const o=lit('p');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.mail)){$('#pe').textContent='Indiquez une adresse e-mail valide pour qu’on puisse vous répondre.';$('#pe').hidden=false;$('#p-mail').focus();return}$('#pe').hidden=true;window.__pxLead(o,'p',bes+(o.quoi?' : '+o.quoi:'')).then(()=>{$('#pn').textContent='Merci ! Votre demande est bien partie. Nous vous répondons sous 12 h.';$('#pn').classList.add('ok_')}).catch(er=>{$('#pe').textContent=er.message;$('#pe').hidden=false})};}

{const f=()=>document.documentElement.classList.toggle('dfl_',scrollY>40);addEventListener('scroll',f,{passive:true});f()}



__S.so(1);document.documentElement.dataset.s=1;

;
(()=>{const e=document.getElementById('gcj');if(!e)return;const d=Math.ceil((new Date('2027-01-31T12:00:00+01:00')-Date.now())/864e5);if(d>0)e.textContent='Arrivage de janvier · J-'+d})()
;
(()=>{const d=document.getElementById('vd');if(!d)return;const v=document.getElementById('vdv'),t=document.getElementById('vdt'),c=document.getElementById('vdc');
const V={guide_import:['Importer de Chine en 8 étapes','<a class="btn" href="/guides/importer-de-chine">Recevoir le guide gratuit</a>'],
sourcing:['Le sourcing PaxSolutio en 30 secondes','<button class="btn" data-devis="Sourcing en Chine">Lancer un sourcing</button>'],
transport:['Le transport PaxSolutio en 30 secondes','<button class="btn" data-devis="Transport international">Chiffrer mon transport</button>']};
const ouvre=k=>{const p=innerWidth<760||innerHeight>innerWidth*1.1,f=p?'v':'h';d.classList.toggle('vert',p);t.textContent=V[k][0];c.innerHTML=V[k][1];v.poster='/site/img/'+k+'-'+f+'.jpg';v.src='/site/vid/'+k+'-'+f+'.mp4';d.showModal();v.play().catch(()=>{})};
const ferme=()=>{v.pause();v.removeAttribute('src');v.load();if(d.open)d.close()};
document.addEventListener('click',e=>{const b=e.target.closest('.vbt_');if(b){e.preventDefault();ouvre(b.dataset.vid)}});
d.querySelector('.vd-x').onclick=ferme;d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-devis]'))ferme()});d.addEventListener('cancel',e=>{e.preventDefault();ferme()})})()
;
(()=>{const b=document.getElementById('saut_'),f=document.getElementById('film'),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;if(!b||!f)return;if(calme){b.remove();return}
const vu=()=>{try{localStorage.setItem('pax_vu','1')}catch(e){}};
b.onclick=()=>{vu();window.__vers&&window.__vers(window.__fu())};
const maj=()=>{const r=f.getBoundingClientRect(),p=-r.top/Math.max(1,r.height-innerHeight);b.classList.toggle('off_',p>.55);if(p>.75)vu()};addEventListener('scroll',maj,{passive:true});maj();
let deja=0;try{deja=localStorage.getItem('pax_vu')==='1'}catch(e){}
if(deja&&!location.hash&&scrollY<10){addEventListener('load',()=>setTimeout(()=>{if(scrollY<10&&window.__fu)window.__vers(window.__fu(),0)},60))}})()
;(()=>{const host=document.getElementById('ofv-host'),tpl=document.getElementById('ofv-tpl');if(!host||!tpl||host.shadowRoot)return;const R=host.attachShadow({mode:'open'});R.appendChild(tpl.content.cloneNode(true));

{
const MAP = {};
const U = (s) => '/offres/' + (s === 'pack-pret-a-creuser' ? 'minipelle-compacte-1t5?version=pack' : s);
const U2 = (h) => h.replace('https://paxsolutio.com', '');
const LNK = (o) => { const u = U(cur(o).url), same = o.v.length > 1 && o.v.every((v) => v.url === o.v[0].url); return same && SEL[o.id] ? u + (u.includes('?') ? '&' : '?') + 'version=' + SEL[o.id] : u; };
const WA = (t) => 'https://wa.me/33743574234?text=' + encodeURIComponent(t);
const fmt = (n) => Math.round(n).toLocaleString('fr-FR').replace(/\s/g, '\u202f') + '\u00a0€';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const UNIV = { engins: 'Engins et manutention', 'deux-roues': 'Deux-roues', sport: 'Équipements sportifs', innovations: 'Innovations' };
const SCN = { chantier: '/site/of/img/s_engins.webp', hall: '/site/of/img/hall.webp', sport: '/site/of/img/s_sport.webp', ville: '/site/of/img/s_mob.webp', pre: '/site/of/img/s_inno.webp' };
const OFF = [
  { id: 'mp15', u: 'engins', name: 'Mini-pelle 1,5 t', sous: 'Terrassement de maison, piscine, réseaux : la plus polyvalente de la gamme.', st: '2 en stock · 6 en janvier', ok: 1, img: 'mp15', scn: 'chantier', h: .5, ph: .44, big: '1,5 t',
    cle: [['1 500 kg', 'Poids'], ['1,80 m', 'Profondeur de fouille'], ['Kubota D722', 'Moteur']],
    v: [{ n: 'Pack Prêt-à-creuser', tag: 'Offre du moment', p: 7799, url: 'pack-pret-a-creuser', inc: ['3 godets au choix', 'Livraison et mise en route', 'Essai devant vous', '+1 an sur la structure'] },
      { n: 'Mini-pelle seule', p: 7199, url: 'minipelle-compacte-1t5', inc: ['1 godet inclus', 'Livraison offerte jusqu’à 150 km', 'Garantie 2 ans'] }],
    real: { t: 'vid', src: '/site/of/vid/essai.mp4', poster: '/site/of/vid/essai.webp', cap: 'Livrée et essayée devant le client' } },
  { id: 'ring', u: 'sport', name: 'Ring escamotable', sous: 'Se replie contre le mur en fin de séance. Format 5 × 5 m, le plus courant en club.', st: 'Sur commande', img: 'ring', scn: 'sport', h: .27, ph: .26, big: '5 × 5 m',
    cle: [['5 × 5 m', 'Format club'], ['1 h', 'Montage à 3 ou 4'], ['2 ans', 'Garantie constructeur']],
    v: [{ n: 'Ring escamotable 5 × 5 m', p: 3199, url: 'ring-de-boxe-escamotable', inc: ['Logo de votre club inclus', 'Livré et monté jusqu’à 150 km', 'Rendu 3D à vos couleurs'] }],
    real: { t: 'img', src: '/site/of/img/r_ringclub.webp', cap: 'Installé dans un club de boxe' } },
  { id: 'mp1', u: 'engins', name: 'Mini-pelle 1 t', sous: 'Jardins, tranchées et passages étroits : la plus compacte de la gamme.', st: 'En stock', ok: 1, img: 'mp1', scn: 'chantier', h: .44, ph: .4, big: '1 t',
    cle: [['1 000 kg', 'Poids'], ['1,75 m', 'Profondeur de fouille'], ['KOOP', 'Moteur']],
    v: [{ n: 'Mini-pelle 1 t, moteur KOOP', p: 5039, url: 'mini-pelle-1t-koop', inc: ['Livraison offerte jusqu’à 150 km', 'Garantie 2 ans'] }],
    real: { t: 'vid', src: '/site/of/vid/chargement.mp4', poster: '/site/of/vid/chargement.webp', cap: 'Chargée pour la livraison' } },
  { id: 'tailg', u: 'deux-roues', name: 'Scooter TAILG B16', sous: 'La ville au quotidien, sans essence. Équivalent 50 cm³.', st: 'Sur commande', img: 'tailg', scn: 'ville', h: .42, ph: .4, big: '45 km/h',
    cle: [['60 km', 'Autonomie annoncée'], ['54 kg', 'Avec batterie'], ['45 km/h', 'Bridé']],
    v: [{ n: 'Scooter B16', p: 420, url: 'scooter-electrique-tailg-x51-mobilite-urbaine', inc: ['Livraison offerte jusqu’à 150 km', 'Batterie amovible'] },
      { n: 'Pack prêt à rouler', p: 609, url: 'scooter-electrique-tailg-x51-mobilite-urbaine', inc: ['Mise en route et réglages', 'Casque offert', 'Sac à dos à LED'] }] },
  { id: 'quai', u: 'engins', name: 'Pack Quai prêt', sous: 'Un chariot diesel 2 t prêt à travailler dans la cour et sur le quai.', st: 'Sur commande', img: 'diesel', scn: 'hall', h: .5, ph: .44, big: '2 000 kg',
    cle: [['2 000 kg', 'Capacité'], ['3 m', 'Levée'], ['Diesel', 'Énergie']],
    v: [{ n: 'Pack Quai prêt', p: 6999, url: 'pack-quai-pret', inc: ['Fourches montées', 'Mise en service sur place', 'Prise en main'] }] },
  { id: 'mk', u: 'innovations', name: 'Débroussailleuse radiocommandée', short: 'Débroussailleuse', sous: 'Elle broie l’herbe haute, les ronces et les friches sur les talus, pilotée à distance.', st: 'En stock en Europe', ok: 1, img: 'mk800', scn: 'pre', h: .34, ph: .32, big: '45°',
    cle: [['80 ou 100 cm', 'Largeur de broyage'], ['45°', 'Pente admise'], ['400 m', 'Portée radio']],
    v: [{ n: 'MK800-G', p: 4290, url: 'broyeur-radiocommande-chenilles-mk800-g', inc: ['48 fléaux en acier', 'Télécommande 400 m'] },
      { n: 'MK1000-T', p: 5490, url: 'broyeur-radiocommande-chenilles-mk1000-t', inc: ['Arceau de protection', 'Gyrophare', 'Télécommande 400 m'] }] },
  { id: 'chariot', u: 'engins', name: 'Chariot élévateur 2 t', sous: 'Électrique ou gaz, pour l’entrepôt, le magasin et le quai.', st: 'Sur commande', img: 'chariot', scn: 'hall', h: .5, ph: .44, big: '2 000 kg',
    cle: [['2 000 kg', 'Capacité'], ['Électrique ou gaz', 'Énergie'], ['60 jours', 'Délai au plus']],
    v: [{ n: 'Chariot élévateur 2 t', p: 5999, url: 'chariot-elevateur-2-tonnes', inc: ['Livraison offerte jusqu’à 150 km', 'Garantie 2 ans'] }] },
  { id: 'bee', u: 'deux-roues', name: 'Surron Light Bee', sous: 'Cinquante-neuf kilos, une vraie moto. Pour la ville et les chemins.', st: 'Selon disponibilité', img: 'lightbee', scn: 'ville', h: .4, ph: .38, big: '59 kg',
    cle: [['59 kg', 'Avec batterie'], ['60 km', 'Autonomie annoncée'], ['10 kW', 'En pointe']],
    v: [{ n: 'Light Bee', p: 2999, url: 'surron-light-bee', inc: ['Livraison offerte jusqu’à 150 km', 'Batterie amovible'] },
      { n: 'Pack prêt à rouler', p: 3188, url: 'surron-light-bee', inc: ['Mise en route et réglages', 'Casque offert', 'Sac à dos à LED'] }] }
];
;(window.PX_PRIX&&OFF.forEach(o=>{const g={};o.v.forEach(v=>{(g[v.url]=g[v.url]||[]).push(v)});Object.entries(g).forEach(([u,vs])=>{const p=window.PX_PRIX[u];if(p&&vs.every(v=>v.p===vs[0].p))vs.forEach(v=>{v.p=p})})}));

const SEL = {}; OFF.forEach((o) => SEL[o.id] = 0);
const cur = (o) => o.v[SEL[o.id]];
const imgOf = (o) => `/site/of/img/c_${o.img}.webp`;
const from = (o) => o.v.length > 1 ? Math.min(...o.v.map((v) => v.p)) : o.v[0].p;
const ICO = { arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>', wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 1 1-4.2-7.6L21 3l-1.3 4.1A9 9 0 0 1 21 12z"/></svg>', lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>', tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>', clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>', truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 7h11v10H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>' };
const cle = (o) => `<dl class="cle">${o.cle.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
const vers = (o) => o.v.length < 2 ? '' : `<div class="vers" role="radiogroup" aria-label="Version">${o.v.map((v, i) => `<button type="button" role="radio" aria-checked="${i === SEL[o.id]}" data-o="${o.id}" data-v="${i}"><span>${v.tag ? `<small>${v.tag}</small>` : ''}<b>${v.n}</b></span><em>${fmt(v.p)}</em></button>`).join('')}</div>`;
const inc = (o) => `<ul class="inc">${cur(o).inc.map((x) => `<li>${x}</li>`).join('')}</ul>`;
/* liens vers les fiches et WhatsApp : ouverts depuis la page qui contient cette section */
R.addEventListener('click', (e) => { const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented) return; const h = a.getAttribute('href'); if (!h || h.startsWith('#')) return;
  e.preventDefault(); const u = new URL(a.href, location.href);
  if (u.origin === location.origin) { (window.top || window).location.href = u.pathname + u.search + u.hash; return; }
  if (/^(mailto|tel):/.test(h)) { (window.top || window).location.href = a.href; return; } window.open(a.href, '_blank', 'noopener'); });
const cta = (o, glass) => `<a class="btn b-blue" data-buy href="${LNK(o)}">Commander ${ICO.arrow}</a><a class="btn ${glass ? 'b-glass' : 'b-ghost'}" href="${WA('Bonjour, je souhaite un devis pour : ' + o.name + ' (' + cur(o).n + ').')}" target="_blank" rel="noopener">${ICO.wa} Devis</a>`;
const st = (o) => `<span class="dot${o.ok ? ' ok' : ''}">${o.st}</span>`;
// compteur de prix
const tween = (el, to) => { if (!el) return; const fr = +el.dataset.v || to; el.dataset.v = to; if (RM || fr === to) { el.textContent = fmt(to); return; } const t0 = performance.now(); const f = (t) => { const k = Math.min(1, (t - t0) / 550), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(fr + (to - fr) * e); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
const showReal = (o) => { const r = o.real; if (!r) return; const c = R.getElementById('lbc'); c.innerHTML = (r.t === 'vid' ? `<video src="${r.src}" poster="${r.poster}" autoplay muted loop playsinline controls></video>` : `<img src="${r.src}" alt="${r.cap}">`) + `<p>${r.cap}</p>`; const d = R.getElementById('lb'); d.showModal(); d.addEventListener('close', () => c.innerHTML = '', { once: true }); };
const afterHtml = () => `<div class="also"><span>Aussi disponibles, en ligne ou sur devis :</span>${[['Mini-pelle 2 t', U2('/engins/mini-pelles')], ['Mini-pelle 3 t', U2('/engins/mini-pelles')], ['Pelle compacte 4 t', U2('/engins/mini-pelles')], ['Chariot électrique', U2('/engins/chariots-elevateurs')], ['Chariot tout-terrain', U2('/engins/chariots-elevateurs')], ['Canapés premium', U('canapes-premium-familial-cuir-tissus')], ['BYD Seal 5 DM-i', U('byd-seal-5-dmi')]].map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</div>
  <div class="ph">
    <a class="phc" href="${WA('Bonjour, je cherche une machine qui n’est pas dans vos offres.')}" target="_blank" rel="noopener"><img src="/site/of/img/usine.webp" alt="" loading="lazy"><b>Votre machine n’est pas là&nbsp;?</b><p>Chargeuses, dumpers, nacelles : donnez-nous le modèle et le budget, nous la cherchons à l’usine, au prix de l’import direct.</p><span class="btn b-blue">Faire chercher ma machine ${ICO.arrow}</span></a>
    <a class="phc" href="${WA('Bonjour, je souhaite être prévenu du prochain arrivage.')}" target="_blank" rel="noopener"><img src="/site/of/img/remorque.webp" alt="" loading="lazy" style="object-position:50% 40%"><b>Prévenu du prochain arrivage</b><p>Mini-pelles, chariots et machines importées, dès qu’elles arrivent à l’entrepôt.</p><span class="btn b-glass">M’inscrire aux alertes</span></a>
    <div class="pay"><b>Payer en toute sécurité</b><p>En une fois ou avec un acompte, et en 3 à 12 fois sous réserve d’acceptation.</p><ul><li><i>${ICO.lock}</i>Carte (Airwallex) ou PayPal</li><li><i>${ICO.tag}</i>Prix net, le prix payé</li><li><i>${ICO.clock}</i>Devis en 12 heures</li></ul></div>
  </div>
  <p class="legal">TVA non applicable, art. 293 B du CGI. Prix, disponibilité et transport précisés avant commande. Paiement en plusieurs fois sous réserve d’acceptation : un crédit vous engage et doit être remboursé.</p>`;
let stops = [];

const INIT = {
  /* ---------- 1. Showroom ---------- */
  showroom(r) {
    const N = OFF.length, track = r.querySelector('.sh-track'), scene = r.querySelector('.sh-view'), bg = r.querySelector('.sh-bg'), stage = r.querySelector('.sh-stage'), hud = r.querySelector('.hud'), rail = r.querySelector('.rail'), real = r.querySelector('.real'), hint = r.querySelector('.hint');
    const mob = () => matchMedia('(max-width:900px)').matches || RM;
    track.style.height = `calc(${N * 70}vh + 100vh)`;
    stage.innerHTML = OFF.map((o) => `<div class="pz" data-id="${o.id}"><span class="sd"></span><img class="rf" src="${imgOf(o)}" alt=""><img src="${imgOf(o)}" alt="${o.name}"></div>`).join('');
    const pz = [...stage.children];
    rail.innerHTML = OFF.map((o, i) => `<button type="button" data-i="${i}" aria-label="${o.name}"><img src="${imgOf(o)}" alt=""><span>${o.name}</span></button>`).join('') + '<span class="bar"><i></i></span>';
    const bar = rail.querySelector('.bar i');
    let W = 0, H = 0, vx = 0, vy = 0, sc = 1, ox = 0, oy = 0, pos = 0, tgt = 0, idx = -1, raf = 0, vis = true;
    const lay = () => { W = scene.clientWidth; H = scene.clientHeight; sc = Math.max(W / 2200, H / 1242) * 1.02; ox = (W - 2200 * sc) / 2; oy = (H - 1242 * sc) / 2 + (mob() ? 0 : H * .03); vx = ox + 1100 * sc; vy = oy + 1242 * .593 * sc; pz.forEach((el, i) => el.style.height = (H * OFF[i].h * (mob() ? .9 : 1)) + 'px'); };
    const plateau = (x) => { const i = Math.floor(x), f = x - i, g = f < .3 ? 0 : f > .7 ? 1 : ((f - .3) / .4); return i + g * g * (3 - 2 * g); };
    const fromScroll = () => { if (mob()) return; const b = track.getBoundingClientRect(), p = Math.min(1, Math.max(0, -b.top / (b.height - innerHeight))); tgt = plateau(p * (N - 1)); hint.style.opacity = p > .02 ? 0 : .85; };
    const hudHtml = (o, i) => `<div class="top anim"><span class="n">${String(i + 1).padStart(2, '0')}<i> / ${String(N).padStart(2, '0')}</i></span><span>${UNIV[o.u]}</span></div>
      <div class="anim"><h3>${o.name}</h3></div><p class="sous anim">${o.sous}</p><div class="anim">${cle(o)}</div>${o.v.length > 1 ? `<div class="anim">${vers(o)}</div>` : ''}<div class="anim">${inc(o)}</div>
      <div class="buy"><div class="pr"><small>${cur(o).tag ? cur(o).tag + ' · prix net' : 'Prix net'}</small><b class="num" data-v="${cur(o).p}">${fmt(cur(o).p)}</b></div>${st(o)}</div><div class="cta">${cta(o)}</div>`;
    const setIdx = (i) => { idx = i; const o = OFF[i]; hud.classList.remove('chg'); hud.innerHTML = hudHtml(o, i); void hud.offsetWidth; hud.classList.add('chg');
      rail.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-current', String(j === i)));
      if (o.real) { real.hidden = false; real.querySelector('img').src = o.real.poster || o.real.src; real.querySelector('.t').textContent = 'Voir en vrai'; real.onclick = () => showReal(o); } else real.hidden = true; };
    hud.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b || !b.dataset.o) return; const o = OFF[idx]; SEL[o.id] = +b.dataset.v;
      hud.querySelectorAll('.vers button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      hud.querySelector('.inc').outerHTML = inc(o); hud.querySelector('.pr small').textContent = cur(o).tag ? cur(o).tag + ' · prix net' : 'Prix net'; tween(hud.querySelector('.pr b'), cur(o).p);
      hud.querySelector('.cta').innerHTML = cta(o); });
    const go = (i) => { i = Math.max(0, Math.min(N - 1, i)); if (mob()) { tgt = i; return; } const b = track.getBoundingClientRect(), top = scrollY + b.top; scrollTo({ top: top + (b.height - innerHeight) * (i / (N - 1)), behavior: RM ? 'auto' : 'smooth' }); };
    rail.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
    r.querySelectorAll('.sh-nav button').forEach((b) => b.addEventListener('click', () => go(Math.round(tgt) + +b.dataset.d)));
    let sx = null; scene.addEventListener('pointerdown', (e) => { if (mob() && !e.target.closest('button,a')) sx = e.clientX; });
    scene.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 40) go(Math.round(tgt) + (e.clientX < sx ? 1 : -1)); sx = null; });
    const draw = () => {
      const m = mob(), fgx = m ? W * .55 : W * .66, fgy = H * (m ? .84 : .9);
      const z = 1 + pos * (m ? .015 : .03);
      bg.style.transform = `translate(${vx}px,${vy}px) scale(${z}) translate(${-vx}px,${-vy}px) translate(${ox}px,${oy}px) scale(${sc})`;
      pz.forEach((el, i) => { const t = i - pos; let d, x, op, blur = 0;
        if (t >= 0) { d = 1 + t * 3.1; x = vx + (fgx - vx) / d; op = t < 1.15 ? 1 : Math.max(0, 1 - (t - 1.15) / .6); blur = Math.max(0, (t - .3) * 1.1); }
        else { d = Math.max(.35, 1 + t * .45); x = fgx + t * W * .85; op = Math.max(0, 1 + t * 1.5); blur = -t * 4; }
        const y = vy + (fgy - vy) / d, s = 1 / d;
        if (op <= .001) { el.style.visibility = 'hidden'; return; } el.style.visibility = '';
        el.style.transform = `translate(${x}px,${y}px) translate(-50%,-100%) scale(${s})`; el.style.opacity = op; el.style.zIndex = Math.round(100 - t * 10);
        el.style.filter = blur > .05 ? `blur(${blur.toFixed(2)}px) brightness(${1 + Math.min(.12, Math.max(0, t) * .06)})` : 'none'; });
      const i = Math.round(pos); if (i !== idx) setIdx(i);
      bar.style.width = (pos / (N - 1) * 100) + '%';
    };
    const tick = () => { raf = requestAnimationFrame(tick); if (!vis) return; fromScroll(); const d = tgt - pos; if (Math.abs(d) < .0005) { if (pos !== tgt) { pos = tgt; draw(); } return; } pos += d * (RM ? 1 : .085); draw(); };
    const io = new IntersectionObserver(([e]) => vis = e.isIntersecting); io.observe(scene);
    const rs = () => { lay(); draw(); }; addEventListener('resize', rs); lay(); setIdx(0); draw(); raf = requestAnimationFrame(tick);
    stops.push(() => { cancelAnimationFrame(raf); removeEventListener('resize', rs); io.disconnect(); });
  },
  /* ---------- 2. En situation ---------- */
  situation(r) {
    const acc = r.querySelector('.acc'), tabs = r.querySelector('.si-tabs');
    const cats = ['tout', ...Object.keys(UNIV)];
    let f = 'tout';
    tabs.innerHTML = cats.map((c) => `<button type="button" data-c="${c}" aria-pressed="${c === f}">${c === 'tout' ? 'Toutes les offres' : UNIV[c]}<i>${c === 'tout' ? OFF.length : OFF.filter((o) => o.u === c).length}</i></button>`).join('');
    const panel = (o, open) => `<article class="acp" data-id="${o.id}" aria-expanded="${open}" tabindex="0" style="--bg:url(${SCN[o.scn]});--ph:${o.ph * 100}%">
      <div class="bg"></div><span class="gs"></span><img class="prod" src="${imgOf(o)}" alt="${o.name}" loading="lazy">
      <div class="col" aria-hidden="true"><img src="${imgOf(o)}" alt=""><span>${o.short || o.name}</span><b>${o.v.length > 1 ? '<i>dès</i>' : ''}${fmt(from(o))}</b></div>
      <span class="st dot${o.ok ? ' ok' : ''}">${o.st}</span>${o.v.some((v) => v.tag) ? `<span class="tag">${o.v.find((v) => v.tag).tag}</span>` : ''}
      <div class="info"><div><p class="u">${UNIV[o.u]}${o.real ? `<button type="button" class="realb" data-real="${o.id}"><img src="${o.real.poster || o.real.src}" alt="">Voir en vrai</button>` : ''}</p><h3>${o.name}</h3><p class="sous">${o.sous}</p>${cle(o)}</div>
        <div class="rt">${vers(o)}<div class="pr"><b class="num" data-v="${cur(o).p}">${fmt(cur(o).p)}</b><small>prix net · ${cur(o).inc.slice(0, 2).join(' · ').toLowerCase()}</small></div><div class="cta">${cta(o, 1)}</div></div></div></article>`;
    /* place chaque machine au centre de l'espace libre entre le haut du panneau et le texte */
    const fit = (p) => { const im = p.querySelector('.prod'), inf = p.querySelector('.info'), gs = p.querySelector('.gs'); if (!im.naturalWidth) return;
      const mob = innerWidth <= 760, W = p.clientWidth, top0 = 70, bot0 = inf.offsetTop - 16, bh = Math.max(80, bot0 - top0);
      const r = im.naturalWidth / im.naturalHeight, h = Math.min(bh, W * .8 / r, mob ? 250 : 400), w = h * r, t = top0 + (bh - h) / 2;
      Object.assign(im.style, { top: t + 'px', height: h + 'px', width: w + 'px', maxWidth: 'none' }); Object.assign(gs.style, { top: (t + h - 24) + 'px', width: Math.min(w * .8, W * .7) + 'px' }); };
    /* panneau ouvert trop étroit pour deux colonnes : texte sur une colonne et panneaux plus hauts */
    const narrow = () => { const ps = acc.querySelectorAll('.acp'), c = [...ps].find((x) => x.getAttribute('aria-expanded') !== 'true'); let n = false;
      if (innerWidth > 760 && c) { const cs = getComputedStyle(c), g = parseFloat(getComputedStyle(acc).columnGap) || 0; n = acc.clientWidth - (ps.length - 1) * (parseFloat(cs.flexBasis) + g) < 620; }
      acc.classList.toggle('narrow', n); };
    const fitAll = () => { narrow(); acc.querySelectorAll('.acp').forEach(fit); }; const ro = new ResizeObserver((es) => es.forEach((e) => fit(e.target)));
    addEventListener('resize', fitAll);
    const fill = () => { const L = OFF.filter((o) => f === 'tout' || o.u === f); acc.innerHTML = L.map((o, i) => panel(o, i === 0)).join(''); acc.querySelectorAll('.acp').forEach((p) => { ro.observe(p); p.querySelector('.prod').addEventListener('load', () => fit(p)); }); requestAnimationFrame(fitAll); };
    const open = (p) => { if (!p || p.getAttribute('aria-expanded') === 'true') return; acc.querySelectorAll('.acp').forEach((x) => x.setAttribute('aria-expanded', String(x === p))); };
    let ht; acc.addEventListener('pointerover', (e) => { if (e.pointerType !== 'mouse') return; const p = e.target.closest('.acp'); clearTimeout(ht); ht = setTimeout(() => open(p), 140); });
    acc.addEventListener('click', (e) => { const rb = e.target.closest('[data-real]'); if (rb) { showReal(OFF.find((o) => o.id === rb.dataset.real)); return; }
      const b = e.target.closest('.vers button'); if (b) { const o = OFF.find((x) => x.id === b.dataset.o), p = b.closest('.acp'); SEL[o.id] = +b.dataset.v; b.parentNode.querySelectorAll('button').forEach((x) => x.setAttribute('aria-checked', String(x === b))); tween(p.querySelector('.pr b'), cur(o).p); p.querySelector('.pr small').textContent = 'prix net · ' + cur(o).inc.slice(0, 2).join(' · ').toLowerCase(); p.querySelector('.cta').innerHTML = cta(o, 1); return; }
      open(e.target.closest('.acp')); });
    acc.addEventListener('focusin', (e) => open(e.target.closest('.acp')));
    tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; f = b.dataset.c; tabs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); fill(); });
    fill();
  },

  /* ---------- 4. Carrousel ---------- */
  carrousel(r) {
    const N = OFF.length, ring = r.querySelector('.ring'), row = r.querySelector('.cats .row'), cats = r.querySelector('.cats'), dots = r.querySelector('.dots'), det = r.querySelector('.det');
    const GLOW = { engins: 'rgba(242,194,48,.32)', 'deux-roues': 'rgba(23,107,255,.4)', sport: 'rgba(224,72,62,.32)', innovations: 'rgba(93,178,71,.34)' };
    const MH = { mp15: '86%', mp1: '78%', ring: '52%', tailg: '84%', quai: '82%', mk: '62%', chariot: '82%', bee: '74%' };
    const KEYS = Object.keys(UNIV);
    let c = 0;
    ring.insertAdjacentHTML('beforeend', OFF.map((o, i) => `<article class="cd" data-i="${i}" style="--glow:${GLOW[o.u]};--mh:${MH[o.id]}"><h3>${o.short || o.name}</h3><p class="meta"><span><b>${o.v.length > 1 ? 'dès ' : ''}${fmt(from(o))}</b></span><span>${o.st.split(' · ')[0]}</span><span>${o.cle[0][0]}</span></p>${o.v.some((v) => v.tag) ? `<span class="tg">${o.v.find((v) => v.tag).tag}</span>` : ''}<div class="im"><img src="${imgOf(o)}" alt="${o.name}" draggable="false"></div></article>`).join(''));
    const cards = [...ring.querySelectorAll('.cd')];
    row.innerHTML = [0, 1, 2].map((n) => KEYS.map((k) => `<button type="button" data-k="${k}"${n === 1 ? '' : ' tabindex="-1" aria-hidden="true"'}>${UNIV[k].replace(' et manutention', '')}</button>`).join('')).join('');
    dots.innerHTML = OFF.map((o, i) => `<button type="button" data-i="${i}" aria-label="${o.name}"></button>`).join('');
    const detHtml = (o) => `<div class="anim"><p class="u">${UNIV[o.u]}</p><h3 style="font-size:clamp(30px,2.6vw,42px);margin-top:6px">${o.name}</h3><p class="s">${o.sous}</p>${cle(o)}</div>
      <div class="anim">${o.v.length > 1 ? vers(o) : ''}${inc(o)}</div>
      <div class="anim"><div class="pr"><small>${cur(o).tag ? cur(o).tag + ' · prix net' : 'Prix net'}</small><b class="num" data-v="${cur(o).p}">${fmt(cur(o).p)}</b></div><div class="cta">${cta(o, 1)}</div>
        <p style="margin-top:12px">${st(o)}</p>${o.real ? `<button type="button" class="rb"><img src="${o.real.poster || o.real.src}" alt="">Voir en vrai</button>` : ''}</div>`;
    const place = () => {
      const w = cards[0].offsetWidth, mob = innerWidth < 600, gap = mob ? w * 1.02 : w * 1.06;
      cards.forEach((el, i) => { let o = ((i - c) % N + N + N / 2) % N - N / 2; o = Math.round(o); el.dataset.o = o;
        const a = Math.abs(o), s = a === 0 ? 1 : a === 1 ? .8 : .66, x = o === 0 ? 0 : Math.sign(o) * (gap * .86 + (a - 1) * gap * .72), y = a === 0 ? 0 : a * 34;
        el.style.transform = `translate(${x}px,${y}px) scale(${s})`; el.style.opacity = a > 2 ? 0 : a === 0 ? 1 : a === 1 ? .7 : .35; el.style.zIndex = 10 - a;
        el.style.filter = a ? `brightness(.75) blur(${a > 1 ? 1.5 : 0}px)` : 'none'; el.style.pointerEvents = a > 1 ? 'none' : ''; el.setAttribute('aria-hidden', a > 1); });
      dots.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-current', String(i === c)));
      const k = OFF[c].u; row.querySelectorAll('button').forEach((b) => b.setAttribute('aria-current', String(b.dataset.k === k)));
      setTimeout(() => { const b = row.querySelectorAll(`[data-k="${k}"]`)[1]; row.style.transform = `translate(${cats.clientWidth / 2 - (b.offsetLeft + b.offsetWidth / 2)}px,-50%)`; }, 20);
      det.innerHTML = detHtml(OFF[c]);
    };
    const go = (i) => { c = ((i % N) + N) % N; place(); };
    ring.addEventListener('click', (e) => { if (e.target.closest('.arr')) { go(c + (e.target.closest('.arr').classList.contains('r') ? 1 : -1)); return; } const cd = e.target.closest('.cd'); if (cd && !moved) go(+cd.dataset.i); });
    dots.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
    row.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go(OFF.findIndex((o) => o.u === b.dataset.k)); });
    ring.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(c + 1); if (e.key === 'ArrowLeft') go(c - 1); });
    let sx = null, moved = false;
    ring.addEventListener('pointerdown', (e) => { if (e.target.closest('.arr')) return; sx = e.clientX; moved = false; });
    addEventListener('pointerup', (e) => { if (sx === null) return; const d = e.clientX - sx; if (Math.abs(d) > 40) { moved = true; go(c + (d < 0 ? 1 : -1)); } sx = null; setTimeout(() => moved = false, 0); });
    det.addEventListener('click', (e) => { const o = OFF[c]; if (e.target.closest('.rb')) { showReal(o); return; } const b = e.target.closest('.vers button'); if (!b) return; SEL[o.id] = +b.dataset.v;
      det.querySelectorAll('.vers button').forEach((x) => x.setAttribute('aria-checked', String(x === b))); det.querySelector('.inc').outerHTML = inc(o);
      det.querySelector('.pr small').textContent = cur(o).tag ? cur(o).tag + ' · prix net' : 'Prix net'; tween(det.querySelector('.pr b'), cur(o).p); det.querySelector('.cta').innerHTML = cta(o, 1); });
    const rs = () => place(); addEventListener('resize', rs); stops.push(() => removeEventListener('resize', rs));
    place();
  },
  /* ---------- 3. Comptoir ---------- */
  comptoir(r) {
    const stg = r.querySelector('.stage'), pk = r.querySelector('.pickg'), buy = r.querySelector('.buy'), pw = stg.querySelector('.prodw'), mode = stg.querySelector('.mode');
    let o = OFF[0], m = 'studio';
    r.querySelector('.cnt').textContent = OFF.length + ' offres';
    pk.innerHTML = OFF.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="${i === 0}"><img src="${imgOf(x)}" alt=""><span>${x.name.replace('Débroussailleuse radiocommandée', 'Débroussailleuse')}</span><em>${x.v.length > 1 ? 'dès ' : ''}${fmt(from(x))}</em></button>`).join('');
    const buyHtml = () => `<span class="uu">${UNIV[o.u]}</span><h3>${o.name}</h3><p class="sous">${o.sous}</p>
      <div style="margin:18px 0 16px;display:grid;gap:12px">${o.v.length > 1 ? `<p class="cards-t" style="margin:0"><span>Votre version</span></p>${vers(o)}` : ''}${inc(o)}</div>
      <div class="tot"><div><small>${cur(o).tag ? cur(o).tag + ' · prix net' : 'Prix net, TVA non applicable'}</small><b class="num" data-v="${cur(o).p}">${fmt(cur(o).p)}</b></div></div>
      <div class="cta"><a class="btn b-blue" data-buy href="${LNK(o)}">Commander · ${fmt(cur(o).p)} ${ICO.arrow}</a><a class="btn b-ghost" href="${WA('Bonjour, une question sur : ' + o.name + ' (' + cur(o).n + ').')}" target="_blank" rel="noopener">${ICO.wa} Poser une question</a></div>
      <ul class="rz"><li>${ICO.lock}<span><b>Paiement sécurisé</b> par carte (Airwallex) ou PayPal</span></li><li>${ICO.truck}<span><b>Vendu et livré par PaxSolutio</b> depuis Escaudain (Nord)</span></li><li>${ICO.clock}<span><b>Devis en 12 heures</b> pour le transport au-delà de 150 km</span></li></ul>`;
    const setMode = (k) => { if (k === 'vrai' && !o.real) k = 'studio'; m = k; stg.classList.toggle('situ', k === 'situ'); stg.classList.toggle('vrai', k === 'vrai');
      mode.querySelectorAll('button').forEach((b) => { b.setAttribute('aria-pressed', String(b.dataset.m === k)); if (b.dataset.m === 'vrai') b.disabled = !o.real; });
      const rv = stg.querySelector('.realv'); rv.innerHTML = k === 'vrai' ? (o.real.t === 'vid' ? `<video src="${o.real.src}" poster="${o.real.poster}" autoplay muted loop playsinline></video>` : `<img src="${o.real.src}" alt="${o.real.cap}">`) + `<p>${o.real.cap}</p>` : ''; };
    const render = (anim) => {
      const apply = () => { stg.style.setProperty('--ph', o.ph * 118 + '%'); stg.querySelector('.scn').style.setProperty('--bg', `url(${SCN[o.scn]})`);
        stg.querySelector('.big').textContent = o.big; pw.querySelector('.pi').src = imgOf(o); pw.querySelector('.pi').alt = o.name; pw.querySelector('.rf').src = imgOf(o);
        stg.querySelector('.specs').innerHTML = o.cle.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('');
        const s = stg.querySelector('.stt'); s.className = 'stt dot' + (o.ok ? ' ok' : ''); s.textContent = o.st;
        buy.innerHTML = buyHtml(); setMode(m); stg.classList.remove('out'); };
      if (anim && !RM) { stg.classList.add('out'); setTimeout(apply, 280); } else apply(); };
    pk.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; pk.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); o = OFF[+b.dataset.i]; render(true); if (matchMedia('(max-width:1000px)').matches) stg.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    mode.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && !b.disabled) setMode(b.dataset.m); });
    buy.addEventListener('click', (e) => { const b = e.target.closest('.vers button'); if (!b) return; SEL[o.id] = +b.dataset.v; buy.querySelectorAll('.vers button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      buy.querySelector('.inc').outerHTML = inc(o); buy.querySelector('.tot small').textContent = cur(o).tag ? cur(o).tag + ' · prix net' : 'Prix net, TVA non applicable'; tween(buy.querySelector('.tot b'), cur(o).p);
      const a = buy.querySelector('[data-buy]'); a.href = U(cur(o).url); a.innerHTML = `Commander · ${fmt(cur(o).p)} ${ICO.arrow}`; });
    render(false);
  }
};
const app = R.getElementById('app'), P = Object.keys(INIT);
const show = (p) => { stops.forEach((f) => f()); stops = []; app.innerHTML = R.getElementById('t-' + p).innerHTML; app.querySelectorAll('[data-after]').forEach((d) => d.innerHTML = afterHtml()); INIT[p](app); };
const route = () => { const h = location.hash.slice(1); show('situation'); };
addEventListener('hashchange', route); route();
}

})();
