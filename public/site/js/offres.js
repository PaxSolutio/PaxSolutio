/* Section « Nos offres » (page /offres) : reprise du bloc de l'accueil. Généré par port_offres_page.py. */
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
