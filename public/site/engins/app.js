import { h, render, Component } from '/site/engins/js-preact.js';
import htm from '/site/engins/js-htm.js';
const html = htm.bind(h);

const PHONE = '+33743574234';
const WA = (t) => 'https://wa.me/33743574234?text=' + encodeURIComponent(t);
const TEL = 'tel:' + PHONE;
const S15 = '/site/engins/img/s15.webp';
const GAP = [13.7, 9.5, 6.6, 5.7, 7, 5.7, 6.4, 9, 13.2, 12.3, 12.1, 13, 14.8, 14.5, 13.2, 13];

/* ---------- données ---------- */
const MP = [
  { id: 'mp1', k: 0.7, t: '1 t', c: '1 t', name: 'Mini-pelle 1 t', img: '/site/engins/img/c_mp1.webp', sz: 0.72, l1: 'Poids', v1: '1 000 kg', l2: 'Fouille', v2: '1,75 m', l3: 'Poste', poste: 'Canopy', mot: ['KOOP', 'Briggs & Stratton'], prix: '5 039 € (KOOP)', prixMot: { KOOP: '5 039 €' }, stock: 'En stock', use: "Jardins, clôtures, accès étroits : passe par un portail", u: ['terr'], e: ['th'] },
  { id: 'mp15', k: 0.78, t: '1,5 t', c: '1,5 t', name: 'Mini-pelle 1,5 t', spr: S15, sz: 0.9, l1: 'Poids', v1: '1 500 kg', l2: 'Fouille', v2: '1,80 m', l3: 'Poste', poste: 'Canopy', mot: ['Kubota', 'KOOP', 'Briggs & Stratton', 'Rato'], prix: '7 199 € (Kubota)', prixMot: { Kubota: '7 199 €' }, best: true, hx: -18, stock: 'En stock', stockTxt: '2 en stock, 6 en janvier', use: 'Terrassement de maison, piscine, réseaux : la plus polyvalente', u: ['terr'], e: ['th'], extra: ['Moteur Kubota D722', '1 godet inclus', 'Livraison offerte jusqu\'à 150 km', 'Livrée en 7 jours ouvrés si en stock', 'Garantie 2 ans', 'En Pack Prêt-à-creuser : 7 799 € avec 3 godets'] },
  { id: 'mp2', k: 0.84, t: '2 t', c: '2 t', name: 'Mini-pelle 2 t', img: '/site/engins/img/c_mp2.webp', sz: 0.82, hx: 18, hy: 5, l1: 'Poids', v1: '2 000 kg', l2: 'Fouille', v2: '2,45 m', l3: 'Poste', poste: 'Cabine fermée', mot: ['Kubota'], prix: 'Sur devis', stock: 'Sur commande', use: "Fondations et tranchées jusqu'à 2,45 m, en cabine", u: ['terr'], e: ['th'] },
  { id: 'mp3', k: 0.9, t: '3 t', c: '3 t', name: 'Mini-pelle 3 t', img: '/site/engins/img/c_mp3.webp', sz: 0.86, l1: 'Poids', v1: '3 000 kg', l2: 'Fouille', v2: '2,45 m', l3: 'Poste', poste: 'Cabine fermée', mot: ['Kubota', 'Laidong'], prix: 'Sur devis', stock: 'Sur commande', use: 'Chantiers réguliers, VRD, gros volumes de terre', u: ['terr'], e: ['th'] },
  { id: 'mp4', k: 1, t: '4 t', c: '4 t', name: 'Pelle compacte 4 t', img: '/site/engins/img/c_mp4.webp', sz: 0.92, l1: 'Poids', v1: '3 810 kg', l2: 'Fouille', v2: '3,20 m', l3: 'Poste', poste: 'Cabine fermée', mot: ['Diesel refroidi par eau'], prix: 'Sur devis', stock: 'Sur commande', use: 'Gros terrassement, fouille de 3,20 m, brise-roche', u: ['terr'], e: ['th'] }
];
const HM = [
  { id: 'chel', k: 0.82, name: 'Chariot électrique', img: '/site/engins/img/c_ch_elec.webp', sz: 1, sub: '1 à 4,5 t · batterie plomb ou lithium', txt: 'Silencieux et sans émission : entrepôt, magasin, agroalimentaire.', b: ['Capacité de 1 à 4,5 t', 'Batterie plomb ou lithium'], prix: 'Sur devis', stock: 'Sur commande', u: ['lev'], e: ['el'] },
  { id: 'chdi', k: 0.86, name: 'Chariot diesel', img: '/site/engins/img/c_ch_diesel.webp', sz: 1, sub: '2 à 6 t · levée 3 m', txt: 'Puissant et endurant pour les cours, quais et zones extérieures.', b: ['Capacité de 2 à 6 t', "Levée standard 3 m, options jusqu'à 6 m", 'Chariot 2 t (2 000 kg, levée 3 m) : 5 999 €'], prix: '2 t : 5 999 €', best: true, stock: 'Sur commande', u: ['lev'], e: ['th'] },
  { id: 'chtt', k: 0.95, name: 'Chariot tout-terrain', img: '/site/engins/img/c_ch_tt.webp', sz: 1.05, sub: '1,5 à 10 t · 4 roues motrices', txt: 'Pneus agraires et 4 roues motrices pour chantiers, scieries et exploitations.', b: ['Capacité de 1,5 à 10 t', 'Versions articulées ou rigides'], prix: 'Sur devis', stock: 'Sur commande', u: ['lev'], e: [] },
  { id: 'trp', k: 0.55, name: 'Transpalette électrique', img: '/site/engins/img/c_transpal.webp', sz: 0.8, sub: "Jusqu'à 3 000 kg", txt: 'Déplacer des palettes lourdes sans effort, sur quai, en magasin ou en entrepôt.', b: ["Jusqu'à 3 000 kg", 'Levée et traction électriques'], prix: 'Sur devis', stock: 'Sur commande', u: ['lev', 'tr'], e: ['el'] },
  { id: 'ger', k: 0.7, name: 'Gerbeur électrique', img: '/site/engins/img/c_gerbeur.webp', sz: 0.85, sub: 'Plusieurs hauteurs de levée', txt: 'Lever et stocker les palettes en hauteur dans les rayonnages.', b: ['Plusieurs hauteurs de levée selon modèle', 'Version accompagnant ou à plateforme'], prix: 'Sur devis', stock: 'Sur commande', u: ['lev'], e: ['el'] },
  { id: 'emb', k: 0.62, name: 'Chariot embarquable', img: '/site/engins/img/c_embarq.webp', sz: 0.85, sub: '1 000 kg · 210 kg seulement', txt: 'Voyage avec le camion pour décharger chez le client, sans quai ni chariot sur place.', b: ['Charge 1 000 kg, levée 1,6 m', 'Seulement 210 kg, batterie plomb ou lithium'], prix: 'Sur devis', stock: 'Sur commande', u: ['lev', 'tr'], e: ['el'] }
];
const CH = [
  { id: 'mch', k: 0.72, name: 'Mini-chargeuse', img: '/site/engins/img/c_minichar.webp', sub: 'Roues ou chenilles', txt: "Conducteur debout à l'arrière : passe là où une chargeuse classique ne rentre pas.", b: ['Godet, fourches, tarière, balayeuse, lame', 'Paysagistes, petits chantiers, jardins'], prix: 'Sur devis', stock: 'Sur commande', u: ['terr', 'tr'], e: [] },
  { id: 'cha', k: 1, name: 'Chargeuse articulée', img: '/site/engins/img/c_chargeuse.webp', sub: 'Sur pneus', txt: "Polyvalente et rapide entre deux points du chantier ou de l'exploitation.", b: ['Godet standard ou grand volume, fourches', 'BTP, agriculture, négoce de matériaux'], prix: 'Sur devis', stock: 'Sur commande', u: ['terr', 'tr'], e: [] },
  { id: 'mdu', k: 0.7, name: 'Mini-dumper', img: '/site/engins/img/c_mdumper.webp', sub: 'Chenillé · thermique ou électrique', txt: 'Passe les portails et les jardins.', b: ['Benne basculante, autochargeuse selon version', 'Thermique ou électrique'], prix: 'Sur devis', stock: 'Sur commande', u: ['tr'], e: ['th', 'el'] }
];
const CP = [
  { id: 'rou', k: 0.62, name: 'Rouleau accompagnant', img: '/site/engins/img/c_rouleau.webp', sub: 'Diesel ou essence', txt: 'Double cylindre vibrant pour allées, tranchées et petites surfaces.', b: ['Moteur diesel ou essence', 'Facile à charger sur une remorque'], prix: 'Sur devis', stock: 'Sur commande', u: ['comp'], e: ['th'] },
  { id: 'tan', k: 0.85, name: 'Rouleau tandem', img: '/site/engins/img/c_tandem.webp', sub: 'Autoporté', txt: 'Enrobés, voiries, parkings et plateformes.', b: ['Vibration sur un ou deux cylindres', 'Plusieurs gabarits selon le chantier'], prix: 'Sur devis', stock: 'Sur commande', u: ['comp'], e: [] },
  { id: 'nac', k: 0.82, name: 'Nacelle ciseaux', img: '/site/engins/img/c_nacelle.webp', sub: 'Électrique · automotrice', txt: 'Travail en hauteur en intérieur et sur sol plat.', b: ['Électrique, sans émission', 'Version automotrice ou sur chenilles'], prix: '24 999 €', best: true, stock: 'Sur commande', u: ['haut'], e: ['el'] },
];
const CHARIOT_HERO = { id: 'chdi', t: '2 t', c: 'Chariot 2 t', name: 'Chariot élévateur 2 t', img: '/site/engins/img/c_ch_diesel.webp', sz: 0.95, l1: 'Capacité', v1: '2 000 kg', l2: 'Levée', v2: '3 m', l3: 'Usage', poste: 'cours et quais', mot: ['Diesel'], prix: '5 999 €', best: true, chariot: true };
const HERO = [...MP, CHARIOT_HERO];
const ALL = {};
[...MP, ...HM, ...CH, ...CP].forEach((p) => { ALL[p.id] = p; });
MP.forEach((m) => { m.sub = m.v1 + ' · fouille ' + m.v2; m.txt = m.use; m.b = [m.l1 + ' : ' + m.v1, 'Profondeur de fouille : ' + m.v2, 'Moteur : ' + m.mot.join(', '), 'Poste : ' + m.poste, ...(m.extra || [])]; });
const USAGES = [['terr', 'Terrassement'], ['lev', 'Levage et stockage'], ['tr', 'Transport de charges'], ['comp', 'Compactage'], ['haut', 'Travail en hauteur']];
const ENERG = [['th', 'Thermique'], ['el', 'Électrique']];
const EQ = ['Lame de remblai', 'Godets', 'Chenilles caoutchouc', 'Déport de flèche', 'Circuit marteau', 'Attache rapide'];
const GOD = [['g_tr', 'Godet de tranchée', '20 cm · réseaux, câbles'], ['g_te', 'Godet de terrassement', '40 cm · fouilles, fondations'], ['g_cu', 'Godet de curage', '100 cm · fossés, nivellement'], ['g_or', 'Godet orientable', 'Inclinable · talus, pentes'], ['g_tz', 'Godet trapézoïdal', 'Fossés en V, drainage'], ['g_ri', 'Dent de défonce', 'Sols durs, racines']];
const MOTS = ['Kubota', 'KOOP', 'Briggs & Stratton', 'Rato', 'Laidong'];
const SITU = [
  ['Jardin, clôture, allée', ['mp1', 'mdu']], ['Maison, piscine, réseaux', ['mp15', 'mch']], ['Fondations, tranchées', ['mp2', 'mp3']],
  ['Gros terrassement', ['mp4', 'cha']], ['Entrepôt, magasin', ['chel', 'ger']], ['Cour, quai, extérieur', ['chdi', 'chtt']], ['Voirie, enrobés', ['tan', 'rou']]
];
const ARR = new Date('2027-01-31T12:00:00+01:00'); /* arrivage de janvier : date à confirmer */
const STACK = [['Mini-pelle 1,5 t, moteur Kubota Stage V', '10 500 €'], ['3 godets au choix', '600 €'], ["Livraison et mise en route jusqu'à 150 km", '300 €'], ['+1 an de garantie sur châssis, flèche et balancier', 'Inclus'], ['Essai et prise en main devant vous', 'Inclus']];
const GAR = [['Livrée en 7 jours', 'En stock, elle arrive en 7 jours ouvrés. Sinon, le 4e godet est offert.'], ['Essai ou rien', 'Démarrée devant vous. Si elle ne correspond pas à la fiche, vous refusez sans frais.'], ['Solde après contrôle', "Avec l'acompte, vous réglez le solde une fois la machine vérifiée."]];
const FICHE = '/offres/';
const FX = { mp1: 'mini-pelle-1t-koop', mp15: 'minipelle-compacte-1t5', chdi: 'pack-quai-pret', nac: 'pack-hauteur' }; const FXC = { ...FX, chdi: 'chariot-elevateur-2-tonnes' };
const PACKS = [
  { id: 'chdi', n: 'Pack Quai prêt', m: 'Chariot élévateur 2 t', img: '/site/engins/img/c_ch_diesel.webp', k: 0.95, prix: '6 999 €', inc: ['Chariot diesel 2 000 kg, levée 3 m', 'Fourches montées', 'Mise en service et prise en main sur place'], cmp: "Le prix d'environ 45 jours de location d'un chariot 2 t*" },
  { id: 'nac', n: 'Pack Hauteur', m: 'Nacelle ciseaux électrique', img: '/site/engins/img/c_nacelle.webp', k: 0.85, prix: '24 999 €', inc: ['Nacelle ciseaux automotrice, sans émission', 'Mise en service et prise en main sur place', 'Transport chiffré sous 12 h'], cmp: 'Travail en hauteur en intérieur et sur sol plat' }
];
const FAQ = [
  ['Vos prix sont-ils HT ou TTC ?', "Nos prix sont des prix nets : la TVA n'est pas applicable (art. 293 B du CGI). Le prix annoncé est le prix payé."],
  ['Quels sont les délais de livraison ?', "Machine en stock : livrée sous 7 jours ouvrés. Sur commande : 60 jours maximum. Si le délai est dépassé, un 4e godet est offert sur les mini-pelles."],
  ['La livraison est-elle comprise ?', "Oui, la livraison est offerte jusqu'à 150 km sur toutes nos machines. Au-delà, le transport est chiffré sur le devis, poste par poste."],
  ['Livrez-vous en Belgique et à l\'étranger ?', "Oui. Notre société de transport expédie vers la France, l'Europe, le Maghreb et le Moyen-Orient. Le transport est chiffré sur devis."],
  ['Quelle garantie ?', "Sur toutes nos machines : 2 ans constructeur sur toute la machine, plus 1 an offert par PaxSolutio sur la structure (châssis, et flèche et balancier sur les mini-pelles)."],
  ['Puis-je voir la machine avant de payer ?', "Chaque machine est démarrée et essayée devant vous à la livraison : si elle ne correspond pas à la fiche, vous refusez la livraison sans frais. Avec le paiement en acompte et solde, le solde est réglé après contrôle de la machine."],
  ['Comment réserver une machine de l\'arrivage de janvier ?', "Par WhatsApp ou par téléphone, avec un acompte. Les 6 premières réservations reçoivent une attache rapide mécanique offerte. Le solde est réglé après contrôle de la machine."],
  ['En combien de temps recevez-vous un devis ?', "Sous 12 heures, sur WhatsApp ou par téléphone."],
  ['Quels moyens de paiement ?', "Achat classique, acompte et solde, crédit documentaire, ou financement professionnel avec nos partenaires, sous réserve d'acceptation."]
];

/* ---------- app ---------- */
class App extends Component {
  constructor() {
    super();
    this.state = { sel: 1, pos: 1, sel2: 0, pos2: 0, mot: null, eq: [0, 1, 2], fu: null, fe: null, fp: false, picks: [], q: null, sit: 1, faq: 0, f: {}, w: window.innerWidth, ready: false, bar: false, cfg: false, gd: [] };
  }
  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onR = () => this.setState({ w: window.innerWidth });
    window.addEventListener('resize', this.onR);
    this.onK = (e) => { if (e.key === 'Escape' && this.state.q) this.setState({ q: null }); };
    window.addEventListener('keydown', this.onK);
    this.onS = () => { const vis = (id) => { const e = document.getElementById(id); if (!e) return false; const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }; const h = document.querySelector('.hero'); const past = h && h.getBoundingClientRect().bottom < 0; const b = past && !vis('offre') && !vis('devis') && !vis('faq'); if (b !== this.state.bar) this.setState({ bar: b }); };
    window.addEventListener('scroll', this.onS, { passive: true });
    const imgs = HERO.map((x) => x.spr || x.img).map((src) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = src; }));
    Promise.race([Promise.all([...imgs, document.fonts ? document.fonts.ready : 0]), new Promise((r) => setTimeout(r, 2500))])
      .then(() => setTimeout(() => this.setState({ ready: true }), 150));
  }
  componentWillUnmount() { window.removeEventListener('scroll', this.onS); window.removeEventListener('resize', this.onR); window.removeEventListener('keydown', this.onK); }
  go(i, k) {
    const L = k ? this.hm() : HERO, N = L.length, P = k ? 'pos2' : 'pos', S = k ? 'sel2' : 'sel', R = k ? 'raf2' : 'raf';
    if (!N) return;
    i = ((Math.round(i) % N) + N) % N;
    const from = this.state[P]; let d = ((i - from) % N + N) % N; if (d > N / 2) d -= N;
    this.setState({ [S]: i }); cancelAnimationFrame(this[R]);
    if (this.mq.matches || Math.abs(d) < 0.001) { this.setState({ [P]: i }); return; }
    const dur = 650 + 280 * Math.min(Math.abs(d), 3), t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      this.setState({ [P]: t < 1 ? from + d * e : i });
      if (t < 1) this[R] = requestAnimationFrame(step);
    };
    this[R] = requestAnimationFrame(step);
  }
  down(e, k) { cancelAnimationFrame(k ? this.raf2 : this.raf); this.dr = { x: e.clientX, p: this.state[k ? 'pos2' : 'pos'], m: false, el: e.currentTarget, id: e.pointerId, k }; this.moved = false; }
  move(e) {
    const d = this.dr; if (!d) return; const dx = e.clientX - d.x;
    if (!d.m && Math.abs(dx) > 6) { d.m = true; try { d.el.setPointerCapture(d.id); } catch (_) {} }
    if (d.m) this.setState({ [d.k ? 'pos2' : 'pos']: d.p - dx / (d.k ? 320 : 240) });
  }
  up() { const d = this.dr; this.dr = null; if (!d) return; this.moved = d.m; const P = d.k ? 'pos2' : 'pos', S = d.k ? 'sel2' : 'sel'; if (d.m) this.go(this.state[P], d.k); else if (Math.abs(this.state[P] - this.state[S]) > 0.001) this.go(this.state[S], d.k); }
  ok(p) { const s = this.state; return (!s.fu || p.u.includes(s.fu)) && (!s.fe || p.e.includes(s.fe)) && (!s.fp || !!p.best); }
  hm() { return HM.filter((p) => this.ok(p)); }
  open(id) { if (this.moved) { this.moved = false; return; } this.setState({ q: id }); }
  toggle(id) { const s = this.state; this.setState({ picks: s.picks.includes(id) ? s.picks.filter((x) => x !== id) : [...s.picks, id] }); }
  ring(L, pos, C, k) {
    const N = L.length, wf = (f) => ((f % 16) + 16) % 16;
    return L.map((x, i) => {
      let tx, ty, sc, op, bl, z, fr = 14;
      if (!k) {
        const a = (i - pos) * 2 * Math.PI / N, c = Math.cos(a), q = (c + 1) / 2;
        sc = (0.3 + 0.7 * Math.pow(q, 2.4)) * x.sz; tx = Math.sin(a) * C.R; ty = -(1 - q) * C.lift;
        op = 0.72 + 0.28 * q; bl = (1 - q) * 2.2; z = Math.round(100 + c * 100); fr = wf(14 + Math.round(-a / (2 * Math.PI) * 16));
      } else {
        let d = ((i - pos) % N + N) % N; if (d >= N / 2) d -= N;
        if (d >= 0) { const q = d / (1 + 0.22 * d); sc = 1 / (1 + 0.95 * d); tx = C.gap * q; ty = -C.rise * q; op = Math.max(0, Math.min(1, 1 - (d - 1.4) / 0.6)); bl = d * 0.6; z = Math.round(500 - d * 60); }
        else { const u = -d; sc = 1 + 0.8 * u; tx = -620 * u; ty = 40 * u; op = Math.max(0, 1 - u * 1.25); bl = u * 5; z = Math.round(600 + u * 60); }
        sc *= x.sz;
      }
      const W = C.W, H = Math.round(W * 0.93);
      const hx = k ? 0 : (x.hx || 0), hy = k ? 0 : (x.hy || 0);
      const art = x.spr ? 'position:absolute;left:' + hx + '%;width:100%;height:100%;top:' + GAP[fr] + '%;background:url(' + x.spr + ') ' + (fr * 100 / 15).toFixed(3) + '% 0 / 1600% 100% no-repeat'
        : 'position:absolute;top:' + hy + '%;bottom:' + (-hy) + '%;width:100%;left:' + hx + '%;background:url(' + x.img + ') center bottom / contain no-repeat';
      const st = 'left:' + C.cx + 'px;top:' + C.cy + 'px;width:' + W + 'px;height:' + H + 'px;margin:-' + H + 'px 0 0 -' + (W / 2) + 'px;transform:translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + sc.toFixed(4) + ');z-index:' + z + ';opacity:' + op.toFixed(3) + ';filter:brightness(' + (1 - Math.min(0.25, bl * 0.08)).toFixed(3) + ')';
      return html`<button key=${x.id + i} class="mc" aria-label=${'Voir : ' + x.name} style=${st} onClick=${() => { if (this.moved) { this.moved = false; return; } k ? this.go(i, 1) : this.go(i, 0); }}>
        <span class="mc-in" style=${'animation-delay:' + (i * 160 + 450) + 'ms'}><span class="mc-sh"></span><span style=${art}></span></span></button>`;
    });
  }
  pill(on, label, fn, pressed) { return html`<button class=${'pill' + (on ? ' on' : '')} aria-pressed=${pressed ? String(on) : undefined} onClick=${fn}>${label}</button>`; }
  art(p, cls, m = 1) {
    const k = (p.k || 1) * m;
    if (p.spr) { const H = Math.round(240 * k * 1.3), W = Math.round(H * 488 / 454); return html`<div class=${cls} style=${'position:relative;left:' + Math.round(-0.13 * W) + 'px;top:' + Math.round(0.125 * H) + 'px;background:url(' + S15 + ') 93.333% 0 / 1600% 100% no-repeat;width:' + W + 'px;height:' + H + 'px;max-width:100%'}></div>`; }
    return html`<div class=${cls} style=${'background:url(' + p.img + ') center bottom / contain no-repeat;width:min(100%,' + Math.round(380 * k) + 'px);height:' + Math.round(240 * k) + 'px'}></div>`;
  }
  card(p, m = 1) {
    const on = this.state.picks.includes(p.id);
    return html`<div class="fl" key=${p.id}>
      <button class="fl-img" style=${'height:' + Math.round(240 * Math.max(1, m)) + 'px'} onClick=${() => this.open(p.id)} aria-label=${'Aperçu : ' + p.name}>${this.art(p, 'im', m)}<span class="sh"></span>
        <span class=${'badge' + (p.stock === 'En stock' ? ' in' : '')}>${p.stock}</span>${p.nouveau ? html`<span class="badge nv">Nouveau</span>` : null}</button>
      <div class="fl-t">${p.name}</div><div class="mono fl-s">${p.sub}</div>
      <div class="fl-p">${p.prix}</div>
      <div class="fl-b"><button class="btn-o" onClick=${() => this.open(p.id)}>Voir</button>${FXC[p.id] ? html`<a class="btn-o fl-dv fl-go" href=${FICHE + FXC[p.id]}>Commander</a>` : html`<a class="btn-o fl-dv" href=${WA((p.stock === 'En stock' ? 'Bonjour, je souhaite réserver : ' : 'Bonjour, je souhaite un devis pour : ') + p.name + '.')} target="_blank" rel="noopener">${p.stock === 'En stock' && p.prix.includes('€') ? 'Réserver' : 'Devis'}</a>`}</div>
      <button class=${'fl-cmp' + (on ? ' on' : '')} aria-pressed=${on} onClick=${() => this.toggle(p.id)}>${on ? '✓ Dans ma comparaison' : '+ Comparer'}</button>
    </div>`;
  }
  sec(id, title, label, list, bg, m = 1) {
    const L = list.filter((p) => this.ok(p));
    if (!L.length) return null;
    return html`<section id=${id} class="sec" style=${'background:' + bg}>
      <div class="sec-h"><h2 class="h2" dangerouslySetInnerHTML=${{ __html: title }}></h2><div class="mono">[ ${label} ]</div></div>
      <div class="g3">${L.map((p) => this.card(p, m))}</div></section>`;
  }
  render() {
    const s = this.state, mob = s.w < 900, m = HERO[s.sel], hm = this.hm(), h2 = hm[Math.min(s.sel2, hm.length - 1)];
    const motName = s.mot && m.mot.includes(s.mot) ? s.mot : m.mot[0];
    const hp = m.prixMot ? (m.prixMot[motName] || 'Sur devis') : m.prix, hs = m.prixMot && !m.prixMot[motName] ? 'Sur commande' : m.stock;
    const eqs = s.eq.map((j) => EQ[j]).join(', ') + (s.gd.length ? (s.eq.length ? ', ' : '') + 'godets choisis : ' + s.gd.map((g) => GOD.find((x) => x[0] === g)[1].toLowerCase()).join(', ') : '');
    const waHero = WA((hs === 'En stock' ? 'Bonjour, je souhaite réserver : ' : 'Bonjour, je souhaite un devis pour : ') + m.name + (m.chariot ? '' : ', moteur ' + motName + (eqs ? ', ' + eqs : '')) + '.');
    const ring = mob ? { cx: s.w / 2, cy: 300, W: Math.min(260, s.w * 0.62), R: s.w * 0.3, lift: 90 } : { cx: 700, cy: 545, W: 520, R: 300, lift: 120 };
    const cols = MP.filter((p) => this.ok(p));
    const q = s.q && ALL[s.q];
    const picks = s.picks.map((id) => ALL[id]).filter(Boolean);
    const f = s.f, fv = (k) => f[k] || '';
    const set = (k) => (e) => this.setState({ f: { ...this.state.f, [k]: e.target.value } });
    const envoyer = (e) => { e.preventDefault(); const m = fv('m').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { this.setState({ dvErr: 'Indiquez une adresse e-mail valide pour recevoir votre devis.' }); const el = document.querySelector('.dv-f input[type=email]'); if (el) el.focus(); return; }
      const lignes = [['Usage', 'u'], ['Capacité', 'c'], ['Énergie', 'e'], ['Équipements', 'q'], ['Destination', 'd'], ['Budget et délai', 'b']].filter(([, k]) => fv(k)).map(([l, k]) => l + ' : ' + fv(k));
      const body = { type: 'general', name: fv('n') || undefined, email: m, phone: fv('t') || undefined, message: ['Demande de devis engin (page Engins)', ...lignes].join('\n'), sourcePage: location.pathname, website: fv('hp') || undefined,
        payload: { projectType: 'Devis engin', formulaire: 'Votre machine sur devis (page Engins)', usage: fv('u') || undefined, capacite: fv('c') || undefined, energie: fv('e') || undefined, equipements: fv('q') || undefined, destination: fv('d') || undefined, budgetDelai: fv('b') || undefined, selection: this.state.picks.length ? this.state.picks.join(', ') : undefined, consentementAlertes: this.state.f.al ? 'Oui (case cochée sur le site)' : 'Non', ...(this.state.f.al ? { dateConsentement: new Date().toISOString() } : {}) } };
      this.setState({ dvEnv: true, dvErr: null });
      const go = window.__pxSubmitLead ? window.__pxSubmitLead(body) : fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json().catch(() => ({})).then((j) => { if (!r.ok || j.success === false) throw new Error(j.message || 'x'); return j; }));
      Promise.resolve(go).then(() => this.setState({ dvEnv: false, dvOk: true })).catch(() => this.setState({ dvEnv: false, dvErr: 'Envoi impossible pour le moment. Réessayez, ou envoyez-la par WhatsApp.' })); };
    const devis = 'Bonjour, demande de devis PaxSolutio.\nUsage : ' + fv('u') + '\nCapacité : ' + fv('c') + '\nÉnergie : ' + fv('e') + '\nÉquipements : ' + fv('q') + '\nDestination : ' + fv('d') + '\nBudget et délai : ' + fv('b');
    const sitP = SITU[s.sit][1].map((id) => ALL[id]);
    const days = Math.max(0, Math.ceil((ARR - Date.now()) / 864e5)), resa = WA('Bonjour, je souhaite réserver le Pack Prêt-à-creuser : mini-pelle 1,5 t Kubota à 7 799 €.');
    const nRes = [...MP, ...HM, ...CH, ...CP].filter((p) => this.ok(p)).length;
    return html`<div class=${'page' + (s.ready ? ' ready' : '')}>

<header class="hero">
  <div class="topbar mono"><b>[ ENGINS ]</b>
    <nav class="nav"><a href="#offre">Offre</a><a href="#gamme">Gamme</a><a href="#mini-pelles">Mini-pelles</a><a href="#manutention">Manutention</a><a href="#chargeuses">Chargeuses</a><a href="#innovations">Innovations</a><a href="#faq">FAQ</a></nav>
    <a href="#devis"><b>[ DEVIS ]</b></a></div>
  <div class="giant" aria-hidden="true">${m.t}</div>
  <h1 class="h1 h1-l"><span>Engins de chantier</span><span>et manutention</span></h1>
  <div class="h1 h1-r" aria-hidden="true"><span>Livrés</span><span>chez vous</span></div>
  <div class="podium" aria-hidden="true"></div>
  <div class="stage" onPointerDown=${(e) => this.down(e, 0)} onPointerMove=${(e) => this.move(e)} onPointerUp=${() => this.up()} onPointerCancel=${() => this.up()}>
    <div class="spot"></div>${this.ring(HERO, s.pos, ring, 0)}
  </div>
  <div class="info mono">
    <div class="b">${m.best ? 'BEST-SELLER · PRIX NET' : hp.includes('€') ? 'EN STOCK · PRIX NET' : 'PRIX SUR DEVIS'}</div>
    <div class="price">${hp}</div>
    <div class="spec">${m.name}<br/>${m.l1} ${m.v1}<br/>${m.l2} ${m.v2}<br/>Moteur ${motName}<br/>${m.l3} ${m.poste}</div>
    <div class="cta">${FXC[m.id] && hp.includes('€') ? html`<a class="btn go" href=${FICHE + FXC[m.id]}>Commander</a>` : html`<a class="btn wa" href=${waHero}>${hs === 'En stock' ? 'Réserver' : 'Devis en 12 h'}</a>`}<a class="btn call" href=${TEL}>Appeler</a></div>
    <button class="cfg-t" aria-expanded=${String(s.cfg)} onClick=${() => this.setState({ cfg: !s.cfg })}><span>Personnaliser</span><em>${m.chariot ? 'Diesel · 2 000 kg' : motName + (s.eq.length + s.gd.length ? ' · +' + (s.eq.length + s.gd.length) : '')}</em><i>${s.cfg ? '−' : '+'}</i></button>
  </div>
  <aside class=${'cfg mono' + (s.cfg ? ' open' : '')} aria-hidden=${String(!s.cfg)}><div class="cfg-h"><b>Personnaliser votre machine</b><button class="cfg-x" aria-label="Fermer" onClick=${() => this.setState({ cfg: false })}>×</button></div>
    ${m.chariot ? html`<div class="lab">Chariot élévateur</div><p class="opt-note">Moteur diesel, capacité 2 000 kg, levée standard 3 m. Mât, fourches et pneus à définir ensemble.</p>` : html`
    <div class="lab">Moteur</div>${MOTS.map((x) => this.pill(x === motName, x, () => { this.setState({ mot: x }); if (!m.mot.includes(x)) { const b = HERO.findIndex((y) => y.mot.includes(x)); if (b >= 0) this.go(b, 0); } }))}
    <div class="lab">Inclus ou en option</div>${EQ.map((g, j) => this.pill(s.eq.includes(j), g, () => this.setState({ eq: s.eq.includes(j) ? s.eq.filter((x) => x !== j) : [...s.eq, j] }), true))}`}
  <a class="btn wa cfg-go" href=${waHero}>Demander ce devis</a></aside>
  <div class="cards mono"><div class="lab">Choisissez ou faites glisser les machines</div>
    <div class="cards-g">${HERO.map((x, i) => html`<button class=${'hcard' + (i === s.sel ? ' on' : '')} onClick=${() => this.go(i, 0)}><span class="hc-i" style=${'background-image:url(' + (x.img || '/site/engins/img/c_mp15.webp') + ')'}></span><span class="hc-tx"><span class="hc-t">${x.c}</span><span class="pc">${x.prix}</span></span></button>`)}</div></div>
  <div class="gd mono"><div class="lab">${m.id === 'mp15' ? '1 godet inclus · 3 avec le Pack' : 'Godets et accessoires'}</div>
    <div class="gd-win"><div class="gd-track">${[...GOD, ...GOD].map((g, i) => { const on = s.gd.includes(g[0]), dup = i >= GOD.length; return html`<button class=${'gd-i' + (on ? ' on' : '') + (dup ? ' dup' : '')} aria-hidden=${dup ? 'true' : undefined} tabIndex=${dup ? -1 : 0} aria-pressed=${String(on)} onClick=${() => this.setState({ gd: on ? s.gd.filter((x) => x !== g[0]) : [...s.gd, g[0]] })}><span class="gd-im"><img src=${'/site/engins/img/' + g[0] + '.webp'} alt="" decoding="async"/></span><span class="gd-t"><b>${g[1]}</b><em>${g[2]}</em></span><i>${on ? '✓' : '+'}</i></button>`; })}</div></div></div>
</header>

<section id="offre" class="offer">
  <div class="of-top mono"><span class="live"><i></i>2 en stock · 6 en janvier</span><span>Prix net · TVA non applicable, art. 293 B du CGI</span></div>
  <div class="of-g">
    <div class="of-l">
      <h2 class="h2 of-t">Pack<br/>Prêt-à-creuser</h2>
      <p class="of-sub">La mini-pelle 1,5 t Kubota livrée, essayée devant vous et au travail en 7 jours.</p>
      <button class="of-img fl" onClick=${() => this.open('mp15')} aria-label="Aperçu : Mini-pelle 1,5 t">${this.art(ALL.mp15, 'im', 1.55)}<span class="sh"></span></button>
    </div>
    <div class="of-r">
      <div class="mono of-h">Ce qui est inclus</div>
      <ul class="stack">${STACK.map(([t, v]) => html`<li><span>${t}</span><b>${v}</b></li>`)}</ul>
      <div class="tot"><span class="mono">Valeur constatée*</span><s>11 400 €</s></div>
      <div class="yp"><span class="mono">Votre prix</span><b>7 799 €</b></div>
      <div class="mono of-n">Soit 3 601 € de moins, ou 47 jours de location*</div>
      <div class="cta"><a class="btn go big" href=${FICHE + 'mini-pelle-1t5&v=1'} target="_blank" rel="noopener">Commander le Pack</a><a class="btn call big" href=${TEL}>Appeler</a></div>
    </div>
  </div>
  <div class="gar">${GAR.map(([t, d]) => html`<div class="gi"><div class="gt">${t}</div><p>${d}</p></div>`)}</div>
  <p class="src">* Valeurs indicatives, d'après des prix publics hors taxes relevés en décembre 2026 : mini-pelles 1,5 t à moteur Kubota neuves vendues en ligne de 8 990 € à 13 890 € HT (valeur médiane retenue), godets de mini-pelle, transport sur 150 km. Attache rapide mécanique : de 500 à 2 500 € selon les guides de prix professionnels. Location : tarif public d'un loueur national, 167 € par jour pour 5 à 19 jours (mini-pelle 1,5 t) et 155 € par jour (chariot de chantier 2 t).</p>
</section>

<section id="gamme" class="sec">
  <div class="sec-h"><h2 class="h2 xl">La gamme</h2><p class="mono r">Moteur, poste de conduite, hydraulique et accessoires : chaque machine se configure.</p></div>
  <div class="g4">${[['/site/engins/img/c_mp2.webp', 'Mini-pelles', 'De 1 à 4 tonnes', '#mini-pelles'], ['/site/engins/img/c_chargeuse.webp', 'Chargeuses', 'Compactes et articulées', '#chargeuses'], ['/site/engins/img/c_mdumper.webp', 'Dumpers', 'Chenillés', '#chargeuses'], ['/site/engins/img/c_ch_tt.webp', 'Chariots élévateurs', 'De 1 à 10 tonnes', '#manutention'], ['/site/engins/img/c_gerbeur.webp', 'Manutention légère', 'Transpalettes, gerbeurs', '#manutention', -7], ['/site/engins/img/c_tandem.webp', 'Compactage', 'Rouleaux', '#compactage'], ['/site/engins/img/c_nacelle.webp', 'Nacelles', 'Ciseaux électriques', '#compactage']].map(([im, t, st, hr, dx]) => html`
    <a class="fl cat" href=${hr}><div class="fl-img"><div class="im" style=${'background:url(' + im + ') center bottom / contain no-repeat;width:100%;height:100%' + (dx ? ';position:relative;left:' + dx + '%' : '')}></div><span class="sh"></span></div><div class="fl-t">${t}</div><div class="mono fl-s">${st}</div></a>`)}</div>
</section>

<section class="sec packs">
  <div class="pre">
    <div class="pre-l"><div class="mono">Arrivage de janvier</div><div class="pre-n">6 mini-pelles 1,5 t<span>J-${days}</span></div></div>
    <p class="pre-t">Réservez la vôtre avec un acompte. <b>Les 6 premières réservations reçoivent l'attache rapide mécanique offerte</b>, une pièce vendue à partir de 500 € seule*.</p>
    <a class="btn wa" href=${WA("Bonjour, je souhaite précommander une mini-pelle 1,5 t de l'arrivage de janvier.")}>Précommander</a>
  </div>
  <div class="sec-h"><h2 class="h2">Les autres packs</h2><div class="mono">[ Prêts à travailler dès la livraison ]</div></div>
  <div class="g2 pk">${PACKS.map((p) => html`<div class="pkc fl">
    <button class="fl-img" onClick=${() => this.open(p.id)} aria-label=${'Aperçu : ' + p.m}><div class="im" style=${'background:url(' + p.img + ') center bottom / contain no-repeat;width:min(100%,' + Math.round(380 * p.k) + 'px);height:' + Math.round(240 * p.k) + 'px'}></div><span class="sh"></span></button>
    <div class="fl-t">${p.n}</div><div class="mono fl-s">${p.m}</div>
    <ul class="inc">${p.inc.map((x) => html`<li>${x}</li>`)}</ul>
    <div class="fl-p">${p.prix}</div><div class="mono pk-c">${p.cmp}</div>
    <div class="fl-b"><a class="btn go" href=${FICHE + FX[p.id]}>Commander</a><button class="btn-o" onClick=${() => this.open(p.id)}>Aperçu</button></div>
  </div>`)}</div>
</section>

<section class="sec">
  <div class="sec-h"><h2 class="h2">Quelle machine<br/>pour quel chantier ?</h2><div class="mono">[ Choisissez votre chantier ]</div></div>
  <div class="sit">${SITU.map(([t], i) => this.pill(i === s.sit, t, () => this.setState({ sit: i })))}</div>
  <div class="g2">${sitP.map((p) => this.card(p, 1.3))}</div>
</section>

<div class="catalog"><div class="filters" role="region" aria-label="Filtres du catalogue">
  <div class="mono lab2">Filtrer</div>
  <div class="frow">${this.pill(!s.fu, 'Tous usages', () => this.setState({ fu: null, pos2: 0, sel2: 0 }))}${USAGES.map(([k, t]) => this.pill(s.fu === k, t, () => this.setState({ fu: s.fu === k ? null : k, pos2: 0, sel2: 0 })))}</div>
  <div class="frow">${this.pill(!s.fe, 'Toutes énergies', () => this.setState({ fe: null, pos2: 0, sel2: 0 }))}${ENERG.map(([k, t]) => this.pill(s.fe === k, t, () => this.setState({ fe: s.fe === k ? null : k, pos2: 0, sel2: 0 })))}${this.pill(s.fp, 'Prix affiché', () => this.setState({ fp: !s.fp, pos2: 0, sel2: 0 }), true)}</div>
  <div class="mono cnt">${nRes} machine${nRes > 1 ? 's' : ''}</div>
</div>

${cols.length ? html`<section id="mini-pelles" class="sec">
  <div class="sec-h"><h2 class="h2">Mini-pelles<br/>de 1 à 4 tonnes</h2><div class="mono">[ Du modèle qui passe par un portail à la pelle compacte ]</div></div>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th>${cols.map((c) => html`<th class=${HERO.indexOf(c) === s.sel ? 'on' : ''}><button onClick=${() => this.go(HERO.indexOf(c), 0)}>${c.name}</button></th>`)}</tr></thead>
    <tbody>
      <tr><td class="k">Idéale pour</td>${cols.map((c) => html`<td class="use">${c.use}</td>`)}</tr>
      <tr><td class="k">Poids</td>${cols.map((c) => html`<td>${c.v1}</td>`)}</tr>
      <tr><td class="k">Profondeur de fouille</td>${cols.map((c) => html`<td>${c.v2}</td>`)}</tr>
      <tr><td class="k">Moteur</td>${cols.map((c) => html`<td>${c.mot.join(', ')}</td>`)}</tr>
      <tr><td class="k">Poste</td>${cols.map((c) => html`<td>${c.poste}</td>`)}</tr>
      <tr><td class="k">Disponibilité</td>${cols.map((c) => html`<td><span class=${'badge s' + (c.stock === 'En stock' ? ' in' : '')}>${c.stock}</span></td>`)}</tr>
      <tr><td class="k">Prix</td>${cols.map((c) => html`<td class="pr">${c.prix}</td>`)}</tr>
      <tr><td></td>${cols.map((c) => html`<td><button class="btn-o sm" onClick=${() => this.setState({ q: c.id })}>Aperçu</button> <button class=${'btn-o sm' + (s.picks.includes(c.id) ? ' on' : '')} onClick=${() => this.toggle(c.id)}>${s.picks.includes(c.id) ? '✓' : '+ Sélection'}</button></td>`)}</tr>
    </tbody></table></div>
  <div class="mono opt-l">Inclus ou en option : lame de remblai · godets · chenilles caoutchouc · déport de flèche · circuit marteau · attache rapide</div>
</section>` : null}

${hm.length ? html`<section id="manutention" class="sec dark">
  <div class="sec-h"><h2 class="h2">Lever, déplacer,<br/>stocker</h2><div class="arrows"><button class="rnd" aria-label="Machine précédente" onClick=${() => this.go(s.sel2 - 1, 1)}>‹</button><button class="rnd" aria-label="Machine suivante" onClick=${() => this.go(s.sel2 + 1, 1)}>›</button></div></div>
  <div class="htabs">${hm.map((x, i) => html`<button class=${'pill dk' + (i === s.sel2 ? ' on' : '')} onClick=${() => this.go(i, 1)}>${x.name}</button>`)}</div>
  <div class="depth-wrap">
    <div class="depth" onPointerDown=${(e) => this.down(e, 1)} onPointerMove=${(e) => this.move(e)} onPointerUp=${() => this.up()} onPointerCancel=${() => this.up()}>
      <div class="horizon"></div>${this.ring(hm, s.pos2, mob ? { cx: s.w * 0.4, cy: 300, W: s.w * 0.55, gap: s.w * 0.35, rise: 50 } : { cx: 360, cy: 430, W: 400, gap: 420, rise: 70 }, 1)}
    </div>
    ${h2 ? html`<div class="dinfo"><div class="dt">${h2.name}</div><p>${h2.txt}</p>${h2.b.map((x) => html`<div class="dl">${x}</div>`)}<div class="dp">${h2.prix}</div>
      <div class="cta"><button class="btn light" onClick=${() => this.setState({ q: h2.id })}>Aperçu</button><button class=${'btn light' + (s.picks.includes(h2.id) ? ' on' : '')} onClick=${() => this.toggle(h2.id)}>${s.picks.includes(h2.id) ? '✓ Sélectionné' : '+ Sélection'}</button></div></div>` : null}
  </div>
  ${HM.slice(0, 3).some((p) => this.ok(p)) ? html`<div class="tbl-wrap"><table class="tbl dk">
    <thead><tr><th></th><th>Chariot électrique</th><th>Chariot diesel</th><th>Chariot tout-terrain</th></tr></thead>
    <tbody>
      <tr><td class="k">Pour quoi faire</td><td class="use">Entrepôt, magasin, agroalimentaire</td><td class="use">Cours, quais, zones extérieures</td><td class="use">Chantiers, scieries, exploitations</td></tr>
      <tr><td class="k">Capacité</td><td>1 à 4,5 t</td><td>2 à 6 t</td><td>1,5 à 10 t</td></tr>
      <tr><td class="k">Levée</td><td>Selon mât</td><td>3 m, options jusqu'à 6 m</td><td>Selon modèle</td></tr>
      <tr><td class="k">Énergie</td><td>Batterie plomb ou lithium</td><td>Diesel</td><td>Selon modèle</td></tr>
      <tr><td class="k">Versions</td><td>—</td><td>—</td><td>Articulées ou rigides</td></tr>
      <tr><td class="k">Prix</td><td class="pr">Sur devis</td><td class="pr">2 t : 5 999 €</td><td class="pr">Sur devis</td></tr>
    </tbody></table></div>` : null}
  <div class="mono opt-l">À définir ensemble : hauteur de levée et mât · longueur de fourches · pneus pleins ou gonflables · tablier à déplacement latéral · positionneur de fourches</div>
</section>` : null}

${this.sec('chargeuses', 'Chargeuses<br/>et dumpers', 'Prix sur devis', CH, '#B7C7D4')}
${this.sec('compactage', 'Compactage<br/>et nacelles', 'Prix sur devis', CP, '#9DB2C4', 1.1)}
<section id="innovations" class="sec inno-b"><div class="sec-h"><h2 class="h2">Machines<br/>innovantes</h2><div class="mono">[ Univers Innovations ]</div></div><p>Plateau télécommandé, monte-escalier à chenilles, débroussailleuse radiocommandée, robots de peinture et d'enduit : ces machines ont leur propre univers.</p><a class="btn" href="/innovations">Voir les innovations</a></section>
${nRes ? null : html`<section class="sec"><p class="mono">Aucune machine ne correspond à ces filtres.</p><button class="btn-o" onClick=${() => this.setState({ fu: null, fe: null, fp: false })}>Retirer les filtres</button></section>`}
</div>

<section class="proof">
  <div class="sec-h"><h2 class="h2">Ils nous ont<br/>fait confiance</h2><div class="mono">[ Avis Google · 5 étoiles ]</div></div>
  <div class="ph-g">${['/site/engins/img/ph_p1.jpg', '/site/engins/img/ph_p2.jpg', '/site/engins/img/ph_p3.jpg', '/site/engins/img/ph_p4.jpg'].map((src) => html`<img class="ph" src=${src} alt="Machine livrée par PaxSolutio" loading="lazy"/>`)}</div>
  <div class="rv-g">${[['Merci pour votre professionnalisme et vos efficacité à rebondir à toutes éventualités et contraintes dues aux aléas du transport. Je recommande vivement et ce les yeux fermés.', 'Aziza A.', 'novembre 2026'], ['À l\'écoute et répond totalement à nos besoins.', 'Gwenaelle S.', 'août 2026'], ['Du très sérieux !!', 'Anthony S.', 'août 2026']].map(([t, n, d]) => html`<figure class="rv"><div class="st" aria-label="5 étoiles sur 5">★★★★★</div><blockquote>« ${t} »</blockquote><figcaption class="mono">${n} · ${d}</figcaption></figure>`)}</div>
</section>

<section id="faq" class="sec">
  <div class="sec-h"><h2 class="h2">Questions<br/>fréquentes</h2></div>
  <div class="faq">${FAQ.map(([qq, a], i) => html`<div class="fq"><button class=${'fq-q' + (s.faq === i ? ' open' : '')} aria-expanded=${String(s.faq === i)} onClick=${() => this.setState({ faq: s.faq === i ? -1 : i })}><span>${qq}</span><span class="pl" aria-hidden="true">${s.faq === i ? '−' : '+'}</span></button>${s.faq === i ? html`<p class="fq-a">${a}</p>` : null}</div>`)}</div>
</section>

<section id="devis" class="sec" style="background:#B7C7D4">
  <div class="sec-h"><h2 class="h2">Votre machine<br/>sur devis</h2><div class="mono">[ Réponse sous 12 h ]</div></div>
  <div class="g3 form">${[['u', 'Usage', 'Terrassement, manutention, stockage'], ['c', 'Capacité', 'Tonnage, charge utile, hauteur'], ['e', 'Énergie', 'Électrique, gaz, diesel, essence'], ['q', 'Équipements', 'Cabine, mât, fourches, godets'], ['d', 'Destination', 'Code postal, accès, déchargement'], ['b', 'Budget et délai', 'Budget cible, date de mise en service']].map(([k, l, ph]) => html`<label class="mono">${l}<input class="fld" value=${fv(k)} onInput=${set(k)} placeholder=${ph}/></label>`)}</div>
  <form class="dv-f" novalidate onSubmit=${envoyer}><div class="g3 form">${[['n', 'Nom ou société', 'Votre nom ou votre entreprise', 'text', 'organization'], ['t', 'Téléphone', '06 12 34 56 78', 'tel', 'tel'], ['m', 'E-mail *', 'vous@exemple.fr', 'email', 'email']].map(([k, l, ph, ty, ac]) => html`<label class="mono">${l}<input class="fld" type=${ty} autocomplete=${ac} required=${k === 'm'} value=${fv(k)} onInput=${set(k)} placeholder=${ph}/></label>`)}</div>
  <label class="dv-al"><input type="checkbox" checked=${!!s.f.al} onChange=${(e) => this.setState({ f: { ...this.state.f, al: e.target.checked } })}/> <span>Je veux aussi recevoir les arrivages et les offres par e-mail (désinscription en un clic).</span></label>
  <input class="dv-hp" tabindex="-1" autocomplete="off" aria-hidden="true" value=${fv('hp')} onInput=${set('hp')}/>
  ${s.dvErr ? html`<p class="dv-err" role="alert">${s.dvErr}</p>` : null}
  ${s.dvOk ? html`<p class="dv-ok" role="status">Merci ! Votre demande est bien partie. Nous vous répondons sous 12 h.</p>` : html`<div class="cta"><button class="btn go" type="submit" disabled=${!!s.dvEnv}>${s.dvEnv ? 'Envoi…' : 'Recevoir mon devis en 12 h'}</button><a class="btn wa" href=${WA(devis)} target="_blank" rel="noopener">Par WhatsApp</a><a class="btn call" href=${TEL}>Appeler le 07 43 57 42 34</a></div>`}
  <p class="dv-note">Vos coordonnées servent uniquement à vous répondre. <a href="/confidentialite">Confidentialité</a></p></form>
  <div class="ref"><div class="mono">Parrainage</div><p>Un collègue artisan achète sur votre recommandation : <b>un godet vous est offert</b>.</p><a class="btn-o" href=${WA("Bonjour, je souhaite vous recommander un collègue artisan.")}>Recommander un collègue</a></div>
</section>

${picks.length ? html`<div class="pickbar mono"><span><b>Ma sélection (${picks.length})</b> · ${picks.map((p) => p.name).join(', ')}</span>
  <span class="pb-b"><button class="btn-o sm" onClick=${() => this.setState({ picks: [] })}>Vider</button><a class="btn wa" href=${WA('Bonjour, je souhaite un devis pour : ' + picks.map((p) => p.name).join(', ') + '.')}>Devis en 12 h</a></span></div>` : null}

${s.bar && !picks.length ? html`<div class="obar"><span class="mono"><i class="dot"></i><b>Pack Prêt-à-creuser 1,5 t</b> · 2 en stock</span><b class="op">7 799 €</b><a class="btn go" href=${FICHE + 'mini-pelle-1t5&v=1'} target="_blank" rel="noopener">Commander</a></div>` : null}

${q ? html`<div class="modal" role="dialog" aria-modal="true" aria-label=${q.name} onClick=${(e) => { if (e.target === e.currentTarget) this.setState({ q: null }); }}>
  <div class="mbox">
    <button class="mx" aria-label="Fermer" onClick=${() => this.setState({ q: null })}>×</button>
    <div class="mimg">${q.film ? html`<video src=${q.film} poster=${'/site/engins/img/m_' + q.id + '.webp'} autoplay muted loop playsinline></video>` : html`<img class="mim" src=${'/site/engins/img/m_' + q.id + '.webp'} alt=${q.name} />`}${q.id === 'mp15' ? html`<p style="position:absolute;left:16px;bottom:12px;margin:0;font-size:12.5px;color:#4A5D70">Montrée en version cabine, vendue en canopy. Photo non contractuelle.</p>` : ''}</div>
    <div class="mtxt">
      <span class=${'badge s' + (q.stock === 'En stock' ? ' in' : '')}>${q.stockTxt || q.stock}</span>
      <div class="mt">${q.name}</div><div class="mono">${q.sub}</div><p>${q.txt}</p>
      ${q.b.map((x) => html`<div class="dl">${x}</div>`)}
      <div class="mp">${q.prix}</div>
      <div class="cta">${FXC[q.id] ? html`<a class="btn go" href=${FICHE + FXC[q.id]}>Commander</a>` : html`<a class="btn wa" href=${WA((q.stock === 'En stock' ? 'Bonjour, je souhaite réserver : ' : 'Bonjour, je souhaite un devis pour : ') + q.name + '.')}>${q.stock === 'En stock' ? 'Réserver' : 'Devis en 12 h'}</a>`}<a class="btn call" href=${TEL}>Appeler</a><button class=${'btn-o' + (s.picks.includes(q.id) ? ' on' : '')} onClick=${() => this.toggle(q.id)}>${s.picks.includes(q.id) ? '✓ Sélectionnée' : '+ Sélection'}</button></div>
    </div>
  </div></div>` : null}
</div>`;
  }
}

const fit = () => { const z = window.innerWidth >= 900 ? Math.min(1, window.innerWidth / 1440) : 1; document.getElementById('app').style.zoom = z; };
window.addEventListener('resize', fit); fit();
document.getElementById('app').textContent = '';
document.getElementById('app').removeAttribute('data-pre');
render(h(App, {}), document.getElementById('app'));
