/* Page Solutions : générée depuis la maquette validée (port_solutions.py). Ne pas modifier à la main. */

/* Envoi d'une demande vers l'admin (mêmes demandes que l'ancien site). */
window.__pxLead = window.__pxLead || function (body) {
  if (window.__pxSubmitLead) return Promise.resolve(window.__pxSubmitLead(body));
  return fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then((r) => r.json().catch(() => ({})).then((x) => { if (!r.ok || x.success === false) throw new Error('envoi'); return x; }));
};
window.__pxMailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());

window.__pxEnvoi = function (f, type, formulaire, extra, merci) {
  const g = (n) => (f.elements[n] ? String(f.elements[n].value || '').trim() : '');
  const err = f.querySelector('.pxerr'), bt = f.querySelector('button[type=submit],button:not([type])');
  if (g('hp')) return;
  if (!window.__pxMailOk(g('e'))) { if (err) err.textContent = 'Indiquez votre e-mail : nous vous répondons par écrit sous 12 heures.'; if (f.elements.e) f.elements.e.focus(); return; }
  const al = f.elements.al && f.elements.al.checked, x = extra || {};
  const body = { type, name: g('n') || undefined, company: x.company, email: g('e'), phone: g('t') || undefined, message: x.message || formulaire,
    sourcePage: location.pathname, website: undefined,
    payload: Object.assign({ formulaire }, x.payload || {}, { consentementAlertes: al ? 'Oui (case cochée sur le site)' : 'Non' }, al ? { dateConsentement: new Date().toISOString() } : {}) };
  if (err) err.textContent = ''; if (bt) bt.disabled = true;
  window.__pxLead(body).then(() => { f.outerHTML = '<div class="pxok" role="status">' + (merci || 'Merci ! Votre demande est bien partie. Nous vous répondons sous 12 heures.') + '</div>'; })
    .catch(() => { if (err) err.textContent = 'L’envoi n’a pas abouti. Réessayez, ou appelez-nous au 07 43 57 42 34.'; })
    .finally(() => { if (bt) bt.disabled = false; });
};

const L = {};
/* textes repris de la page Solutions actuelle et des nouvelles pages de service ; repères = faits déjà validés */
const SV = [
  { id: 'sourcing', r: '/sourcing', t: 'Sourcing en Chine', w: 'Sourcing', hd: 'sourcing', d: 'Recherche, comparaison et négociation avec des fabricants adaptés à votre produit, vos volumes et votre marché.', tags: ['Recherche', 'Négociation', 'Échantillons'],
    f: [['Pour qui', 'Entreprises, artisans et e-commerçants qui veulent faire fabriquer un produit en Chine'], ['Vous recevez', 'Une étude avec des usines comparées sur vos critères'], ['Délai · prix', 'Étude dès 49,99 €, résultats sous 7 jours. Déduite de la commission si vous commandez, remboursée si aucune usine ne convient']] },
  { id: 'fournisseurs', r: '/fournisseurs', t: 'Recherche de fournisseurs', w: 'Fabricants', hd: 'fournisseurs', d: 'Identification, comparaison et présélection de fabricants selon votre produit, vos quantités et vos exigences.', tags: ['Fabricants', 'B2B', 'Multi-secteurs'],
    f: [['Pour qui', 'Vous savez quoi acheter, il vous manque le bon fabricant'], ['Vous recevez', 'Une shortlist de vrais fabricants, sans intermédiaires inutiles'], ['Délai · prix', 'Sous 7 jours, dès 49,99 €. Commande minimum 1 000 €']] },
  { id: 'controle', r: '/controle-qualite', t: 'Contrôle qualité', w: 'Qualité', hd: 'inspect', d: 'Vérification fournisseur, audit usine et contrôle des marchandises avant leur expédition.', tags: ['Audit usine', 'Inspection', 'Rapport'],
    f: [['Pour qui', 'Vous avez déjà un fournisseur et voulez sécuriser la commande'], ['Vous recevez', 'Un rapport avec les contrôles réalisés, des photos, les mesures et les écarts'], ['Délai · prix', 'Sur devis selon le contrôle, la ville et la quantité. Réponse sous 12 h']] },
  { id: 'developpement', r: '/developpement-produit', t: 'Développement produit', w: 'Produit', hd: 'dev', d: 'OEM, ODM, Private Label, personnalisation et échantillonnage pour développer votre propre produit avec un fabricant.', tags: ['OEM', 'ODM', 'Private label'],
    f: [['Pour qui', 'Vous voulez votre propre produit ou votre marque, même à partir d’une simple idée'], ['Vous recevez', 'Un cahier des charges structuré, des échantillons et les ajustements avant production'], ['Délai · prix', 'Sur devis, selon le produit']] },
  { id: 'accompagnement', r: '/accompagnement-chine', t: 'Accompagnement Chine', w: 'Chine', hd: 'equipe', d: 'Visites d’usines et Foire de Canton, en petit groupe : préparation, accompagnement sur place, traduction et négociation.', tags: ['Visites d’usines', 'Foire de Canton', 'Traduction'],
    f: [['Pour qui', 'Vous voulez voir les usines et les fabricants vous-même'], ['Vous recevez', 'Préparation, accompagnement sur place, traduction, et un compte rendu avec prix et contacts vérifiés'], ['Dates · prix', 'Départs en avril et en octobre 2027 · tarif [à compléter]']] },
  { id: 'vehicule', r: '/sourcing-automobile', t: 'Sourcing véhicule', w: 'Véhicule', hd: 'auto', d: 'Recherche de véhicules en Chine, comparaison des offres, vérification et coordination de l’export et du transport.', tags: ['Véhicules', 'Vérification', 'Export'],
    f: [['Pour qui', 'Vous cherchez une voiture ou un utilitaire précis depuis la Chine'], ['Vous recevez', 'Des offres comparées, un véhicule vérifié, l’export et le transport coordonnés'], ['Exemple', 'BYD Seal 5 DM-i, 16 999 €']] },
  { id: 'transport', r: '/logistique', t: 'Transport international', w: 'Transport', hd: 'fret', d: 'Organisation du transport maritime, aérien, ferroviaire ou routier selon les caractéristiques de votre opération.', tags: ['Maritime', 'Aérien', 'Rail', 'Routier'],
    f: [['Pour qui', 'Votre marchandise est prête, il faut la faire venir'], ['Vous recevez', 'Le transport organisé selon votre opération, jusqu’à votre adresse'], ['Où', 'Livraison en France et en Belgique · sur devis']] }
];
const Q = [
  { q: 'Je cherche un fabricant pour mon produit', img: 'sourcing', ids: ['sourcing', 'fournisseurs'] },
  { q: 'Je veux créer mon propre produit ou ma marque', img: 'dev', ids: ['developpement', 'sourcing'] },
  { q: 'J’ai déjà un fournisseur, je veux sécuriser ma commande', img: 'inspect', ids: ['controle', 'transport'] },
  { q: 'Ma marchandise est prête en Chine', img: 'fret', ids: ['transport', 'controle'] },
  { q: 'Je veux voir les usines sur place', img: 'equipe', ids: ['accompagnement', 'fournisseurs'] },
  { q: 'Je cherche un véhicule', img: 'auto', ids: ['vehicule', 'transport'] }
];
const STEPS = [['01', 'Besoin', 'Produit, quantités, budget, marché', ['developpement', 'sourcing']], ['02', 'Sourcing', 'Recherche et comparaison des usines', ['sourcing', 'fournisseurs', 'vehicule']], ['03', 'Fournisseur', 'Présélection, négociation, visite', ['fournisseurs', 'accompagnement']], ['04', 'Contrôle', 'Usine et marchandise vérifiées', ['controle']], ['05', 'Transport', 'Maritime, aérien, rail ou route', ['transport']], ['06', 'Destination', 'Livraison France et Belgique', ['transport']]];
const FAQ = [
  ['Combien coûte une recherche de fournisseurs ?', 'L’étude démarre dès 49,99 €, selon la taille du projet. Si vous commandez, elle est déduite de la commission de sourcing ; si aucune usine ne convient, elle est remboursée.'],
  ['En combien de temps recevez-vous des fournisseurs ?', 'Les résultats de l’étude arrivent sous 7 jours, avec une shortlist de fabricants comparés sur vos critères.'],
  ['Travaillez-vous avec des fabricants ou des revendeurs ?', 'On cherche les fabricants qui produisent réellement votre produit, dans le bassin industriel concerné, et on écarte les intermédiaires quand ils n’apportent rien.'],
  ['Y a-t-il un budget minimum ?', 'Oui : 1 000 € de commande. En dessous, les frais de transport et de dédouanement pèsent trop lourd sur le prix unitaire.'],
  ['Combien coûte un contrôle qualité ?', 'Sur devis, selon le type de contrôle, la ville du fournisseur et la quantité à vérifier. Réponse sous 12 h.'],
  ['Je n’ai qu’une idée, est-ce suffisant ?', 'Oui. Envoyez-nous votre idée, des photos ou des références : on structure le cahier des charges avec vous.'],
  ['Pouvez-vous aussi gérer la suite ?', 'Oui : négociation, échantillons, contrôle qualité et organisation du transport jusqu’en France ou en Belgique.']
];
const TINT = [['#EEF1F3', '#D3DCE4'], ['#F1EEE8', '#DDD4C4'], ['#E8EEF3', '#CBD7E3'], ['#F2F0EC', '#DCD5C8'], ['#EAF0F0', '#CCDBDB'], ['#EEF0F4', '#D2D8E4'], ['#E9EEF3', '#C9D5E2']];
const WA = '33743574234';

const S = (id) => SV.find((s) => s.id === id), IX = (id) => SV.findIndex((s) => s.id === id);
const href = (r) => r;
const A = (r, cls, inner, extra = '') => `<a class="${cls}" href="${href(r)}"${extra}>${inner}</a>`;
const AR = '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const num = (i) => String(i + 1).padStart(2, '0');

document.getElementById('app').innerHTML = `
<section class="hero" aria-labelledby="h1"><span class="big" aria-hidden="true">Solutions</span><div class="w">
 <div><p class="eye">Solutions PaxSolutio</p>
  <h1 id="h1">Les solutions pour construire <span>votre opération d’import.</span></h1>
  <p class="lead">Recherche de fournisseurs, développement produit, contrôle qualité, sourcing véhicule, transport international ou accompagnement sur place en Chine : choisissez les étapes dont votre projet a réellement besoin, ou combinez plusieurs services.</p>
  <div class="chk"><span>Service indépendant</span><span>Accompagnement multi-étapes</span><span>Chine & international</span><span>Projets B2B et e-commerce</span></div>
  <div class="cta"><a class="btn b-bl" href="#s-1">Voir les 7 solutions ${AR}</a><a class="btn b-li" href="#devis">Présenter mon projet</a></div></div>
 <div class="qcard"><h2>Où en est <span>votre projet ?</span></h2><p>Choisissez votre situation : on vous montre les solutions adaptées.</p>
  <div class="qo" role="group" aria-label="Votre situation">${Q.map((o, i) => `<button type="button" data-q="${i}" aria-pressed="false"><img src="/site/solutions/img/${o.img}_t.webp" alt=""><b>${o.q}</b></button>`).join('')}</div>
  <div class="qr" aria-live="polite"><div></div></div></div>
</div></section>

<section class="story" aria-label="Nos sept solutions">
 <nav class="chips" aria-label="Aller à une solution">${SV.map((s, i) => `<a href="#s-${i + 1}" data-i="${i}">${s.w}</a>`).join('')}</nav>
 <div class="stage" aria-hidden="true">
  <div class="words">${SV.map((s) => `<span>${s.w}</span>`).join('')}</div>
  <div class="w sg">
   <nav class="rail" aria-label="Solutions"><i></i>${SV.map((s, i) => `<a href="#s-${i + 1}" data-i="${i}" tabindex="-1"><img src="/site/solutions/img/${s.hd}_t.webp" alt="">${s.t}</a>`).join('')}</nav>
   <div class="ph"><div class="fr">${SV.map((s, i) => `<img src="/site/solutions/img/${s.hd}_hd.webp" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`).join('')}</div>
    <div class="nb"><b>01</b><small>/ 07</small></div><span class="pv">Adapté à votre projet</span></div>
  </div>
 </div>
 <div class="w sc"><div>${SV.map((s, i) => `<article class="step" id="s-${i + 1}" data-i="${i}">
   <div class="mword" aria-hidden="true">${s.w}</div><div class="mph"><img src="/site/solutions/img/${s.hd}_hd.webp" alt="" loading="lazy"></div>
   <div class="card"><span class="pv">Adapté à votre projet</span><div class="k">${num(i)} / 07</div><h2>${s.t}</h2><p>${s.d}</p>
    <ul class="facts">${s.f.map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul>
    <ul class="tags">${s.tags.map((x) => `<li>${x}</li>`).join('')}</ul>
    <div class="ac">${A(s.r, 'btn b-bl', 'Voir la solution ' + AR)}<a class="btn b-li ask" href="#devis" data-s="${s.t}">Demander ce service</a></div></div>
  </article>`).join('')}</div></div>
</section>

<section class="frise" aria-labelledby="fr-t"><div class="w">
 <p class="eye">Accompagnement multi-étapes</p>
 <h2 id="fr-t">Chaque service peut être indépendant. <span>Votre projet peut aussi être coordonné de bout en bout.</span></h2>
 <p>Vous avez peut-être déjà un fournisseur et besoin uniquement d’un contrôle qualité ou d’un transport. À l’inverse, PaxSolutio peut intervenir dès la définition du besoin et coordonner plusieurs étapes jusqu’à l’acheminement. Touchez ou survolez une étape pour voir le service qui s’en charge.</p>
 <ol class="fr6">${STEPS.map(([n, t, d, ids], i) => `<li data-ids="${ids.join(' ')}"><button type="button" aria-describedby="fr-svc"><i>${n}</i><b>${t}</b><small>${d}</small></button></li>`).join('')}</ol>
 <div class="svc" id="fr-svc">${SV.map((s) => A(s.r, '', `<img src="/site/solutions/img/${s.hd}_t.webp" alt="">${s.t}`, ` data-id="${s.id}"`)).join('')}</div>
 <div class="obf"><p><strong>PaxSolutio × OneBillionForwarders.</strong> Lorsque le projet nécessite une solution de transport, la partie logistique peut être coordonnée avec OneBillionForwarders pour relier les opérations de sourcing à l’acheminement international.</p>${A('/logistique', 'btn b-li', 'Voir le transport ' + AR)}</div>
</div></section>

<section class="faq" aria-labelledby="fq-t"><div class="w">
 <div><p class="eye">Questions fréquentes</p><h2 id="fq-t">Ce qu’on nous demande le plus souvent.</h2><p>Une autre question ? Écrivez-nous, réponse sous 12 h.</p></div>
 <div>${FAQ.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="devis" id="devis" aria-labelledby="dv-t"><div class="w">
 <div><p class="eye">Votre projet</p><h2 id="dv-t">Vous ne savez pas encore quelle solution vous correspond ?</h2>
  <p class="l">Présentez-nous votre produit, votre objectif, votre marché ou les étapes déjà réalisées. Nous identifions les services utiles à votre opération, sans vous imposer un parcours complet.</p>
  <ul class="assur"><li><i>✓</i>Réponse sous 12 h</li><li><i>✓</i>Un seul interlocuteur, du fournisseur à la livraison</li><li><i>✓</i>Livraison en France et en Belgique</li></ul></div>
 <form class="dvf" novalidate data-px-devis>
  <label class="full">Solution envisagée<select name="s"><option value="">Je ne sais pas encore</option>${SV.map((s) => `<option>${s.t}</option>`).join('')}</select></label>
  <label class="full">Votre projet<textarea name="m" placeholder="Produit, quantités, délai, étapes déjà faites…"></textarea></label>
  <div class="full"><div class="pxc"><label><span>Nom et société</span><input name="n" autocomplete="name"></label><label><span>E-mail *</span><input name="e" type="email" autocomplete="email" required></label><label><span>Téléphone</span><input name="t" type="tel" autocomplete="tel"></label></div><label class="pxal"><input type="checkbox" name="al"> Recevoir nos nouveautés et opportunités par e-mail (désinscription en un clic)</label><input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" class="pxhp"><p class="pxrg">Vos coordonnées servent à vous répondre. Elles ne sont ni revendues ni prêtées. <a href="/confidentialite">Confidentialité</a></p><p class="pxerr" role="alert" aria-live="polite"></p></div>
  <div class="acts"><button class="btn pxgo" type="submit">Présenter mon projet</button><small>Réponse sous 12 h. Vous préférez WhatsApp ? <a href="https://wa.me/33743574234" target="_blank" rel="noopener">Écrivez-nous</a>.</small></div>
 </form>
</div></section>`;

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const story = document.querySelector('.story'), steps = [...document.querySelectorAll('.step')], imgs = [...document.querySelectorAll('.ph .fr img')], words = [...document.querySelectorAll('.words span')];
const rail = [...document.querySelectorAll('.rail a')], chips = [...document.querySelectorAll('.chips a')], ph = document.querySelector('.ph'), nb = document.querySelector('.nb b'), bar = document.querySelector('.rail i');
const form = document.querySelector('form.dvf');
let act = -1, recIds = [];

function setActive(i) {
  if (i === act) return; act = i;
  steps.forEach((s, k) => s.classList.toggle('on', k === i)); imgs.forEach((m, k) => m.classList.toggle('on', k === i)); words.forEach((w, k) => w.classList.toggle('on', k === i));
  rail.forEach((a, k) => a.setAttribute('aria-current', String(k === i))); chips.forEach((a, k) => a.setAttribute('aria-current', String(k === i)));
  nb.textContent = num(i); ph.classList.toggle('rec', recIds.includes(SV[i].id));
  story.style.setProperty('--tint', TINT[i][0]); story.style.setProperty('--deep', TINT[i][1]);
  const c = chips[i], box = c.parentElement; if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: c.offsetLeft - 18, behavior: RM ? 'auto' : 'smooth' });
}
function onScroll() {
  const mid = innerHeight * 0.5; let best = 0;
  steps.forEach((s, k) => { if (s.getBoundingClientRect().top < mid) best = k; });
  setActive(best);
  const sr = story.getBoundingClientRect(), tot = story.offsetHeight - innerHeight, p = Math.min(1, Math.max(0, -sr.top / Math.max(1, tot)));
  bar.style.height = 'calc((100% - 16px) * ' + p.toFixed(3) + ')';
  if (!RM) { const r = steps[best].getBoundingClientRect(), q = Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height))); words[best].style.setProperty('--wx', ((0.5 - q) * 10).toFixed(2) + '%'); }
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
rail.forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); document.getElementById('s-' + (+a.dataset.i + 1)).scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); }));

/* questionnaire */
const qb = [...document.querySelectorAll('.qo button')], qr = document.querySelector('.qr'), qbox = qr.firstElementChild;
qb.forEach((b) => b.addEventListener('click', () => {
  const o = Q[+b.dataset.q]; recIds = o.ids; qb.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  qbox.innerHTML = `<div class="qrin"><p class="eye">Les solutions adaptées</p><div class="rows">${o.ids.map((id) => { const s = S(id), n = IX(id); return `<div class="row"><img src="/site/solutions/img/${s.hd}_t.webp" alt=""><b>${s.t}</b><a class="dn" href="#s-${n + 1}">Voir ↓</a>${A(s.r, 'pg', 'Page →')}</div>`; }).join('')}</div>
   <div class="ft"><span>Pas tout à fait ça ? On vous oriente.</span><a class="btn b-wa" href="#devis">Présenter mon projet</a></div></div>`;
  qr.classList.add('on');
  steps.forEach((s, k) => s.classList.toggle('rec', o.ids.includes(SV[k].id))); rail.forEach((a, k) => a.classList.toggle('rec', o.ids.includes(SV[k].id))); chips.forEach((a, k) => a.classList.toggle('rec', o.ids.includes(SV[k].id)));
  ph.classList.toggle('rec', act >= 0 && o.ids.includes(SV[act].id));
  form.s.value = S(o.ids[0]).t; if (!form.m.value.trim() || form.m.dataset.auto) { form.m.value = 'Ma situation : ' + o.q.charAt(0).toLowerCase() + o.q.slice(1) + '.\n'; form.m.dataset.auto = '1'; }
}));
document.addEventListener('click', (e) => { const a = e.target.closest('.qrin a.dn'); if (!a) return; e.preventDefault(); document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: innerWidth > 960 ? 'center' : 'start' }); });
form.m.addEventListener('input', () => delete form.m.dataset.auto);

/* « Demander ce service » préremplit le formulaire */
document.querySelectorAll('.ask').forEach((a) => a.addEventListener('click', () => { form.s.value = a.dataset.s; }));

/* frise : l'étape allume le service qui s'en charge */
const svc = [...document.querySelectorAll('.svc a')];
document.querySelectorAll('.fr6 li').forEach((li) => {
  const on = () => { const ids = li.dataset.ids.split(' '); document.querySelectorAll('.fr6 li').forEach((x) => x.classList.toggle('on', x === li)); svc.forEach((a) => a.classList.toggle('on', ids.includes(a.dataset.id))); };
  li.addEventListener('mouseenter', on); li.querySelector('button').addEventListener('focus', on); li.querySelector('button').addEventListener('click', on);
});
document.querySelector('.fr6 li').dispatchEvent(new Event('mouseenter'));

/* formulaire : demande envoyée dans l'admin, e-mail obligatoire */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  window.__pxEnvoi(form, 'general', 'Présenter mon projet (page Solutions)', {
    message: [form.s.value ? 'Solution envisagée : ' + form.s.value : 'Solution : je ne sais pas encore', form.m.value.trim()].filter(Boolean).join('\n'),
    payload: { requestType: form.s.value || 'Je ne sais pas encore', projet: form.m.value.trim() } },
    'Merci ! Votre projet est bien parti. Nous vous répondons sous 12 heures avec la solution adaptée.');
});
