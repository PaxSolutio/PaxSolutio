/* Fiche produit PaxSolutio : généré depuis la maquette validée (port_fiche.py). Ne pas modifier à la main. */
/* Les fiches à payer. Une entrée = une fiche. Les prix et les acomptes viennent de l'admin (catalogue unique).
   ac : nombre = acompte en % · 0 = paiement intégral seulement · null = acompte à fixer dans l'admin */
const UNIV = {
  engins: ['Engins et manutention', '/engins'], innovations: ['Innovations', '/innovations'], 'deux-roues': ['Deux-roues', '/deux-roues'],
  maisons: ['Maisons', '/maisons'], amenagement: ['Meubles et aménagement', '/amenagement'], 'equipements-sportifs': ['Équipements sportifs', '/equipements-sportifs'],
  'sourcing-automobile': ['Sourcing véhicule', '/sourcing-automobile'], sourcing: ['Sourcing en Chine', '/sourcing']
};
const LIV150 = ['Offerte jusqu’à 150 km', 'Depuis notre entrepôt d’Escaudain (Nord). Au-delà, le transport est chiffré sur le devis, poste par poste.'];
const LOIN = ['France, Belgique et au-delà', 'Notre société de transport livre en Europe, au Maghreb et au Moyen-Orient, sur devis.'];
const SOMMANDE = ['Sur commande : 60 jours au plus', 'Fabrication suivie, puis transport jusqu’à chez vous. Vous êtes prévenu à chaque étape.'];
const ESSAI = ['Essai à la livraison', 'La machine est démarrée devant vous. Si elle ne correspond pas à la fiche, vous refusez la livraison sans frais.'];
const LEGALE = ['Garantie légale de conformité', 'Deux ans sur tout achat chez un professionnel, en plus de la garantie du constructeur.'];
const LEGALE2 = ['Garantie légale de conformité : 2 ans', 'À compter de la livraison, pour tout défaut de conformité (articles L217-3 et suivants du Code de la consommation).'];
const VICES = ['Garantie des vices cachés', 'Pour un défaut caché qui rend le bien impropre à son usage : action dans les 2 ans qui suivent sa découverte (articles 1641 et suivants du Code civil).'];

const PRODUITS = [
  {
    id: 'mini-pelle-1t5', u: 'engins', route: '/offres/minipelle-compacte-1t5', cat: 'Mini-pelle', nom: 'Mini-pelle 1,5 t',
    sous: 'Terrassement de maison, piscine, réseaux : la plus polyvalente de la gamme.', stock: '2 en stock · 6 en janvier', dispo: 'En stock · livrée en 7 jours ouvrés', badge: 'Prix net',
    photos: [['/site/fiche/img/l_15p_canopy_1.webp', 'Mini-pelle 1,5 t (15P) en version canopy, dans notre entrepôt'], ['/site/fiche/img/l_15p_canopy_2.webp', 'Poste de conduite canopy de la mini-pelle 1,5 t'], ['/site/fiche/img/v_mp15_1.webp', 'Mini-pelle 1,5 t, vue de trois quarts avant'], ['/site/fiche/img/v_mp15_2.webp', 'Mini-pelle 1,5 t, vue de profil'], ['/site/fiche/img/v_mp15_3.webp', 'Mini-pelle 1,5 t, vue de trois quarts, côté cabine'], ['/site/fiche/img/v_mp15_4.webp', 'Mini-pelle 1,5 t, vue de trois quarts arrière']],
    leg: 'Photos de la version canopy vendue, prises dans notre entrepôt (bras sous housse de protection). Les vues 3D montrent la version cabine.',
    cle: [['1 500 kg', 'Poids'], ['1,80 m', 'Profondeur de fouille'], ['Kubota D722', 'Moteur']],
    offres: [
      { n: 'Mini-pelle seule', p: 7199, d: 'La machine, moteur Kubota D722, avec un godet.', inc: ['1 godet inclus', 'Livraison offerte jusqu’à 150 km', 'Garantie 2 ans'], ac: 30 },
      { n: 'Pack Prêt-à-creuser', tag: 'Offre du moment', p: 7799, d: 'Prête à creuser dès la livraison, moteur Kubota Stage V.', inc: ['3 godets au choix', 'Livraison et mise en route', 'Essai devant vous', '+1 an sur la structure'], ac: 0, godets: 3, mes: true }
    ],
    carac: [['Poids', '1 500 kg'], ['Profondeur de fouille', '1,80 m'], ['Poste de conduite', 'Canopy'], ['Moteur (mini-pelle seule)', 'Kubota D722'], ['Autres moteurs', 'KOOP, Briggs & Stratton, Rato : sur devis'], ['Norme moteur (Kubota)', 'Stage V'], ['Puissance', '10,2 kW (15 ch) à 2 500 tr/min'], ['Gabarit de transport', '94 cm de large et 1 500 kg : se charge sur une remorque porte-engin'], ['Largeur des chenilles', '200 mm'], ['Pression hydraulique', '18,2 MPa']],
    opts: [['Lame de remblai', 'Selon la version'], ['Godets', '1 inclus avec la mini-pelle seule, 3 au choix dans le Pack, d’autres en option'], ['Déport de flèche, circuit marteau, attache rapide', 'En option, sur devis']],
    liv: [LIV150, ['7 jours ouvrés si en stock', 'Sur commande : 60 jours au plus. Délai dépassé : un 4e godet offert.'], LOIN],
    gar: [['2 ans constructeur', 'Sur toute la machine.'], ['+1 an offert avec le Pack', 'Sur la structure : châssis, flèche et balancier.'], ESSAI],
    rz2: ['eye', 'Essai devant vous', 'Pas conforme à la fiche : vous refusez la livraison sans frais.'], rz4: ['tru', 'Livrée en 7 jours', 'Si en stock. Sinon 60 jours au plus, 4e godet offert en cas de retard.']
  },
  {
    id: 'mini-pelle-1t', u: 'engins', route: '/offres/mini-pelle-1t-koop', cat: 'Mini-pelle', nom: 'Mini-pelle 1 t',
    sous: 'Jardins, tranchées et passages étroits : la plus compacte de la gamme.', stock: 'En stock', dispo: 'En stock · livrée en 7 jours ouvrés', badge: 'Prix net',
    photos: [['/site/fiche/img/l_10b_canopy_1.webp', 'Mini-pelle 1 t (10B) en version canopy, dans notre entrepôt'], ['/site/fiche/img/l_10b_canopy_2.webp', 'Poste de conduite de la mini-pelle 1 t : siège, manettes et compteur d’heures'], ['/site/fiche/img/l_10b_canopy_3.webp', 'Mini-pelle 1 t vue de l’arrière, capot moteur et marquage CE'], ['/site/fiche/img/v_mp1_1.webp', 'Mini-pelle 1 t, vue de trois quarts avant'], ['/site/fiche/img/v_mp1_2.webp', 'Mini-pelle 1 t, vue de profil'], ['/site/fiche/img/v_mp1_3.webp', 'Mini-pelle 1 t, vue de trois quarts, côté cabine'], ['/site/fiche/img/v_mp1_4.webp', 'Mini-pelle 1 t, vue de trois quarts arrière'], ['/site/fiche/img/m_mp1.webp', 'Mini-pelle 1 t, photo du catalogue']], leg: 'Photos de la version canopy vendue, prises dans notre entrepôt (bras sous housse de protection). Les vues 3D montrent la version cabine.',
    cle: [['1 000 kg', 'Poids'], ['1,75 m', 'Profondeur de fouille'], ['KOOP', 'Moteur']],
    offres: [{ n: 'Mini-pelle 1 t, moteur KOOP', p: 5039, d: 'Moteur Briggs & Stratton : sur devis.', inc: ['Livraison offerte jusqu’à 150 km', 'Garantie 2 ans'], ac: 50 }],
    carac: [['Poids', '1 000 kg'], ['Profondeur de fouille', '1,75 m'], ['Poste de conduite', 'Canopy'], ['Moteur', 'KOOP'], ['Autre moteur', 'Briggs & Stratton : sur devis'], ['Puissance', '7 kW (env. 9,5 ch) à 3 000 tr/min'], ['Largeur', '93 cm hors tout']],
    opts: [['Godets', 'Au choix, en option'], ['Attache rapide', 'En option, sur devis']],
    liv: [LIV150, ['7 jours ouvrés si en stock', 'Sur commande : 60 jours au plus.'], LOIN],
    gar: [['2 ans constructeur', 'Sur toute la machine.'], ESSAI],
    rz2: ['eye', 'Essai devant vous', 'Pas conforme à la fiche : vous refusez la livraison sans frais.'], rz4: ['tru', 'Livrée en 7 jours', 'Si en stock. Sinon 60 jours au plus.']
  },
  {
    id: 'chariot-elevateur-2t', u: 'engins', route: '/offres/chariot-elevateur-2-tonnes', cat: 'Chariot élévateur', nom: 'Chariot élévateur 2 t',
    sous: 'Électrique ou gaz, pour l’entrepôt, le magasin et le quai.', stock: 'Sur commande', dispo: 'Sur commande · 60 jours au plus', badge: 'Prix net',
    photos: [['/site/fiche/img/m_chel.webp', 'Chariot élévateur 2 t']],
    cle: [['2 000 kg', 'Capacité'], ['Électrique ou gaz', 'Énergie'], ['60 jours', 'Délai au plus']],
    offres: [{ n: 'Chariot élévateur 2 t', p: 5999, d: 'Version électrique ou gaz, à préciser à la commande.', inc: ['Livraison offerte jusqu’à 150 km', 'Garantie 2 ans'], ac: 30 }],
    carac: [['Capacité', '2 000 kg'], ['Énergie', 'Électrique ou gaz'], ['Hauteur de levée', '3 000 mm'], ['Mât et fourches', 'Fourches de 1 220 mm, mât inclinable 6° vers l’avant et 10° vers l’arrière'], ['Pneus', 'Bandages pleins, 6.50-10 à l’avant et 5.00-8 à l’arrière'], ['Poids', '2 700 kg (version électrique)'], ['Dimensions', '2,20 × 1,20 × 2,15 m (longueur, largeur, hauteur)'], ['Batterie', 'Lithium (version électrique)'], ['Vitesse', '15 km/h à vide, 14 km/h en charge'], ['Pente', 'Jusqu’à 15° en charge']],
    opts: [['Mât et fourches', 'Au choix, sur devis'], ['Tablier à déplacement latéral', 'En option, sur devis']],
    liv: [LIV150, SOMMANDE, LOIN], gar: [['2 ans constructeur', 'Sur toute la machine.'], ESSAI],
    rz2: ['eye', 'Mise en service', 'Démarré devant vous à la livraison.'], rz4: ['tru', 'Livré sous 60 jours', 'Au plus, avec un suivi à chaque étape.']
  },
  {
    id: 'pack-quai-pret', u: 'engins', route: '/offres/pack-quai-pret', cat: 'Pack chariot élévateur', nom: 'Pack Quai prêt',
    sous: 'Un chariot diesel 2 t prêt à travailler dans la cour et sur le quai.', stock: 'Sur commande', dispo: 'Sur commande · 60 jours au plus', badge: 'Prix net', nouveau: true,
    photos: [['/site/fiche/img/m_chdi.webp', 'Chariot diesel 2 t']],
    cle: [['2 000 kg', 'Capacité'], ['3 m', 'Levée'], ['Diesel', 'Énergie']],
    offres: [{ n: 'Pack Quai prêt', p: 6999, d: 'Chariot diesel 2 t, livré prêt à travailler.', inc: ['Fourches montées', 'Mise en service sur place', 'Prise en main'], ac: 40, mes: true }],
    carac: [['Capacité', '2 000 kg'], ['Levée standard', '3 m'], ['Énergie', 'Diesel'], ['Options de levée', 'Jusqu’à 6 m, sur devis'], ['Pneus', 'Pleins ou gonflables']],
    opts: [['Fourches', 'Montées à la livraison'], ['Mise en service et prise en main', 'Sur place, incluses']],
    liv: [LIV150, SOMMANDE, LOIN], gar: [['2 ans constructeur', 'Sur toute la machine.'], ESSAI],
    rz2: ['eye', 'Mise en service incluse', 'Démarré et pris en main sur place.'], rz4: ['tru', 'Livré sous 60 jours', 'Au plus, avec un suivi à chaque étape.']
  },
  {
    id: 'pack-hauteur', u: 'engins', route: '/offres/pack-hauteur', cat: 'Pack nacelle', nom: 'Pack Hauteur',
    sous: 'Une nacelle ciseaux électrique pour travailler en hauteur, en intérieur et sur sol plat.', stock: 'Sur commande', dispo: 'Sur commande · 60 jours au plus', badge: 'Prix net', nouveau: true,
    photos: [['/site/fiche/img/m_nac.webp', 'Nacelle ciseaux électrique']],
    cle: [['Électrique', 'Sans émission'], ['Automotrice', 'Ou sur chenilles'], ['12 h', 'Transport chiffré']],
    offres: [{ n: 'Pack Hauteur', p: 24999, d: 'Nacelle ciseaux électrique automotrice.', inc: ['Mise en service sur place', 'Prise en main', 'Transport chiffré sous 12 h'], ac: 40, mes: true }],
    carac: [['Énergie', 'Électrique, sans émission'], ['Versions', 'Automotrice ou sur chenilles'], ['Hauteur de travail', '10 m (plancher à 8 m)'], ['Capacité de la plateforme', '230 kg, soit 2 personnes avec leur outillage']],
    opts: [['Version sur chenilles', 'Sur devis']],
    liv: [['Transport chiffré sous 12 heures', 'Selon votre adresse, sur le devis.'], SOMMANDE, LOIN], gar: [['2 ans constructeur', 'Sur toute la machine.'], ESSAI],
    rz2: ['eye', 'Mise en service incluse', 'Démarrée et prise en main sur place.'], rz4: ['tru', 'Livrée sous 60 jours', 'Au plus, avec un suivi à chaque étape.']
  },
  {
    id: 'debroussailleuse-radiocommandee', u: 'innovations', route: '/offres/broyeur-radiocommande-chenilles-mk800-g', cat: 'Broyeur sur chenilles', nom: 'Débroussailleuse radiocommandée',
    sous: 'Elle broie l’herbe haute, les ronces et les friches sur les talus et les fossés, pendant que vous la pilotez à distance.', stock: 'En stock en Europe', dispo: 'En stock en Europe · sinon 60 jours au plus', badge: 'Prix net',
    photos: [['/site/fiche/img/p_mk800.webp', 'Débroussailleuse MK800-G'], ['/site/fiche/img/p_innovations.webp', 'Débroussailleuse MK1000-T']],
    cle: [['80 ou 100 cm', 'Largeur de broyage'], ['45°', 'Pente admise'], ['400 m', 'Portée radio']],
    offres: [
      { n: 'MK800-G', p: 4290, d: '80 cm de coupe, pente jusqu’à 35°.', inc: ['48 fléaux en acier', 'Télécommande 400 m'], ac: 50, ph: 0 },
      { n: 'MK1000-T', p: 5490, d: '100 cm de coupe, renforcée, pente jusqu’à 45°.', inc: ['Arceau de protection', 'Gyrophare', 'Télécommande 400 m'], ac: 50, ph: 1 }
    ],
    carac: [['Modèles', 'MK800-G (80 cm) et MK1000-T (100 cm, renforcé)'], ['Moteur', 'Diesel ou essence Briggs & Stratton selon version'], ['Pente admise', 'Jusqu’à 45° (MK1000-T), 35° (MK800-G)'], ['Pilotage', 'Télécommande radio, portée 400 m'], ['Dimensions', '170 × 96 × 77 cm'], ['Poids', '400 kg'], ['Hauteur de coupe', 'Réglable de 2 à 8 cm'], ['Herbe traitée', 'Jusqu’à 2 m de haut'], ['Vitesse', '50 m par minute'], ['Lames', '48 fléaux dentés en acier au manganèse']],
    opts: [['Chenilles caoutchouc', 'Terrain boueux, accidenté et en pente'], ['Relevage hydraulique', 'De la hauteur de coupe']],
    liv: [LIV150, ['En stock en Europe', 'Sinon 60 jours au plus.'], LOIN], gar: [['Garantie 12 mois constructeur', 'Pièces comprises.'], LEGALE],
    rz2: ['eye', 'Démonstration à la livraison', 'Pilotée devant vous avant de signer.'], rz4: ['tru', 'Stock en Europe', 'Sinon 60 jours au plus.']
  },
  {
    id: 'scooter-tailg-b16', u: 'deux-roues', route: '/offres/scooter-electrique-tailg-x51-mobilite-urbaine', cat: 'Scooter électrique', nom: 'Scooter TAILG B16',
    sous: 'La ville au quotidien, sans essence. Équivalent 50 cm³.', stock: 'Sur commande', dispo: 'Sur commande · 60 jours au plus', badge: 'Prix net',
    photos: [['/site/fiche/img/p_deux-roues.webp', 'Scooter électrique TAILG B16']],
    cle: [['60 km', 'Autonomie annoncée'], ['54 kg', 'Avec batterie'], ['45 km/h', 'Bridé']],
    offres: [
      { n: 'Scooter B16', p: 420, d: 'Cinq coloris : sauge, blanc, noir, nuit, rouge.', inc: ['Livraison offerte jusqu’à 150 km', 'Batterie amovible'], ac: 40 },
      { n: 'Pack prêt à rouler', p: 609, d: 'Le B16, un casque et un sac à dos à LED offerts.', inc: ['Mise en route et réglages', 'Casque offert', 'Sac à dos à LED'], ac: 40, mes: true }
    ],
    carac: [['Homologation', 'Équivalent 50 cm³'], ['Batterie', '48 V, 24 Ah, lithium, amovible'], ['Autonomie annoncée', '60 km'], ['Moteur', '1 000 W'], ['Recharge', '4 à 6 h'], ['Poids avec batterie', '54 kg'], ['Hauteur de selle', '80 cm'], ['Vitesse', '45 km/h, bridé'], ['Coloris', 'Sauge, blanc, noir, nuit, rouge']],
    opts: [['Pièces et batteries', 'Plaquettes, pneus et batteries, avec le scooter ou plus tard']],
    liv: [LIV150, SOMMANDE, ['Retrait possible', 'À notre adresse professionnelle d’Escaudain (Nord).']], gar: [LEGALE, ['1 an constructeur', 'Service après-vente, pièces comprises.']],
    rz2: ['bou', 'Garantie légale 2 ans', 'En plus de l’année constructeur.'], rz4: ['tru', 'Livraison offerte', 'Jusqu’à 150 km, ou retrait à Escaudain.']
  },
  {
    id: 'surron-light-bee', u: 'deux-roues', route: '/offres/surron-light-bee', cat: 'Moto électrique légère', nom: 'Surron Light Bee',
    sous: 'Cinquante-neuf kilos, une vraie moto. Pour la ville et les chemins.', stock: 'Selon disponibilité', dispo: 'Selon disponibilité', badge: 'Prix net', nouveau: true,
    photos: [['/site/fiche/img/f_lightbee.webp', 'Surron Light Bee noire']],
    cle: [['59 kg', 'Avec batterie'], ['60 km', 'Autonomie annoncée'], ['10 kW', 'En pointe']],
    offres: [
      { n: 'Light Bee', p: 2999, d: 'Coloris blanc, noir ou bleu.', inc: ['Livraison offerte jusqu’à 150 km', 'Batterie amovible'], ac: 40 },
      { n: 'Pack prêt à rouler', p: 3188, d: 'La Light Bee, un casque et un sac à dos à LED offerts.', inc: ['Mise en route et réglages', 'Casque offert', 'Sac à dos à LED'], ac: 40, mes: true }
    ],
    carac: [['Homologation', 'Équivalent 50 cm³'], ['Batterie', '72 V, 35 Ah, amovible (2,52 kWh)'], ['Autonomie annoncée', '60 km'], ['Puissance en pointe', '10 kW'], ['Poids avec batterie', '59 kg'], ['Hauteur de selle', '83 cm'], ['Vitesse, version route', '45 km/h'], ['Coloris', 'Blanc, noir, bleu']],
    opts: [['Déclaration', 'Pour les versions tout-terrain, nous déclarons la machine en votre nom']],
    liv: [LIV150, ['Délai', 'Selon disponibilité'], ['Retrait possible', 'À notre adresse professionnelle d’Escaudain (Nord).']], gar: [LEGALE, ['1 an constructeur', 'Service après-vente, pièces comprises.']],
    rz2: ['bou', 'Garantie légale 2 ans', 'En plus de l’année constructeur.'], rz4: ['tru', 'Livraison offerte', 'Jusqu’à 150 km, ou retrait à Escaudain.']
  },
  {
    id: 'talaria-komodo', u: 'deux-roues', route: '/offres/talaria-komodo', cat: 'Moto électrique tout-terrain', nom: 'Talaria Komodo',
    sous: 'Vingt-et-un pouces devant, faite pour l’enduro. Terrain privé uniquement.', stock: 'Selon disponibilité', dispo: 'Selon disponibilité', badge: 'Prix net', nouveau: true,
    photos: [['/site/fiche/img/f_komodo.webp', 'Talaria Komodo noire']],
    cle: [['98 kg', 'Avec batterie'], ['115 km', 'À 45 km/h, annoncés'], ['4,37 kWh', 'Batterie']],
    offres: [{ n: 'Talaria Komodo', p: 3999, d: 'Coloris noir ou vert.', inc: ['Livraison offerte jusqu’à 150 km', 'Déclaration faite pour vous'], ac: 40 }],
    carac: [['Homologation', 'Terrain privé uniquement'], ['Batterie', '97 V, 45 Ah, amovible'], ['Autonomie annoncée', '115 km à 45 km/h'], ['Poids avec batterie', '98 kg'], ['Hauteur de selle', '91 cm'], ['Vitesse maximale', '105 km/h'], ['Roues', '21 et 18 pouces'], ['Coloris', 'Noir, vert']],
    opts: [['Déclaration', 'Une moto non homologuée se déclare dans les 15 jours : nous le faisons en votre nom']],
    liv: [LIV150, ['Délai', 'Selon disponibilité'], ['Retrait possible', 'À notre adresse professionnelle d’Escaudain (Nord).']], gar: [LEGALE, ['1 an constructeur', 'Service après-vente, pièces comprises.']],
    rz2: ['bou', 'Garantie légale 2 ans', 'En plus de l’année constructeur.'], rz4: ['tru', 'Livraison offerte', 'Jusqu’à 150 km, ou retrait à Escaudain.'],
    faq: [['Où puis-je rouler avec la Komodo ?', 'Sur terrain privé, avec l’accord du propriétaire, ou sur circuit. Elle se transporte sur remorque. Une assurance responsabilité civile reste obligatoire.']]
  },
  {
    id: 'maison-capsule', u: 'maisons', route: '/offres/maison-capsule', cat: 'Maison modulaire', nom: 'Capsule',
    sous: 'Deux baies octogonales, un balcon vitré et un ruban de lumière. Chambre d’hôtes ou refuge, au bord de l’eau ou dans un jardin.', stock: 'Sur commande', dispo: 'Sur commande · 8 à 12 semaines', badge: 'À partir de', nouveau: true,
    photos: [['/site/fiche/img/f_capsule.webp', 'Maison Capsule au bord de l’eau']],
    cle: [['38 m²', 'Surface'], ['1', 'Chambre'], ['11,5 × 3,3 m', 'Dimensions']],
    offres: [{ n: 'Capsule, version de base', p: 57900, d: 'Prix de départ. Options et finitions sur la page Maisons.', inc: ['Suivi de fabrication', 'Douane et transport suivis'], ac: 40, apartir: true }],
    carac: [['Surface', '38 m²'], ['Chambres', '1'], ['Dimensions', '11,5 × 3,3 m'], ['Délai', '8 à 12 semaines']],
    opts: [['Terrasse en bois, panneaux solaires, climatisation, mobilier', 'En option']],
    liv: [['Livrée jusqu’à votre terrain', 'PaxSolutio suit la fabrication, la douane et la route.'], ['8 à 12 semaines', 'Pose sur un support préparé, puis raccordement.'], ['Transport', 'Chiffré sur le devis selon votre adresse.']], gar: [LEGALE2, VICES],
    rz2: ['eye', 'Suivi de bout en bout', 'Fabrication, douane et route, jusqu’au terrain.'], rz4: ['tru', '8 à 12 semaines', 'De la commande à la pose.']
  },
  {
    id: 'maison-lisiere', u: 'maisons', route: '/offres/maison-lisiere', cat: 'Maison modulaire', nom: 'Lisière',
    sous: 'Repliée pour voyager, dépliée sur le terrain. Ses deux ailes s’ouvrent autour du séjour, sous un grand auvent.', stock: 'Sur commande', dispo: 'Sur commande · 8 à 12 semaines', badge: 'À partir de', nouveau: true,
    photos: [['/site/fiche/img/f_lisiere.webp', 'Maison Lisière dans les herbes hautes']],
    cle: [['39 m²', 'Surface'], ['1', 'Chambre'], ['6,7 × 5,9 m', 'Dimensions']],
    offres: [{ n: 'Lisière, version de base', p: 16990, d: 'Prix de départ. Options et finitions sur la page Maisons.', inc: ['Suivi de fabrication', 'Douane et transport suivis'], ac: 40, apartir: true }],
    carac: [['Surface', '39 m²'], ['Chambres', '1'], ['Dimensions dépliée', '6,7 × 5,9 m'], ['Délai', '8 à 12 semaines']],
    opts: [['Terrasse en bois, panneaux solaires, climatisation, mobilier', 'En option']],
    liv: [['Livrée jusqu’à votre terrain', 'PaxSolutio suit la fabrication, la douane et la route.'], ['8 à 12 semaines', 'Pose sur un support préparé, puis raccordement.'], ['Transport', 'Chiffré sur le devis selon votre adresse.']], gar: [LEGALE2, VICES],
    rz2: ['eye', 'Suivi de bout en bout', 'Fabrication, douane et route, jusqu’au terrain.'], rz4: ['tru', '8 à 12 semaines', 'De la commande à la pose.']
  },
  {
    id: 'apple-cabin', u: 'maisons', route: '/offres/apple-cabin', cat: 'Studio modulaire', nom: 'Apple Cabin',
    sous: 'Une coque arrondie en aluminium, une façade tout en verre et sa salle d’eau : studio de jardin, suite d’hôtes ou bureau au calme.', stock: 'Sur commande', dispo: 'Sur commande · 8 à 12 semaines', badge: 'À partir de', nouveau: true,
    photos: [['/site/fiche/img/f_apple.webp', 'Apple Cabin sur sa terrasse au coucher du soleil']],
    cle: [['12,7 m²', 'Surface'], ['Studio', 'Avec salle d’eau'], ['5,8 × 2,2 m', 'Dimensions']],
    offres: [{ n: 'Apple Cabin', p: 15990, d: 'Livrée avec sa salle d’eau.', inc: ['Suivi de fabrication', 'Douane et transport suivis'], ac: 40, apartir: true }],
    carac: [['Surface', '12,7 m²'], ['Pièce', 'Studio avec salle d’eau'], ['Dimensions', '5,8 × 2,2 m'], ['Coque', 'Aluminium, façade vitrée'], ['Délai', '8 à 12 semaines']],
    opts: [['Terrasse en bois', 'En option']],
    liv: [['Livrée jusqu’à votre terrain', 'PaxSolutio suit la fabrication, la douane et la route.'], ['8 à 12 semaines', 'Pose sur un support préparé, puis raccordement.'], ['Transport', 'Chiffré sur le devis selon votre adresse.']], gar: [LEGALE2, VICES],
    rz2: ['eye', 'Suivi de bout en bout', 'Fabrication, douane et route, jusqu’au terrain.'], rz4: ['tru', '8 à 12 semaines', 'De la commande à la pose.']
  },
  {
    id: 'canapes-premium', u: 'amenagement', route: '/offres/canapes-premium-familial-cuir-tissus', cat: 'Canapé', nom: 'Canapés premium',
    sous: 'Huit modèles d’angle, trois places et design, déjà en stock près de Denain et Valenciennes.', stock: 'En stock', dispo: 'En stock près de chez vous', badge: 'Prix net',
    photos: [['/site/fiche/img/p_meubles.webp', 'Canapé premium dans un salon lumineux']],
    cle: [['8', 'Modèles en stock'], ['Cuir ou tissu', 'Matières'], ['150 km', 'Livraison offerte']],
    offres: [{ n: 'Canapé premium', p: 599, d: 'Le modèle et le coloris se choisissent sur la page Meubles.', inc: ['Livraison offerte jusqu’à 150 km', 'En stock'], ac: 0 }],
    carac: [['Modèles', '8, en stock'], ['Matières', 'Cuir ou tissu'], ['Dimensions', 'Environ 280 × 130 × 120 cm (longueur, profondeur, hauteur)']],
    opts: [['Voir en 3D et en photos réelles', 'Sur la page Meubles']],
    liv: [['Offerte jusqu’à 150 km', 'Depuis notre stock près de Denain et Valenciennes.'], ['En stock', 'Livraison sur rendez-vous.'], ['Au-delà', 'Transport chiffré sur le devis.']], gar: [LEGALE],
    rz2: ['eye', 'Déjà en stock', 'Vous pouvez le voir avant de l’acheter.'], rz4: ['tru', 'Livraison offerte', 'Jusqu’à 150 km.']
  },
  {
    id: 'ring-de-boxe-escamotable', u: 'equipements-sportifs', route: '/offres/ring-de-boxe-escamotable', cat: 'Ring de boxe', nom: 'Ring de boxe escamotable',
    sous: 'Se replie contre le mur en fin de séance. Format 5 × 5 m, le plus courant en club.', stock: 'Sur commande', dispo: 'Sur commande · 60 jours au plus', badge: 'Prix net',
    photos: [['/site/fiche/img/p_ring.webp', 'Ring de boxe escamotable 5 × 5 m'], ['/site/fiche/img/l_ring-installe-club.webp', 'Ring installé dans la salle d’un club, coins personnalisés'], ['/site/fiche/img/l_ring-replie.webp', 'Ring replié sur ses roulettes, rangé le long du mur'], ['/site/fiche/img/l_ring-rendu-3d-2.webp', 'Rendu 3D d’une commande 5 × 5 m avec logo au sol'], ['/site/fiche/img/l_ring-montage-gymnase.webp', 'Dépliage et installation dans le gymnase d’un club']], leg: 'Photos de nos livraisons et rendu 3D d’une commande. Photo non contractuelle.',
    cle: [['5 × 5 m', 'Format club'], ['1 h', 'Montage à 3 ou 4'], ['2 ans', 'Garantie constructeur']],
    offres: [{ n: 'Ring escamotable 5 × 5 m', p: 3199, d: 'Formats 4 × 4 et 6 × 6 m sur devis.', inc: ['Logo de votre club inclus', 'Livré et monté jusqu’à 150 km', 'Rendu 3D à vos couleurs'], ac: 50, mes: true }],
    carac: [['Tailles', '4 × 4, 5 × 5 ou 6 × 6 m'], ['Structure', 'Acier, posée au sol, sans estrade'], ['Cordes', '4 cordes gainées, 16 tendeurs'], ['Tapis', '30 mm d’épaisseur'], ['Montage', 'Environ 1 h, à 3 ou 4 personnes'], ['Replié', 'Environ 1 m d’épaisseur, sur roulettes'], ['Poids', 'Environ 500 kg']],
    opts: [['Coins de protection à votre logo', 'Inclus'], ['Couleurs des cordes', 'Au choix, rendu 3D avant fabrication']],
    liv: [['Livré et monté', 'Offert jusqu’à 150 km d’Escaudain. Au-delà, sur devis.'], SOMMANDE, LOIN], gar: [['2 ans constructeur', 'Structure, cordes et tapis.'], LEGALE],
    rz2: ['eye', 'Rendu 3D avant fabrication', 'Vous validez les couleurs et le logo.'], rz4: ['tru', 'Livré et monté', 'Offert jusqu’à 150 km.']
  },
  {
    id: 'byd-seal-5-dmi', u: 'sourcing-automobile', route: '/offres/byd-seal-5-dmi', cat: 'Sourcing véhicule', nom: 'BYD Seal 5 DM-i',
    sous: 'Berline hybride rechargeable, cinq places, importée et immatriculée en France pour vous.', stock: 'Sur commande', dispo: 'Sur commande · 60 jours au plus', badge: 'Prix net',
    photos: [['/site/fiche/img/f_byd.webp', 'Berline BYD Seal 5 DM-i noire']],
    leg: 'Photo non contractuelle.',
    cle: [['Hybride', 'Rechargeable DM-i'], ['5 places', 'Berline'], ['60 jours', 'Délai au plus']],
    offres: [{ n: 'BYD Seal 5 DM-i', p: 16999, d: 'Finition et couleur à confirmer avec nous avant l’achat.', inc: ['Homologation et immatriculation', 'Transport RoRo ou conteneur'], ac: 40 }],
    carac: [['Carrosserie', 'Berline, 5 places'], ['Motorisation', 'Hybride rechargeable DM-i'], ['Finition', 'Comfort ou Design, à choisir avant l’achat'], ['Autonomie (WLTP)', 'Jusqu’à 100 km en électrique, 1 050 km au total'], ['Batterie', '18,3 kWh, Blade (LFP)'], ['Puissance', '156 kW, 0 à 100 km/h en 7,5 s'], ['Dimensions', '4,78 × 1,84 × 1,52 m'], ['Coffre', '508 litres']],
    opts: [['Homologation et immatriculation en France', 'Gérées par PaxSolutio'], ['Acheminement', 'En RoRo ou en conteneur, avec OneBillionForwarders']],
    liv: [['Livré immatriculé', 'Homologation et carte grise gérées pour vous.'], SOMMANDE, ['Acheminement', 'En RoRo ou en conteneur selon le port de départ.']], gar: [LEGALE2, VICES],
    rz2: ['eye', 'Immatriculé pour vous', 'Homologation et carte grise gérées.'], rz4: ['tru', 'Sous 60 jours', 'Au plus, avec un suivi à chaque étape.']
  },
  {
    id: 'etude-sourcing', u: 'sourcing', route: '/offres/etude-sourcing', cat: 'Service', nom: 'Étude sourcing',
    sous: 'Nous cherchons les usines qui fabriquent votre produit et vous rendons une sélection chiffrée.', stock: 'Résultats sous 7 jours', dispo: 'Résultats sous 7 jours', badge: 'Prix net', nouveau: true,
    photos: [['/site/fiche/img/sourcing-h.jpg', 'Recherche de fournisseurs en Chine']],
    cle: [['7 jours', 'Pour les résultats'], ['Déduite', 'De la commission'], ['Remboursée', 'Si aucune usine']],
    offres: [{ n: 'Étude sourcing', p: 49.99, d: 'Déduite de la commission si vous commandez, remboursée si aucune usine n’est trouvée.', inc: ['Résultats sous 7 jours', 'Sélection d’usines chiffrée'], ac: 0, apartir: true }],
    carac: [['Délai', 'Résultats sous 7 jours'], ['Prix', 'Dès 49,99 €'], ['Si vous commandez', 'Montant déduit de la commission'], ['Si aucune usine', 'Étude remboursée']],
    opts: [['Contrôle qualité, transport', 'Sur la page Sourcing']],
    liv: [['Par e-mail', 'Vous recevez la sélection sous 7 jours.']], gar: [['Remboursée', 'Si nous ne trouvons aucune usine.']],
    rz2: ['bou', 'Remboursée', 'Si aucune usine n’est trouvée.'], rz4: ['tru', 'Sous 7 jours', 'Pour vos résultats.'], service: true
  }
];

/* ---------- vues 3D (reprises du site actuel, /public/modeles-3d) ---------- */
const POSTE = ['Poste de conduite', 'Vendue en version canopy : toit de protection, poste ouvert, comme sur les photos de la fiche. Le modèle 3D montre la version cabine.', '0.248m 0.301m 0.391m', '0.04 0 1'];
const V3D = {
  'mini-pelle-1t5': { src: '/modeles-3d/minipelle-1t5.glb', poster: '/site/fiche/img/minipelle-1t5-poster.webp', alt: 'Mini-pelle 1,5 t, modèle 3D à faire tourner', hs: [
    POSTE,
    ['Moteur Kubota D722', 'Kubota D722-E4B d’origine, diesel 3 cylindres refroidi par eau, 10,2 kW (15 ch) à 2 500 tr/min. Pièces disponibles dans tout le réseau Kubota.', '0.925m -0.241m 0.203m', '0.94 0.34 -0.01'],
    ['Bras et hydraulique', 'Fouille jusqu’à 1,80 m, rayon 2,35 m, déversement 2,10 m. Force 18 kN au godet, 11 kN au balancier, pression 18,2 MPa. Circuit auxiliaire pour brise-roche, tarière ou pince.', '-0.597m 0.482m 0.019m', '-0.83 -0.04 0.56'],
    ['Godets', '1 godet inclus avec la mini-pelle seule. Le Pack Prêt-à-creuser en compte 3, au choix parmi six modèles. Autres accessoires sur devis.', '-0.896m -0.218m 0.064m', '-0.52 0.48 0.71'],
    ['Lame bulldozer', 'Lame avant pour remblayer et niveler. Garde au sol de 380 mm.', '-0.268m -0.839m 0.227m', '-0.84 0.54 0.1'],
    ['Chenilles caoutchouc', '200 mm de large, 1,30 m d’appui au sol, pente jusqu’à 35°. Largeur 94 cm : la machine passe par la plupart des portails.', '0.196m -0.701m 0.409m', '-0.01 0.03 1'],
    ['CE, Stage V et garantie', 'Marquage CE et moteur Stage V, certificats disponibles avant achat. Garantie 2 ans, plus 1 an offert sur la structure avec le Pack.', '0.451m -0.446m 0.389m', '0 0 1']
  ] },
  'mini-pelle-1t': { src: '/modeles-3d/minipelle-1t.glb', poster: '/site/fiche/img/minipelle-1t-poster.webp', alt: 'Mini-pelle 1 t, modèle 3D à faire tourner', hs: [
    POSTE,
    ['Moteur diesel KOOP 192F', 'Monocylindre refroidi par air, 7 kW (env. 9,5 ch) à 3 000 tr/min. Moteur Stage V.', '0.925m -0.241m 0.203m', '0.94 0.34 -0.01'],
    ['Bras et hydraulique', 'Profondeur de fouille 1,75 m, portée 2,85 m au sol. Circuit auxiliaire pour brise-roche, tarière ou pince.', '-0.597m 0.482m 0.019m', '-0.83 -0.04 0.56'],
    ['Godet standard', '380 mm de large, 0,025 m³. Autres godets et accessoires en option.', '-0.896m -0.218m 0.064m', '-0.52 0.48 0.71'],
    ['Lame bulldozer', 'Pour remblayer et niveler. Levée 345 mm, profondeur 255 mm.', '-0.268m -0.839m 0.227m', '-0.84 0.54 0.1'],
    ['Chenilles caoutchouc', '180 mm de large. Largeur hors tout 93 cm : la machine passe par la plupart des portails.', '0.196m -0.701m 0.409m', '-0.01 0.03 1'],
    ['CE et Stage V', 'Marquage CE et moteur Stage V. Déclaration de conformité remise avec la machine.', '0.451m -0.446m 0.389m', '0 0 1']
  ] },
  'ring-de-boxe-escamotable': { src: '/modeles-3d/ring-escamotable.glb', poster: '/site/fiche/img/ring-escamotable-poster.webp', alt: 'Ring de boxe escamotable 5 × 5 m, modèle 3D animé : il se replie et se déplie', titre: 'Faites-le tourner, repliez-le',
    note: 'Modèle 3D schématique : l’animation montre le principe du repliage, le mécanisme réel peut différer.',
    anim: { clip: 'repliage', av: 'Replier le ring', ar: 'Déplier le ring', de: 'Installé', a: 'Replié' }, hs: [
    ['Coins avec le logo du club', '4 coussins d’angle avec le logo de votre club, inclus dans le prix. Logo au centre du tapis possible sur devis.', '-2.36m 0.9m -2.36m', '0.7 0 0.7'],
    ['4 cordes gainées', 'Rouge, blanc, blanc, bleu : cordes gainées avec 16 tendeurs et leurs 16 protections.', '0m 0.9m -2.5m', '0 0 -1'],
    ['Structure acier sur roulettes', 'Pas besoin d’estrade : le ring repose directement sur le sol de la salle, stabilisé par ses renforts d’angle. Environ 500 kg, il se déplace sur ses roulettes.', '2.89m 0.06m 2.89m', '0.6 0.5 0.6'],
    ['Tapis de sol 30 mm', 'Roll mat de 30 mm d’épaisseur. Il se roule pour le rangement.', '1.4m 0.035m 1.2m', '0 1 0'],
    ['Barres articulées', 'Les barres au sol des deux côtés se plient en leur milieu : le ring se replie sur lui-même, environ 1 m d’épaisseur sur la longueur d’un côté. Installation en 1 heure à 3 ou 4 personnes.', '-2.5m 0.13m 0m', '-0.9 0.4 0'],
    ['Trois tailles', '5 × 5 m avec une surface de combat de 4 × 4 m (prix affiché). Aussi en 4 × 4 m (surface 3 × 3 m) et 6 × 6 m, sur devis.', '2.5m 1.42m 2.5m', '0.7 0.4 0.7']
  ] }
};

/* ---------- nos livraisons (photos et vidéos réelles, /public/livraisons) ---------- */
const L15 = [
  ['v', '/site/fiche/vid/livraison-essai.mp4', '/site/fiche/img/l_livraison-essai.webp', 'Essai de la mini-pelle 15P avant sa remise au client', 'Novembre 2026'],
  ['v', '/site/fiche/vid/livraison-sortie.mp4', '/site/fiche/img/l_livraison-sortie.webp', 'Sortie d’une mini-pelle 15P de notre entrepôt', 'Août 2026'],
  ['i', '/site/fiche/img/l_livraison-remorque.webp', '', 'Mini-pelle 15P chargée sur la remorque d’un client', 'Août 2026'],
  ['v', '/site/fiche/vid/livraison-chargement-10d.mp4', '/site/fiche/img/l_livraison-chargement-10d.webp', 'Mini-pelle 10D chargée sur la remorque d’un client', 'Août 2026'],
  ['i', '/site/fiche/img/l_livraison-accessoires.webp', '', 'Mini-pelle 15P préparée avec ses accessoires avant livraison', 'Août 2026'],
  ['v', '/site/fiche/vid/livraison-arrivage.mp4', '/site/fiche/img/l_livraison-arrivage.webp', 'Arrivage de mini-pelles 15P dans notre entrepôt', 'Juillet 2026']
];
const LIVR = {
  'mini-pelle-1t5': L15,
  'mini-pelle-1t': [L15[3], L15[5], L15[0], L15[1]],
  'ring-de-boxe-escamotable': [
    ['i', '/site/fiche/img/l_ring-replie.webp', '', 'Ring replié sur ses roulettes, rangé le long du mur', 'Septembre 2025'],
    ['i', '/site/fiche/img/l_ring-montage-gymnase.webp', '', 'Dépliage et installation dans le gymnase d’un club', 'Septembre 2025'],
    ['i', '/site/fiche/img/l_ring-installe-club.webp', '', 'Ring installé dans la salle d’un club, coins personnalisés', ''],
    ['r', '/site/fiche/img/l_ring-rendu-3d-2.webp', '', 'Rendu 3D d’une commande 5 × 5 m avec logo au sol', 'Juin 2026'],
    ['r', '/site/fiche/img/l_ring-rendu-3d-1.webp', '', 'Rendu 3D d’une commande 5 × 5 m, cordes et coins aux couleurs du club', 'Juin 2026'],
    ['i', '/site/fiche/img/l_ring-arrivage-caisses.webp', '', 'Arrivage de rings en caisses bois dans notre entrepôt', ''],
    ['i', '/site/fiche/img/l_ring-pieces-emballees.webp', '', 'Coins et gaines de cordes emballés avant expédition', '']
  ]
};


;

const $ = (s) => document.querySelector(s), WA = 'https://wa.me/33743574234?text=';
const eur = (n) => n.toLocaleString('fr-FR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).replace(/\u202f|\u00a0/g, ' ') + ' €';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mark = (s) => esc(s).replace(/\[à compléter[^\]]*\]/g, (m) => '<span class="tr">' + m + '</span>');
const SV = (p, w) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" aria-hidden="true">' + p + '</svg>';
const ICO = { ok: '<path d="M5 12l4 4L19 6"/>', cam: '<path d="M3 7h11v10H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>', bou: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', pay: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/>', lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', tru: '<path d="M3 7h11v10H3zM14 10h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>' };
const li = (arr, ic) => arr.map(([b, p]) => '<li><span class="ic">' + SV(ICO[ic]) + '</span><div><b>' + mark(b) + '</b><p>' + mark(p) + '</p></div></li>').join('');
const GODETS = [['g_tr', 'Tranchée', '20 cm'], ['g_te', 'Terrassement', '40 cm'], ['g_cu', 'Curage', '100 cm'], ['g_or', 'Orientable', 'Talus'], ['g_tz', 'Trapézoïdal', 'Fossés en V'], ['g_ri', 'Dent de défonce', 'Sols durs']];
const MOY = [['Paiement du total', 'Par carte ou virement, en ligne.'], ['Acompte et solde', 'Quand l’admin le prévoit : l’acompte réserve la commande, le solde est réglé avant ou à la livraison, après contrôle.'], ['Crédit documentaire ou financement professionnel', 'Avec nos partenaires, sous réserve d’acceptation : sur devis.']];
const FAQ = [['Vos prix sont-ils HT ou TTC ?', 'Nos prix sont des prix nets : la TVA n’est pas applicable (art. 293 B du CGI). Le prix annoncé est le prix payé.'], ['Livrez-vous en Belgique ?', 'Oui. Au-delà de la zone offerte, le transport est chiffré sur le devis.'], ['En combien de temps recevez-vous un devis ?', 'Sous 12 heures, sur WhatsApp ou par téléphone.']];
/* liens vers les maquettes des univers */
const R = new Proxy({}, { get: (_, k) => k });
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- page Offres ---------- */
const O = { f: 'tout' };
const acTxt = (p) => { const a = p.offres.map((o) => o.ac); if (a.some((x) => x > 0)) return 'Acompte de ' + Math.max(...a.filter((x) => x > 0)) + ' % possible'; if (a.every((x) => x === 0)) return 'Paiement en une fois'; return 'Acompte : [à compléter]'; };
const TEINTE = { engins: ['#FFF1C7', '#F2C230'], innovations: ['#E4F3DC', '#5DB247'], 'deux-roues': ['#E2EBFF', '#176BFF'], maisons: ['#DFECF1', '#3D8CAD'], amenagement: ['#F2E8DA', '#C9A86A'], 'equipements-sportifs': ['#FBE3E1', '#E0483E'], 'sourcing-automobile': ['#E3E8F1', '#071B33'], sourcing: ['#E2EBFF', '#176BFF'] };
function carte(p, i) {
  const min = Math.min(...p.offres.map((o) => o.p)), plus = p.offres.length > 1 || p.offres.some((o) => o.apartir), ph = p.photos[0], cover = /\.jpg$|f_(capsule|lisiere|apple|byd)|p_meubles/.test(ph[0]);
  const enStock = /stock/i.test(p.stock) && !/\[/.test(p.stock), t = TEINTE[p.u] || ['#EEF3F8', '#9DB8D6'];
  const st = p.stock.replace(/\s*·.*$/, '');
  return '<article class="cp" style="--t:' + t[0] + '"><div class="im' + (cover ? ' cvr' : '') + '"><img class="' + (cover ? 'cv' : '') + '" src="' + ph[0] + '" alt="' + esc(ph[1]) + '"' + (i > 5 ? ' loading="lazy"' : '') + ' decoding="async"><div class="tg">' + (p.nouveau ? '<span class="nv">Nouveau</span>' : '') + '</div><span class="dsp' + (enStock ? '' : ' o') + '"><i></i>' + mark(st) + '</span></div>' +
    '<div class="bd"><span class="cat">' + esc(p.cat) + '</span><h2><a href="' + p.route + '">' + esc(p.nom) + '</a></h2><p class="ss">' + esc(p.sous) + '</p>' +
    '<div class="pz"><small>' + (plus ? 'Dès' : '') + '</small><b>' + eur(min) + '</b><small>prix net</small></div>' +
    '<span class="ac' + (acTxt(p).startsWith('Acompte de') ? '' : ' no') + '">' + mark(acTxt(p)) + '</span><span class="ds">' + mark(p.dispo) + '</span>' +
    '<div class="ft"><a class="b go" href="' + p.route + '">Voir et commander' + SV('<path d="M5 12h14M13 6l6 6-6 6"/>', 2.2) + '</a><a class="b wa2" href="' + WA + encodeURIComponent('Bonjour, une question sur : ' + p.nom + '.') + '" target="_blank" rel="noopener" aria-label="Question sur WhatsApp : ' + esc(p.nom) + '">' + SV('<path d="M21 12a9 9 0 1 1-4.2-7.6L21 3l-1.3 4.1A9 9 0 0 1 21 12z"/>') + '</a></div></div></article>';
}
function vedette() {
  let p = null, k = -1;
  PRODUITS.some((x) => x.offres.some((o, j) => { if (o.tag) { p = x; k = j; return true; } return false; }));
  const v = $('#vedette'); if (!p) { v.hidden = true; return; }
  const o = p.offres[k];
  v.href = p.route + '?version=' + k;
  v.innerHTML = '<div class="vi"><img src="' + p.photos[0][0] + '" alt="' + esc(p.photos[0][1]) + '"></div><div><span class="tg">' + esc(o.tag) + '</span><p class="vk">' + esc(p.nom) + '</p><h2>' + esc(o.n) + '</h2><p class="vs">' + mark(o.d) + '</p><ul>' + (o.inc || []).map((x) => '<li>' + SV(ICO.ok, 3) + esc(x) + '</li>').join('') + '</ul><div class="vp"><b>' + eur(o.p) + '</b><small>prix net</small></div><span class="vb">Commander l’offre' + SV('<path d="M5 12h14M13 6l6 6-6 6"/>', 2.2) + '</span></div>';
}
function offres() {
  const cnt = {}; PRODUITS.forEach((p) => { cnt[p.u] = (cnt[p.u] || 0) + 1; });
  const dot = (k) => '<i style="--c:' + (TEINTE[k] || ['', '#9DB8D6'])[1] + '"></i>';
  $('#flt').innerHTML = '<button type="button" aria-pressed="' + (O.f === 'tout') + '" data-f="tout">Tout<span>' + PRODUITS.length + '</span></button>' +
    Object.keys(UNIV).filter((k) => cnt[k]).map((k) => '<button type="button" aria-pressed="' + (O.f === k) + '" data-f="' + k + '">' + dot(k) + UNIV[k][0] + '<span>' + cnt[k] + '</span></button>').join('');
  const ks = Object.keys(UNIV).filter((k) => cnt[k] && (O.f === 'tout' || O.f === k));
  let n = 0;
  $('#grid').innerHTML = ks.map((k) => { const L = PRODUITS.filter((p) => p.u === k), t = TEINTE[k] || ['', '#9DB8D6'];
    return '<section class="uni" aria-labelledby="u-' + k + '"><div class="uh"><h2 id="u-' + k + '" style="--c:' + t[1] + '"><i></i>' + esc(UNIV[k][0]) + '<small>' + L.length + ' offre' + (L.length > 1 ? 's' : '') + '</small></h2><a href="' + (R[UNIV[k][1]] || R['/']) + '">Tout l’univers, sur devis →</a></div><div class="grid">' + L.map((p) => carte(p, n++)).join('') + '</div></section>'; }).join('');
  $('#unis').innerHTML = Object.keys(UNIV).map((k) => '<li><a href="' + (R[UNIV[k][1]] || R['/']) + '">' + esc(UNIV[k][0]) + '</a></li>').join('');
  vedette();
}

/* ---------- fiche produit ---------- */
let F = null; const S = { o: 0, m: 'tot', g: ['g_tr', 'g_te', 'g_cu'], ph: 0 };
function statique() {
  const u = UNIV[F.u];
  $('#ar-u').textContent = u[0]; $('#ar-u').href = R[u[1]] || R['/'];
  $('#ar-n').textContent = F.nom; $('#cat').textContent = F.cat + ' · ' + u[0]; $('#nom').textContent = F.nom; $('#sous').textContent = F.sous;
  $('.vendu').lastChild.textContent = F.service ? 'Un service PaxSolutio, Escaudain (Nord)' : 'Vendu et livré par PaxSolutio (Escaudain, Nord)';
  $('#stock').innerHTML = mark(F.stock); $('#badge').textContent = F.badge; $('#leg').innerHTML = mark(F.leg || 'Photo non contractuelle.');
  $('#cle').innerHTML = F.cle.map(([v, l]) => '<div><b>' + esc(v) + '</b><span>' + esc(l) + '</span></div>').join('');
  const rz = [['lock', 'Paiement sécurisé', 'Par PayPal ou Airwallex : vos données bancaires ne passent pas par nous.'], F.rz2, ['bou', 'Prix net', 'TVA non applicable : le prix affiché est le prix payé.'], F.rz4];
  $('#rz').innerHTML = rz.map(([k, b, p]) => '<li><span class="ic">' + SV(ICO[k]) + '</span><span><b>' + esc(b) + '</b>' + esc(p) + '</span></li>').join('');
  const solde = F.offres.some((o) => o.ac !== 0);
  const et = F.service ? [['Vous payez', 'L’étude, en une fois. Vous recevez la confirmation.', 'Aujourd’hui'], ['Vous décrivez votre produit', 'Photos, quantités, budget : nous vous appelons pour préciser.', 'Sous 12 heures'], ['Nous cherchons les usines', 'Sélection, vérification et prix départ usine.', 'Pendant 7 jours'], ['Vous recevez la sélection', 'Remboursée si aucune usine n’est trouvée.', 'Sous 7 jours']]
    : [['Vous payez', solde ? 'Le total, ou l’acompte quand il est prévu. Vous recevez la confirmation.' : 'En une fois. Vous recevez la confirmation de commande.', 'Aujourd’hui'], ['On prépare votre commande', 'Contrôle et préparation. On vous appelle pour fixer le jour de livraison.', F.dispo.replace(/^[^·]*·\s*/, '')], ['Livraison', F.offres.some((o) => o.mes) ? 'Livrée, mise en route et prise en main devant vous.' : 'Livrée chez vous, contrôlée devant vous.', 'Chez vous ou sur le chantier'], [solde ? 'Solde et facture' : 'Facture', solde ? 'Avec un acompte, le solde est réglé après contrôle. Facture à votre nom.' : 'Facture à votre nom, avec la garantie.', solde ? 'Après contrôle' : 'À la livraison']];
  $('#eta').innerHTML = et.map(([b, p, q]) => '<li><b>' + esc(b) + '</b><p>' + esc(p) + '</p><span class="q">' + mark(q) + '</span></li>').join('');
  $('#tab').innerHTML = F.carac.map(([n, v]) => '<tr><th scope="row">' + esc(n) + '</th><td>' + mark(v) + '</td></tr>').join('');
  $('#opts').innerHTML = li(F.opts, 'ok'); $('#liv').innerHTML = li(F.liv, 'cam'); $('#gar').innerHTML = li(F.gar, 'bou'); $('#moy').innerHTML = li(MOY, 'pay');
  $('#faq').innerHTML = (F.faq || []).concat(FAQ).map(([q, r]) => '<details><summary>' + esc(q) + '</summary><p>' + esc(r) + '</p></details>').join('');
  $('#dv-o').innerHTML = F.offres.map((o) => '<option>' + esc(F.nom + ' · ' + o.n) + '</option>').join('') + '<option>Autre produit</option>';
  $('#devis').classList.remove('envoye');
  prepare3D(); prepareLivr();
}
function rendu() {
  const o = F.offres[S.o], ac = o.ac, acOk = ac > 0, m = acOk ? S.m : 'tot', du = m === 'ac' ? o.p * ac / 100 : o.p, sol = o.p - du;
  const phI = o.ph != null && S.ph === -1 ? o.ph : Math.max(0, Math.min(S.ph, F.photos.length - 1));
  const ph = F.photos[phI], cover = /\.jpg$|f_(capsule|lisiere|apple|byd)/.test(ph[0]), reel = /\/l_/.test(ph[0]) && !/rendu/.test(ph[0]);
  $('#vue').src = ph[0]; $('#vue').alt = ph[1]; $('#vue').style.objectFit = cover ? 'cover' : reel ? 'contain' : ''; $('#vue').style.padding = cover || reel ? '0' : '';
  $('.vue').classList.toggle('ph_', reel); $('.vue').style.setProperty('--bgi', reel ? 'url("' + ph[0] + '")' : 'none');
  $('#mini').innerHTML = F.photos.length > 1 ? F.photos.map((p, i) => '<button type="button"' + (/\/l_|\.jpg$|f_/.test(p[0]) ? ' class="p_"' : '') + ' aria-pressed="' + (i === phI) + '" aria-label="Photo ' + (i + 1) + '" data-ph="' + i + '"><img src="' + p[0] + '" alt=""></button>').join('') : '';
  $('#offres').innerHTML = F.offres.map((x, i) => '<button type="button" role="radio" class="op" aria-checked="' + (i === S.o) + '" data-o="' + i + '"><span class="rd"></span><b>' + esc(x.n) + (x.tag ? '<span class="tag">' + esc(x.tag) + '</span>' : '') + '</b><span class="p">' + (x.apartir ? '<small style="font:500 12px Inter;color:var(--mut)">dès </small>' : '') + eur(x.p) + '</span><small>' + mark(x.d) + '</small><ul>' + (x.inc || []).map((t) => '<li>' + SV(ICO.ok, 3) + esc(t) + '</li>').join('') + '</ul></button>').join('');
  $('#t-off').textContent = F.offres.length > 1 ? 'Choisissez votre offre' : 'Votre offre';
  const ng = o.godets || 0; $('#b-god').hidden = !ng; $('#n-pay').textContent = ng ? '3' : '2';
  $('#god').innerHTML = GODETS.map(([k, n, d]) => { const on = S.g.includes(k); return '<button type="button" aria-pressed="' + on + '" data-g="' + k + '"' + (!on && S.g.length >= ng ? ' disabled' : '') + '><img src="/site/fiche/img/' + k + '.webp" alt="" loading="lazy" decoding="async"><b>' + esc(n) + '</b><span>' + esc(d) + '</span></button>'; }).join('');
  $('#god-n').textContent = S.g.length + ' / ' + ng;
  $('#modes').innerHTML = '<button type="button" role="radio" class="md" aria-checked="' + (m === 'tot') + '" data-m="tot"><span class="mt">' + (ac === 0 ? 'Paiement intégral' : 'Tout payer') + '</span><span class="mv">' + eur(o.p) + '</span><span class="ms">En une fois, aujourd’hui</span></button>' +
    (acOk ? '<button type="button" role="radio" class="md" aria-checked="' + (m === 'ac') + '" data-m="ac"><span class="mt">Acompte de ' + ac + ' %</span><span class="mv">' + eur(o.p * ac / 100) + '</span><span class="ms">Le solde après contrôle</span></button>'
      : ac === 0 ? '<div class="md off"><span class="mt">Pas d’acompte</span><span class="ms">Cette offre se règle en une fois.</span></div>'
        : '<div class="md off"><span class="mt">Acompte</span><span class="ms"><span class="tr">[à compléter dans l’admin]</span></span></div>');
  $('#split').innerHTML = m === 'ac' ? '<div style="flex:' + ac + '"><div class="sb"></div><p><b>' + eur(du) + '</b>Aujourd’hui</p></div><div style="flex:' + (100 - ac) + '"><div class="sb r"></div><p><b>' + eur(sol) + '</b>Après contrôle</p></div>' : '';
  $('#split').style.display = m === 'ac' ? '' : 'none';
  $('#bp').textContent = eur(o.p); $('#bstock').innerHTML = mark(F.stock);
  const L = [[o.n, eur(o.p)]];
  if (ng) L.push([S.g.length ? 'Godets : ' + S.g.map((k) => GODETS.find((x) => x[0] === k)[1].toLowerCase()).join(', ') : '3 godets', 'Inclus']);
  (o.inc || []).filter((t) => /Livraison offerte|Livré et monté/.test(t)).forEach((t) => L.push([t.replace(/ offerte/, ''), 'Offerte']));
  if (o.mes) L.push(['Mise en route et prise en main', 'Incluse']);
  if (m === 'ac') L.push(['Solde après contrôle', eur(sol)]);
  $('#recap').innerHTML = L.map(([a, b]) => '<div><dt>' + esc(a) + '</dt><dd' + (/Offerte|Inclus/.test(b) ? ' class="of"' : '') + '>' + esc(b) + '</dd></div>').join('');
  const pret = !ng || S.g.length === ng;
  $('#payer-t').textContent = pret ? (m === 'ac' ? 'Payer l’acompte de ' + eur(du) : 'Payer ' + eur(du)) : 'Choisissez encore ' + (ng - S.g.length) + ' godet' + (ng - S.g.length > 1 ? 's' : '');
  $('#payer').disabled = !pret;
  const gods = ng ? ', godets : ' + S.g.map((k) => GODETS.find((x) => x[0] === k)[1].toLowerCase()).join(', ') : '';
  $('#wa').href = WA + encodeURIComponent('Bonjour, je souhaite commander : ' + F.nom + ', ' + o.n + ' (' + eur(o.p) + ')' + gods + '.');
  $('#bar-p').textContent = eur(o.p); $('#bar-s').textContent = o.n + (acOk ? ' · acompte ' + ac + ' %' : ac === 0 ? ' · paiement en une fois' : '');
  window.__pxFicheOffre = S.o; dispatchEvent(new CustomEvent('px-fiche', { detail: { o: S.o } }));
}


/* ---------- vue 3D et livraisons ---------- */
let MV = null, M3 = null, A3 = { p: 0, d: 0, raf: 0 };
const IC3 = SV('<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>');
function chargeMV() {
  if (MV) return MV;
  self.ModelViewerElement = { dracoDecoderLocation: location.origin + '/site/fiche/3d/draco/', ktx2TranscoderLocation: location.origin + '/site/fiche/3d/basis/' };
  MV = import('/site/fiche/3d/model-viewer.min.js');
  return MV;
}
function hsTexte(i) {
  const d = V3D[F.id], h = d.hs[i];
  document.querySelectorAll('#hsl button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  document.querySelectorAll('#stage .hs').forEach((b, k) => b.classList.toggle('on', k === i));
  const old = $('#stage .bulle'); old && old.remove();
  if (i < 0) return;
  const p = document.createElement('div'); p.className = 'bulle'; p.setAttribute('role', 'status');
  p.innerHTML = '<button type="button" class="x" aria-label="Fermer">×</button><b>' + (i + 1) + '. ' + esc(h[0]) + '</b><p>' + esc(h[1]) + '</p>';
  p.querySelector('.x').onclick = () => hsTexte(-1);
  $('#stage').append(p);
}
function monte3D() {
  const d = V3D[F.id];
  chargeMV().then(() => {
    if (M3 !== F.id) return;
    const m = document.createElement('model-viewer');
    m.setAttribute('src', d.src); m.setAttribute('alt', d.alt); m.setAttribute('camera-controls', ''); m.setAttribute('touch-action', 'pan-y');
    m.setAttribute('shadow-intensity', '1'); m.setAttribute('shadow-softness', '0.8'); m.setAttribute('exposure', '1.05'); m.setAttribute('tone-mapping', 'neutral');
    m.setAttribute('interaction-prompt', 'none'); m.setAttribute('camera-orbit', '-40deg 75deg auto'); m.setAttribute('poster', d.poster);
    if (!RM && !d.anim) { m.setAttribute('auto-rotate', ''); m.setAttribute('auto-rotate-delay', '1500'); m.setAttribute('rotation-per-second', '14deg'); }
    m.innerHTML = d.hs.map((h, i) => '<button type="button" class="hs" slot="hotspot-' + i + '" data-position="' + h[2] + '" data-normal="' + h[3] + '" data-visibility-attribute="visible" aria-label="' + esc(h[0]) + '" data-hs="' + i + '">' + (i + 1) + '</button>').join('');
    m.addEventListener('load', () => { if (d.anim) { m.animationName = d.anim.clip; m.pause(); m.currentTime = 0; A3.d = m.duration || 0; A3.p = 0; majAnim(); } });
    $('#stage .pst') && $('#stage .pst').remove(); $('#stage .ld') && $('#stage .ld').remove(); $('#stage').insertAdjacentHTML('afterbegin', '<span class="aide3">Glissez pour tourner</span>'); $('#stage').prepend(m);
  }).catch(() => { $('#stage .ld') && ($('#stage .ld').textContent = 'Vue 3D indisponible sur cet appareil'); });
}
function majAnim() {
  const d = V3D[F.id]; if (!d || !d.anim) return;
  const r = $('#a3r'), b = $('#a3b'); if (!r) return;
  r.value = Math.round(A3.p * 100); b.textContent = A3.p > .5 ? d.anim.ar : d.anim.av;
  document.querySelectorAll('#stage .hs').forEach((x) => { x.hidden = A3.p > .02; });
}
function poseAnim(p) { A3.p = p; const m = $('#stage model-viewer'); if (m && A3.d) m.currentTime = p * A3.d; majAnim(); }
function joue(cible) {
  cancelAnimationFrame(A3.raf); hsTexte(-1);
  if (RM || !A3.d) { poseAnim(cible); return; }
  const de = A3.p, ms = Math.abs(cible - de) * A3.d * 1000, t0 = performance.now();
  const pas = (t) => { const u = ms ? Math.min(1, (t - t0) / ms) : 1; poseAnim(de + (cible - de) * u); if (u < 1) A3.raf = requestAnimationFrame(pas); };
  A3.raf = requestAnimationFrame(pas);
}
function prepare3D() {
  const d = V3D[F.id], sec = $('#vue-3d');
  sec.hidden = !d; $('#go3d').hidden = !d; document.querySelector('[data-n3]').hidden = !d;
  M3 = null; cancelAnimationFrame(A3.raf);
  if (!d) return;
  $('#t-3d').textContent = d.titre || 'Faites-la tourner';
  $('#in-3d').textContent = 'Glissez pour tourner, pincez ou faites défiler pour zoomer. Touchez les pastilles numérotées pour le détail de chaque élément.' + (d.anim ? ' Lancez l’animation pour voir le repliage.' : '');
  $('#hsl').innerHTML = d.hs.map((h, i) => '<li><button type="button" aria-pressed="false" data-hs="' + i + '"><span class="n">' + (i + 1) + '</span>' + esc(h[0]) + '</button></li>').join('');
  $('#note3').textContent = d.note || 'Modèle 3D indicatif : formes et proportions peuvent différer légèrement de la machine livrée.';
  $('#stage').innerHTML = '<img class="pst" src="' + d.poster + '" alt="' + esc(d.alt) + '"><button type="button" class="ld" id="ld3">' + IC3 + 'Faire tourner en 3D</button>';
  const a = $('#anim'); a.hidden = !d.anim;
  a.innerHTML = d.anim ? '<button type="button" class="b" id="a3b">' + esc(d.anim.av) + '</button><label>' + esc(d.anim.de) + '<input type="range" id="a3r" min="0" max="100" value="0" aria-label="Avancement du repliage">' + esc(d.anim.a) + '</label>' : '';
  const go = () => { if (M3 === F.id) return; M3 = F.id; monte3D(); };
  $('#ld3').onclick = go;
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); if (!$('#vue-3d').hidden) go(); } }, { rootMargin: '300px' }); io.observe(sec); }
}
function prepareLivr() {
  const L = LIVR[F.id], sec = $('#livraisons');
  sec.hidden = !L; document.querySelector('[data-nl]').hidden = !L;
  if (!L) return;
  $('#t-lv').textContent = F.u === 'engins' ? 'Nos livraisons' : 'Nos livraisons et installations';
  const tp = { v: SV('<path d="M7 5l12 7-12 7z"/>') + 'Vidéo', r: IC3 + 'Rendu 3D' };
  $('#lv').innerHTML = L.map(([t, src, po, cap, dt]) => '<figure><div class="lm' + (t === 'r' ? ' r' : '') + '">' +
    (t === 'v' ? '<video muted loop playsinline preload="none" poster="' + po + '" data-src="' + src + '"' + (RM ? ' controls' : '') + ' aria-label="' + esc(cap) + '"></video>' : '<img src="' + src + '" alt="' + esc(cap) + '" loading="lazy" decoding="async">') +
    (tp[t] ? '<span class="tp">' + tp[t] + '</span>' : '') + '</div><figcaption>' + esc(cap) + (dt ? '<span>' + esc(dt) + '</span>' : '') + '</figcaption></figure>').join('');
  $('#lv').scrollLeft = 0;
  if (!RM && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .5 });
    document.querySelectorAll('#lv video').forEach((v) => io.observe(v));
  } else document.querySelectorAll('#lv video').forEach((v) => { v.src = v.dataset.src; });
}
document.addEventListener('click', (e) => {
  const h = e.target.closest('#fiche [data-hs]'); if (h) { const i = +h.dataset.hs, on = h.getAttribute('aria-pressed') === 'true' || h.classList.contains('on'); if (V3D[F.id].anim && A3.p > .02) joue(0); if (M3 !== F.id) { M3 = F.id; monte3D(); } hsTexte(on ? -1 : i); return; }
  if (e.target.closest('#a3b')) { joue(A3.p > .5 ? 0 : 1); return; }
  const n = e.target.closest('[data-lv]'); if (n) { const lv = $('#lv'); lv.scrollBy({ left: +n.dataset.lv * lv.clientWidth * .8, behavior: RM ? 'auto' : 'smooth' }); }
});
document.addEventListener('input', (e) => { if (e.target.id === 'a3r') { cancelAnimationFrame(A3.raf); hsTexte(-1); poseAnim(e.target.value / 100); } });

/* ---------- navigation ---------- */
function route() {
  const L = window.__FICHES_PRIX;
  if (L && document.getElementById('grid')) {
    PRODUITS.forEach((p) => (L[p.id] || []).forEach((q, i) => { const o = p.offres[i]; if (!q || !o) return; if (q.p != null) o.p = q.p; if ('ac' in q) o.ac = q.ac; }));
    offres();
    const mu = location.hash.match(/u=([\w-]+)/), bu = mu && document.querySelector('[data-f="' + mu[1] + '"]');
    if (bu) { bu.click(); setTimeout(() => document.getElementById('v-offres').scrollIntoView(), 60); }
    return;
  }
  const X = window.__FICHE || {}, p = PRODUITS.find((x) => x.id === X.id); if (!p) return;
  (X.prix || []).forEach((q, i) => { const o = p.offres[i]; if (!q || !o) return; if (q.p != null) o.p = q.p; if ('ac' in q) o.ac = q.ac; });
  F = p; Object.assign(S, { o: 0, m: 'tot', g: ['g_tr', 'g_te', 'g_cu'], ph: -1 }); statique();
  const v = X.v || 0; if (v < p.offres.length) { S.o = v; if (p.offres[v].ph != null) S.ph = p.offres[v].ph; }
  document.querySelector('.bar').hidden = false; rendu();
}


document.addEventListener('click', (e) => {
  const f = e.target.closest('[data-f]'); if (f) { O.f = f.dataset.f; offres(); return; }
  const t = e.target.closest('#fiche [data-o],#fiche [data-m],#fiche [data-g],#fiche [data-ph]'); if (!t) return;
  if (t.dataset.o) { S.o = +t.dataset.o; if (F.offres[S.o].ph != null) S.ph = F.offres[S.o].ph; }
  if (t.dataset.m) S.m = t.dataset.m;
  if (t.dataset.ph) S.ph = +t.dataset.ph;
  if (t.dataset.g) { const k = t.dataset.g; S.g = S.g.includes(k) ? S.g.filter((x) => x !== k) : S.g.concat(k); }
  rendu();
  const k = Object.keys(t.dataset)[0], n = document.querySelector('#fiche [data-' + k + '="' + t.dataset[k] + '"]'); n && n.focus();
});
document.addEventListener('keydown', (e) => {
  const t = e.target.closest('[role=radio]'); if (!t || !['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const all = [...t.parentNode.querySelectorAll('button[role=radio]')], i = all.indexOf(t), n = all[(i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
  e.preventDefault(); n.click();
});
$('#fdv') && $('#fdv').addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target, err = $('#dv-err'), bt = f.querySelector('button'), X = window.__FICHE || {}, o = F.offres[S.o];
  const mail = (f.e.value || '').trim();
  if (!f.n.value.trim()) return (err.textContent = 'Indiquez votre nom.', f.n.focus());
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) return (err.textContent = 'Indiquez votre e-mail : nous vous y envoyons le devis.', f.e.focus());
  const al = f.al && f.al.checked;
  const body = { type: 'sourcing', name: f.n.value.trim(), email: mail, phone: f.t.value.trim() || undefined,
    message: ['Demande de devis : ' + f.o.value, f.m.value.trim()].filter(Boolean).join('\n'), sourcePage: location.pathname, website: f.hp.value || undefined,
    payload: { requestType: 'offer_quote', formulaire: 'Devis fiche produit', offerId: (X.ids || [])[S.o] || null, offerTitle: F.nom + ' · ' + o.n,
      offerSlug: (X.slugs || [])[S.o] || F.id, displayedPrice: o.p, demande: f.o.value,
      godets: o.godets ? S.g.map((k) => GODETS.find((x) => x[0] === k)[1]).join(', ') : undefined,
      consentementAlertes: al ? 'Oui (case cochée sur le site)' : 'Non', ...(al ? { dateConsentement: new Date().toISOString() } : {}) } };
  err.textContent = ''; bt.disabled = true;
  const go = window.__pxSubmitLead ? window.__pxSubmitLead(body) : fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((r) => r.json().catch(() => ({})).then((x) => { if (!r.ok || x.success === false) throw new Error('x'); return x; }));
  Promise.resolve(go).then(() => { $('#devis').classList.add('envoye'); }).catch(() => { err.textContent = 'L’envoi n’a pas abouti. Réessayez, ou appelez-nous au 07 43 57 42 34.'; }).finally(() => { bt.disabled = false; });
});
/* liens internes de la fiche : défilement sans changer d'adresse */
document.addEventListener('click', (e) => {
  const a = e.target.closest('#fiche a[href^="#"]:not([href^="#p="]):not([href="#offres"]), .bar a[href^="#"]'); if (!a) return;
  const t = document.querySelector(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });
});
const liens = [...document.querySelectorAll('.nav2 a')];
const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) liens.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
liens.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); s && io.observe(s); });
route();
