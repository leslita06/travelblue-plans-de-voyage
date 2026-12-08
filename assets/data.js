// Travel Blue · plans de voyage · données des dossiers
window.TB = (function () {
  var WA = '2250713031153';

  /* ---------- Mme Touré : plan initial ---------- */
  var JOURS = [
    { id: 'j14', jour: 'Lun.', date: '14', mois: 'déc.', titre: 'Départ d\u2019Abidjan', items: [
      { h: '21:00', i: 'car', t: 'Départ pour l\u2019aéroport', s: 'Domicile → aéroport Félix-Houphouët-Boigny · trajet par vos soins' },
      { h: '21:35', i: 'luggage', t: 'Enregistrement Air France', s: 'Comptoir premium economy · 2 bagages de 23 kg en soute' },
      { h: '23:35', i: 'plane-takeoff', t: 'AF 703 · Abidjan → Paris-CDG', s: 'Premium economy · siège 22C, couloir · repas végétarien', k: 'vol', tags: ['Billet émis', 'Flying Blue'] }
    ] },
    { id: 'j15', jour: 'Mar.', date: '15', mois: 'déc.', titre: 'Arrivée et réunion client', items: [
      { h: '07:10', i: 'plane-landing', t: 'Arrivée à Paris-Charles de Gaulle', s: 'Terminal 2 · heure de Paris, 1 h d\u2019avance sur Abidjan' },
      { h: '07:40', i: 'car', t: 'Chauffeur Travel Blue', s: 'Accueil en zone arrivées, panneau à votre nom · 45 à 75 min jusqu\u2019à La Défense selon le trafic', k: 'trf' },
      { h: '08:30', i: 'hotel', t: 'Novotel Paris La Défense Esplanade', s: 'Chambre réservée dès le 14 : disponible à votre arrivée · étage élevé, non-fumeur', k: 'hot', tags: ['ALL Accor'] },
      { h: '09:00', i: 'briefcase', t: 'Réunion client', s: 'La Défense · à quelques minutes à pied de l\u2019hôtel', k: 'rdv' }
    ] },
    { id: 'j16', jour: 'Mer.', date: '16', mois: 'déc.', titre: 'Atelier de travail', items: [
      { h: '09:30', i: 'presentation', t: 'Atelier de travail avec le client', s: 'La Défense · jusqu\u2019à 17 h', k: 'rdv' },
      { h: '19:30', i: 'utensils', t: 'Soirée libre', s: 'Restaurant de l\u2019hôtel ouvert le soir, repas végétarien signalé' }
    ] },
    { id: 'j17', jour: 'Jeu.', date: '17', mois: 'déc.', titre: 'Restitution', items: [
      { h: '10:00', i: 'briefcase', t: 'Restitution des travaux', s: 'La Défense · après-midi libre', k: 'rdv' },
      { h: '18:00', i: 'message-circle', t: 'Rappel WhatsApp avant le retour', s: 'Heure du chauffeur et carte d\u2019embarquement dès l\u2019ouverture de l\u2019enregistrement' }
    ] },
    { id: 'j18', jour: 'Ven.', date: '18', mois: 'déc.', titre: 'Retour à Abidjan', items: [
      { h: '10:00', i: 'door-open', t: 'Départ de l\u2019hôtel', s: 'Novotel Paris La Défense Esplanade · bagagerie si besoin' },
      { h: '10:30', i: 'car', t: 'Chauffeur vers Roissy-CDG', s: 'Prise en charge devant l\u2019hôtel', k: 'trf' },
      { h: '11:45', i: 'luggage', t: 'Enregistrement Air France', s: 'Terminal 2 · comptoir premium economy' },
      { h: '13:55', i: 'plane-takeoff', t: 'AF 702 · Paris-CDG → Abidjan', s: 'Premium economy · siège 22C, couloir · repas végétarien', k: 'vol', tags: ['Billet émis', 'Flying Blue'] },
      { h: '18:35', i: 'plane-landing', t: 'Arrivée à Abidjan', s: 'Aéroport Félix-Houphouët-Boigny · heure d\u2019Abidjan' }
    ] }
  ];

  /* ---------- Mme Touré : plan mis à jour le 18/12 ---------- */
  var MAJ = JSON.parse(JSON.stringify(JOURS));
  MAJ[4] = { id: 'j18', jour: 'Ven.', date: '18', mois: 'déc.', titre: 'Journée de plus à Paris', chg: 1, items: [
    { h: '08:10', i: 'triangle-alert', t: 'Air France annonce 6 h de retard sur l\u2019AF 702', s: 'Départ estimé 19 h 55, arrivée à Abidjan vers 0 h 35 · vous êtes prévenue avant de quitter l\u2019hôtel', k: 'alr', c: 'new' },
    { h: '08:24', i: 'refresh-cw', t: 'Retour déplacé au samedi 19/12', s: 'Votre choix sur WhatsApp : ne pas arriver en pleine nuit', c: 'new' },
    { h: '\u2014', i: 'hotel', t: 'Novotel Paris La Défense Esplanade, une nuit de plus', s: 'Nuit du 18 au 19/12 · 165 € TTC, soit 108 233 FCFA TTC', k: 'hot', c: 'new', tags: ['ALL Accor'] },
    { h: '10:30', i: 'car', t: 'Chauffeur vers Roissy-CDG', s: 'Déplacé au samedi 19/12, même heure', k: 'trf', c: 'del' },
    { h: '13:55', i: 'plane-takeoff', t: 'AF 702 du vendredi', s: 'Remplacé par l\u2019AF 702 du samedi 19/12', k: 'vol', c: 'del' }
  ] };
  MAJ.push({ id: 'j19', jour: 'Sam.', date: '19', mois: 'déc.', titre: 'Retour à Abidjan', chg: 1, items: [
    { h: '10:00', i: 'door-open', t: 'Départ de l\u2019hôtel', s: 'Novotel Paris La Défense Esplanade', c: 'mod', avant: 'ven. 18/12' },
    { h: '10:30', i: 'car', t: 'Chauffeur vers Roissy-CDG', s: 'Prise en charge devant l\u2019hôtel', k: 'trf', c: 'mod', avant: 'ven. 18/12' },
    { h: '11:45', i: 'luggage', t: 'Enregistrement Air France', s: 'Terminal 2 · comptoir premium economy', c: 'mod', avant: 'ven. 18/12' },
    { h: '13:55', i: 'plane-takeoff', t: 'AF 702 · Paris-CDG → Abidjan', s: 'Premium economy · siège 22C, couloir · repas végétarien reporté', k: 'vol', c: 'mod', avant: 'ven. 18/12', tags: ['Confirmé', 'Flying Blue'] },
    { h: '18:35', i: 'plane-landing', t: 'Arrivée à Abidjan', s: 'Aéroport Félix-Houphouët-Boigny', c: 'mod', avant: 'ven. 18/12' }
  ] });

  var COUTS = [
    { l: 'Billet Air France AF 703 / AF 702, premium economy', m: 1285000 },
    { l: 'Novotel Paris La Défense Esplanade, 4 nuits à 165 € TTC', m: 432900 },
    { l: 'Transferts Roissy-CDG ↔ La Défense', m: 65000 },
    { l: 'Frais de service Travel Blue', m: 35000 }
  ];
  var COUTS_MAJ = COUTS.concat([{ l: 'Nuit du 18 au 19/12, Novotel, 165 € TTC', m: 108233, c: 'new' }]);

  var PREFS = [
    { i: 'armchair', t: 'Siège couloir, à l\u2019avant', s: 'Siège 22C sur l\u2019aller et le retour, premières rangées de la cabine premium economy' },
    { i: 'map-pin', t: 'Hôtel près des rendez-vous', s: 'Novotel Paris La Défense Esplanade, au pied de la station Esplanade de La Défense : les réunions se font à pied' },
    { i: 'utensils', t: 'Repas végétarien', s: 'Code VGML transmis à Air France sur les deux vols, signalé au restaurant de l\u2019hôtel' },
    { i: 'award', t: 'Cartes de fidélité', s: 'Flying Blue •••• 4821 sur les deux vols · ALL Accor •••• 7730 sur le séjour' },
    { i: 'shield-check', t: 'Politique voyage respectée', s: 'Premium economy hors politique sous 7 h de vol : écart validé par Lagune Énergie Conseil le 7/12' }
  ];

  var CHECK = [
    { k: 'pass', i: 'book-user', t: 'Passeport', s: 'Valable au moins 3 mois après la sortie de l\u2019espace Schengen et délivré il y a moins de 10 ans', ok: 1 },
    { k: 'visa', i: 'stamp', t: 'Visa Schengen court séjour', s: 'Dossier préparé par Travel Blue, rendez-vous TLScontact Abidjan le mar. 8/12 à 9 h · votre travel manager suit le retour du passeport' },
    { k: 'assu', i: 'shield-check', t: 'Assurance voyage', s: 'Incluse au dossier, couverture d\u2019au moins 30 000 € exigée pour le visa · attestation reçue sur WhatsApp', ok: 1 },
    { k: 'mis', i: 'file-text', t: 'Ordre de mission', s: 'Signé par Lagune Énergie Conseil, joint au dossier de visa', ok: 1 },
    { k: 'vac', i: 'syringe', t: 'Carnet de vaccination fièvre jaune', s: 'Demandé au retour à l\u2019aéroport d\u2019Abidjan' },
    { k: 'vet', i: 'snowflake', t: 'Manteau, écharpe, parapluie', s: 'Décembre à Paris : 3,8 à 8 °C en moyenne, une journée de pluie sur trois' },
    { k: 'pri', i: 'plug', t: 'Pas d\u2019adaptateur', s: 'Mêmes prises qu\u2019à Abidjan (types C et E)' }
  ];

  var CLIMAT = {
    src: 'Météo-France, fiche climatologique Paris-Montsouris, statistiques 1991-2020',
    url: 'https://donneespubliques.meteofrance.fr/FichesClim/FICHECLIM_75114001.pdf',
    vals: [
      { i: 'thermometer', v: '8,0 °C', l: 'maximale moyenne' },
      { i: 'snowflake', v: '3,8 °C', l: 'minimale moyenne' },
      { i: 'umbrella', v: '62 mm', l: 'de pluie, sur 11 jours' },
      { i: 'sun', v: '57 h', l: 'de soleil dans le mois' }
    ],
    note: 'Moyennes de décembre sur 30 ans, pas une prévision. En moyenne 5 jours de gel dans le mois. La météo du jour arrive sur WhatsApp la veille du départ.'
  };

  var CONTACTS = [
    { i: 'headset', t: 'Assistance Travel Blue 24/7', s: 'WhatsApp et appel · votre travel manager', n: '+225 07 13 03 11 53', href: 'https://wa.me/' + WA, wa: 1 },
    { i: 'siren', t: 'Urgences en Europe', s: 'Police, pompiers, secours', n: '112', href: 'tel:112' },
    { i: 'heart-pulse', t: 'SAMU', s: 'Urgence médicale en France', n: '15', href: 'tel:15' },
    { i: 'landmark', t: 'Ambassade de Côte d\u2019Ivoire en France', s: '102, avenue Raymond Poincaré, 75116 Paris', n: '+33 1 53 64 62 62', href: 'tel:+33153646262' },
    { i: 'hotel', t: 'Novotel Paris La Défense Esplanade', s: '2, boulevard de Neuilly, 92400 Courbevoie', n: '+33 1 41 45 23 23', href: 'tel:+33141452323' }
  ];

  /* ---------- séminaire d'Assinie ---------- */
  var PROG = [
    { id: 's21', jour: 'Jeu.', date: '21', mois: 'janv.', titre: 'Arrivée et bilan 2026', items: [
      { h: '06:45', i: 'bus', t: 'Navettes N1 et N2 au départ d\u2019Abidjan', s: 'Plateau 6 h 45 · Cocody Riviera 3 7 h 00 · environ 2 h à 2 h 30 de route', k: 'trf' },
      { h: '09:15', i: 'key-round', t: 'Accueil au Coucoué Lodge', s: 'Remise des clés, café d\u2019accueil face à la lagune Aby' },
      { h: '10:00', i: 'presentation', t: 'Plénière · bilan 2026', s: 'Salle du Lodge by Coucoué, 60 places assises', k: 'rdv' },
      { h: '13:00', i: 'utensils', t: 'Déjeuner', s: 'Restaurant sur le ponton' },
      { h: '14:30', i: 'users', t: 'Ateliers A, B et C', s: 'Navette N3 arrivée vers 14 h 45 pour 3 participants', k: 'rdv' },
      { h: '20:00', i: 'moon', t: 'Dîner', s: 'Restaurant sur le ponton' }
    ] },
    { id: 's22', jour: 'Ven.', date: '22', mois: 'janv.', titre: 'Stratégie 2027', items: [
      { h: '08:30', i: 'presentation', t: 'Plénière · stratégie 2027', s: 'Salle du Lodge by Coucoué', k: 'rdv' },
      { h: '10:45', i: 'users', t: 'Ateliers, deuxième session', s: 'Mêmes groupes que la veille', k: 'rdv' },
      { h: '13:00', i: 'utensils', t: 'Déjeuner', s: 'Restaurant sur le ponton' },
      { h: '15:30', i: 'sailboat', t: 'Balade en pinasse sur la lagune', s: 'Deux départs, 15 h 30 et 16 h 30' },
      { h: '20:00', i: 'star', t: 'Dîner de séminaire', s: 'Soirée de l\u2019équipe' }
    ] },
    { id: 's23', jour: 'Sam.', date: '23', mois: 'janv.', titre: 'Feuille de route et retour', items: [
      { h: '09:00', i: 'list-checks', t: 'Restitution des ateliers et feuille de route', s: 'Salle du Lodge by Coucoué', k: 'rdv' },
      { h: '12:00', i: 'door-open', t: 'Libération des chambres', s: 'Bagages gardés jusqu\u2019au départ' },
      { h: '12:30', i: 'utensils', t: 'Déjeuner de clôture', s: 'Restaurant sur le ponton' },
      { h: '15:00', i: 'bus', t: 'Navettes R1 et R2 vers Abidjan', s: 'Arrivée vers 17 h 15 au Plateau et 17 h à Cocody Riviera 3', k: 'trf' }
    ] }
  ];

  var NAV = {
    N1: { t: 'N1', sens: 'Aller', d: 'Jeu. 21/01', h: '06:45', de: 'Plateau, siège Lagune Énergie Conseil', a: 'Coucoué Lodge vers 9 h 15', v: 'Minicar 18 places' },
    N2: { t: 'N2', sens: 'Aller', d: 'Jeu. 21/01', h: '07:00', de: 'Cocody Riviera 3', a: 'Coucoué Lodge vers 9 h 15', v: 'Minicar 18 places' },
    N3: { t: 'N3', sens: 'Aller', d: 'Jeu. 21/01', h: '12:30', de: 'Plateau, siège Lagune Énergie Conseil', a: 'Coucoué Lodge vers 14 h 45', v: 'Minibus 8 places' },
    R1: { t: 'R1', sens: 'Retour', d: 'Sam. 23/01', h: '15:00', de: 'Coucoué Lodge', a: 'Plateau vers 17 h 15', v: 'Minicar 18 places' },
    R2: { t: 'R2', sens: 'Retour', d: 'Sam. 23/01', h: '15:00', de: 'Coucoué Lodge', a: 'Cocody Riviera 3 vers 17 h', v: 'Minicar 18 places' }
  };

  var AT = { A: 'Efficacité énergétique industrielle', B: 'Solaire et mini-réseaux', C: 'Clients et offres 2027' };
  // nom, fonction, aller, retour, type de chambre, lot, partage, atelier, repas
  var P = [
    ['Koffi N\u2019Guessan', 'Directeur général', 'N1', 'R1', 'Chambre Lodge by Coucoué', 'L-01', '', 'C', 'Standard'],
    ['Mariam Koné', 'Directrice des opérations', 'N2', 'R2', 'Chambre Lodge by Coucoué', 'L-02', '', 'A', 'Standard'],
    ['Serge Yao Kouadio', 'Directeur technique', 'N2', 'R2', 'Chambre Lodge by Coucoué', 'L-03', '', 'B', 'Standard'],
    ['Fatou Diabaté', 'Directrice administrative et financière', 'N3', 'R1', 'Chambre Lodge by Coucoué', 'L-04', '', 'C', 'Sans porc'],
    ['Aïssata Touré', 'Consultante senior', 'N2', 'R2', 'Chambre Lodge by Coucoué', 'L-05', '', 'A', 'Végétarien'],
    ['Lamine Konaté', 'Responsable commercial', 'N3', 'R1', 'Chambre Lodge by Coucoué', 'L-06', '', 'C', 'Sans porc'],
    ['Jean-Marc Aka', 'Consultant senior', 'N1', 'R1', 'Chambre Coucoué', 'C-01', 'Didier Zadi', 'A', 'Standard'],
    ['Didier Zadi', 'Consultant', 'N1', 'R1', 'Chambre Coucoué', 'C-01', 'Jean-Marc Aka', 'B', 'Standard'],
    ['Christelle Gnagne', 'Chargée d\u2019études', 'N2', 'R2', 'Chambre Coucoué', 'C-02', 'Nadège Yapi', 'B', 'Standard'],
    ['Nadège Yapi', 'Cheffe de projet', 'N2', 'R2', 'Chambre Coucoué', 'C-02', 'Christelle Gnagne', 'A', 'Sans gluten'],
    ['Ibrahim Ouattara', 'Ingénieur énergie', 'N1', 'R1', 'Chambre Coucoué', 'C-03', 'Seydou Traoré', 'A', 'Sans porc'],
    ['Seydou Traoré', 'Ingénieur réseaux', 'N1', 'R1', 'Chambre Coucoué', 'C-03', 'Ibrahim Ouattara', 'B', 'Sans porc'],
    ['Linda Assi', 'Chargée de communication', 'N2', 'R2', 'Chambre Coucoué', 'C-04', 'Grâce Amani', 'C', 'Standard'],
    ['Grâce Amani', 'Chargée de clientèle', 'N2', 'R2', 'Chambre Coucoué', 'C-04', 'Linda Assi', 'C', 'Végétarien'],
    ['Affoué Kouassi', 'Consultante', 'N1', 'R1', 'Chambre Coucoué', 'C-05', '', 'B', 'Standard'],
    ['Mamadou Coulibaly', 'Ingénieur solaire', 'N1', 'R1', 'Chambre Coucoué', 'C-06', '', 'B', 'Sans porc'],
    ['Hervé Kouamé', 'Chef de projet', 'N2', 'R2', 'Chambre Coucoué', 'C-07', '', 'A', 'Standard'],
    ['Esther Ahoua', 'Responsable des ressources humaines', 'N1', 'R1', 'Chambre Coucoué', 'C-08', '', 'C', 'Standard'],
    ['Salimata Sangaré', 'Analyste', 'N1', 'R1', 'Chambre Coucoué', 'C-09', '', 'A', 'Sans porc'],
    ['Kadidja Fofana', 'Juriste', 'N3', 'R1', 'Chambre Coucoué', 'C-10', '', 'C', 'Sans porc'],
    ['Rokia Doumbia', 'Assistante de direction', 'N1', 'R1', 'Bungalow Coucoué', 'B-01', '', 'C', 'Sans porc'],
    ['Patrick Dago', 'Consultant', 'N2', 'R2', 'Bungalow Coucoué', 'B-02', '', 'A', 'Standard'],
    ['Arnaud Brou', 'Ingénieur', 'N1', 'R1', 'Bungalow Coucoué', 'B-03', '', 'B', 'Standard'],
    ['Bakary Cissé', 'Technicien principal', 'N1', 'R1', 'Bungalow Coucoué', 'B-04', '', 'B', 'Sans porc'],
    ['Sandrine Kacou', 'Comptable', 'N2', 'R2', 'Bungalow Coucoué', 'B-05', '', 'C', 'Standard'],
    ['Wilfried Kobenan', 'Analyste de données', 'N1', 'R1', 'Bungalow Coucoué', 'B-06', '', 'A', 'Standard'],
    ['Prisca Djédjé', 'Consultante', 'N2', 'R2', 'Bungalow Coucoué', 'B-07', '', 'B', 'Végétarien'],
    ['Oumar Diallo', 'Ingénieur', 'N1', 'R1', 'Bungalow Coucoué', 'B-08', '', 'A', 'Sans porc']
  ];
  function slug(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  var PART = P.map(function (r) {
    return { nom: r[0], fn: r[1], aller: r[2], retour: r[3], ch: r[4], lot: r[5], avec: r[6], at: r[7], repas: r[8], id: slug(r[0]) };
  });

  return { WA: WA, JOURS: JOURS, MAJ: MAJ, COUTS: COUTS, COUTS_MAJ: COUTS_MAJ, PREFS: PREFS, CHECK: CHECK, CLIMAT: CLIMAT,
    CONTACTS: CONTACTS, PROG: PROG, NAV: NAV, AT: AT, PART: PART };
})();
