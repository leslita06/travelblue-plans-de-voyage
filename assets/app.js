// Travel Blue · plans de voyage personnalisés
(function () {
  'use strict';
  var D = window.TB, I = window.ico;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var NB = '\u202f';
  function fcfa(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB) + '\u00a0FCFA TTC'; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function wa(txt) { return 'https://wa.me/' + D.WA + '?text=' + encodeURIComponent(txt); }
  function ini(n) { return n.split(/[\s\u2019-]+/).filter(function (p) { return /^[A-ZÀ-Ý]/.test(p); }).slice(0, 2).map(function (p) { return p[0]; }).join(''); }
  function icons(root) { $$('i[data-i]', root).forEach(function (n) { n.outerHTML = I(n.getAttribute('data-i'), n.getAttribute('class') || ''); }); }
  function card(titre, ic, corps, cls, extra) {
    return '<article class="card ' + (cls || '') + '"><h2 class="ch">' + I(ic) + '<span>' + titre + '</span>' + (extra || '') + '</h2>' + corps + '</article>';
  }

  var JN = { 'Lun.': 'Lundi', 'Mar.': 'Mardi', 'Mer.': 'Mercredi', 'Jeu.': 'Jeudi', 'Ven.': 'Vendredi', 'Sam.': 'Samedi', 'Dim.': 'Dimanche' };
  /* ================= frise ================= */
  function frise(jours, opts) {
    opts = opts || {};
    var chips = '<div class="days" role="list">' + jours.map(function (j) {
      return '<a role="listitem" href="#" data-go="' + (opts.pre || '') + j.id + '" class="' + (j.chg ? 'chg' : '') + '"><small>' + j.jour + '</small><b>' + j.date + '</b><small>' + j.mois + '</small></a>';
    }).join('') + '</div>';
    var tl = jours.map(function (j) {
      return '<div class="day' + (j.chg ? ' chg' : '') + '" id="' + (opts.pre || '') + j.id + '"><div class="day-h"><span class="dd"><b>' + j.date + '</b><small>' + j.mois + '</small></span><span><small>' + JN[j.jour] + '</small><b>' + j.titre + '</b></span>' + (j.chg ? '<em class="bdg">Modifié</em>' : '') + '</div><ol class="tl">' +
        j.items.map(function (it) {
          var b = it.c === 'new' ? '<em class="bdg new">Nouveau</em>' : it.c === 'mod' ? '<em class="bdg mod">Modifié</em>' : it.c === 'del' ? '<em class="bdg del">Remplacé</em>' : '';
          return '<li class="it ' + (it.k || '') + (it.c ? ' c-' + it.c : '') + '"><time>' + it.h + '</time><span class="ico">' + I(it.i) + '</span><div class="it-b"><div class="it-t"><b>' + it.t + '</b>' + b + '</div><p>' + it.s + '</p>' +
            (it.avant ? '<p class="avant">' + I('history') + 'Avant : <s>' + it.avant + '</s> → sam. 19/12</p>' : '') +
            (it.tags ? '<div class="tags">' + it.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' : '') + '</div></li>';
        }).join('') + '</ol></div>';
    }).join('');
    return chips + '<div class="frise">' + tl + '</div>';
  }

  /* ================= cartes ================= */
  function carteVol() {
    var C = window.CARTE, a = C.abj, b = C.cdg;
    var mx = (a[0] + b[0]) / 2 - 70, my = (a[1] + b[1]) / 2;
    var path = 'M' + a[0] + ' ' + a[1] + ' Q' + mx + ' ' + my + ' ' + b[0] + ' ' + b[1];
    var t = 0.5, px = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * mx + t * t * b[0], py = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * my + t * t * b[1];
    var ang = Math.atan2(b[1] - a[1], b[0] - mx) * 180 / Math.PI + 45;
    return '<svg class="map-vol" viewBox="170 70 290 560" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Trajet Abidjan Paris">' +
      '<path d="' + C.d + '" class="land"/>' +
      '<path d="' + path + '" class="arc-bg"/><path d="' + path + '" class="arc"/>' +
      '<g transform="translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ') rotate(' + ang.toFixed(0) + ') translate(-12 -12)" class="pl">' + I('plane').replace('<svg', '<svg width="24" height="24"') + '</g>' +
      pin(a, 'Abidjan', 'ABJ', 1) + pin(b, 'Paris', 'CDG', 0) + '</svg>';
  }
  function pin(p, nom, code, bas) {
    return '<g class="pin"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" class="halo"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5"/>' +
      '<rect x="' + (p[0] + 14) + '" y="' + (p[1] - 19) + '" width="' + (nom.length * 11.2 + 62) + '" height="38" rx="11"/>' +
      '<text x="' + (p[0] + 25) + '" y="' + (p[1] + 7) + '"><tspan class="cd">' + code + '</tspan> ' + nom + '</text></g>';
  }
  function cartesParis() {
    var k = 1245, c = Math.cos(48.93 * Math.PI / 180);
    function P(lat, lon) { return [((lon - 2.17) * k * c).toFixed(1), ((49.06 - lat) * k).toFixed(1)]; }
    var cdg = P(49.0097, 2.5479), nov = P(48.8886, 2.2499), amb = P(48.8697, 2.2840), eif = P(48.8584, 2.2945), nd = P(48.853, 2.3499);
    var pc = P(48.8590, 2.3400);
    function dot(p, cls, lab, dx, dy, anc) { return '<g class="' + cls + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="6"/><text x="' + (+p[0] + dx) + '" y="' + (+p[1] + dy) + '" text-anchor="' + (anc || 'start') + '">' + lab + '</text></g>'; }
    var ctl = P(48.99, 2.33);
    return '<svg class="map-paris" viewBox="0 0 370 280" role="img" aria-label="De Roissy-Charles de Gaulle à La Défense">' +
      '<ellipse cx="' + pc[0] + '" cy="' + pc[1] + '" rx="66" ry="54" class="paris"/><text x="' + pc[0] + '" y="' + (+pc[1] + 34) + '" text-anchor="middle" class="lbl-paris">PARIS</text>' +
      '<path d="M' + cdg[0] + ' ' + cdg[1] + ' Q' + ctl[0] + ' ' + ctl[1] + ' ' + nov[0] + ' ' + nov[1] + '" class="route"/>' +
      dot(amb, 'lm', 'Ambassade de Côte d\u2019Ivoire', 10, 18) +
      dot(cdg, 'main', 'Roissy-CDG', -10, -14, 'end') + dot(nov, 'main', 'Hôtel · La Défense', -6, -14, 'start') + '</svg>';
  }

  /* ================= plan de Mme Touré ================= */
  function plan(maj) {
    var jours = maj ? D.MAJ : D.JOURS, couts = maj ? D.COUTS_MAJ : D.COUTS;
    var tot = couts.reduce(function (s, c) { return s + c.m; }, 0);
    var h = '';
    h += '<div class="hero"><div class="hero-in">' +
      '<div class="hero-top"><span class="ref">' + I('ticket') + 'Dossier TB-D-2026-1206</span>' +
      (maj ? '<span class="st warn">' + I('refresh-cw') + 'Mis à jour ven. 18/12 · 8 h 24</span>' : '<span class="st">' + I('circle-check') + 'Billets émis</span>') + '</div>' +
      '<p class="who">Mme Aïssata Touré · Lagune Énergie Conseil</p>' +
      '<div class="route"><div><b>ABJ</b><small>Abidjan</small></div><div class="rl"><span></span>' + I('plane') + '<span></span></div><div class="r"><b>CDG</b><small>Paris</small></div></div>' +
      '<p class="dates">' + I('calendar-days') + 'Lun. 14 → ' + (maj ? '<s>ven. 18</s> <mark>sam. 19</mark>' : 'ven. 18') + ' décembre 2026</p>' +
      '<div class="kpis"><div><b>2</b><small>vols directs</small></div><div><b>' + (maj ? '<mark>5</mark>' : '4') + '</b><small>nuits à La Défense</small></div><div><b>3</b><small>rendez-vous</small></div></div>' +
      '<div class="hero-act">' +
      (maj ? '' : '<a class="btn light" href="assets/carnet-voyage-aissata-toure.pdf" target="_blank" rel="noopener">' + I('download') + 'Carnet de voyage (PDF)</a>') +
      '<a class="btn wa" href="' + wa(maj ? 'Bonjour, une question sur mon plan mis à jour (dossier TB-D-2026-1206).' : 'Bonjour, une question sur mon plan de voyage (dossier TB-D-2026-1206).') + '" target="_blank" rel="noopener">' + I('message-circle') + 'WhatsApp 24/7</a></div>' +
      '</div></div>';

    if (maj) {
      h += '<div class="maj"><div class="maj-h">' + I('sparkles') + '<div><b>Votre plan a changé ce matin</b><p>Air France a retardé votre vol retour de 6 h. Vous avez choisi de rentrer samedi : tout est déjà recalé.</p></div></div>' +
        '<div class="cmp">' +
        '<div><small>Retour</small><s>Ven. 18/12 · AF 702</s><b>Sam. 19/12 · AF 702</b><em>13 h 55 → 18 h 35</em></div>' +
        '<div><small>Hôtel</small><s>4 nuits</s><b>5 nuits</b><em>+1 nuit le 18/12</em></div>' +
        '<div><small>Dossier</small><s>' + fcfa(1817900) + '</s><b>' + fcfa(1926133) + '</b><em>+' + fcfa(108233) + '</em></div>' +
        '</div><label class="sw"><input type="checkbox" id="surl" checked><span></span>Surligner les changements</label></div>';
    }

    var side = '';
    side += card('Carte du trajet', 'route', '<div class="maps"><div class="mapbox">' + carteVol() + '</div><div class="mapside">' +
      '<ul class="facts"><li>' + I('plane') + '<span><b>4 900 km</b> environ à vol d\u2019oiseau</span></li><li>' + I('clock') + '<span><b>6 h 35</b> de vol direct à l\u2019aller</span></li><li>' + I('globe') + '<span><b>+1 h</b> à Paris par rapport à Abidjan</span></li></ul>' +
      '<div class="mapbox paris-box">' + cartesParis() + '</div><p class="mini">' + I('car') + 'Chauffeur Roissy-CDG → La Défense : 45 à 75 min selon le trafic.</p></div></div>', 'span2');
    side += card('Vos préférences appliquées', 'wand-sparkles', '<ul class="prefs">' + D.PREFS.map(function (p) {
      return '<li><span class="pi">' + I(p.i) + '</span><span><b>' + p.t + '</b><small>' + p.s + '</small></span>' + I('check', 'okc') + '</li>';
    }).join('') + '</ul><a class="lnk" href="#preferences">' + I('square-pen') + 'Modifier mes préférences</a>');
    side += card('Avant le départ', 'list-checks', '<div class="prog"><span id="cl-n' + (maj ? 'm' : '') + '"></span><i><b id="cl-b' + (maj ? 'm' : '') + '"></b></i></div><ul class="check" data-ck="' + (maj ? 'm' : 'p') + '">' + D.CHECK.map(function (c) {
      return '<li><label><input type="checkbox" data-k="' + c.k + '"' + (c.ok ? ' checked' : '') + '><span class="bx">' + I('check') + '</span><span class="ci">' + I(c.i) + '</span><span><b>' + c.t + '</b><small>' + c.s + '</small></span></label></li>';
    }).join('') + '</ul>');
    side += card('Paris en décembre', 'cloud-rain', '<div class="clim">' + D.CLIMAT.vals.map(function (v) {
      return '<div>' + I(v.i) + '<b>' + v.v + '</b><small>' + v.l + '</small></div>';
    }).join('') + '</div><p class="mini">' + D.CLIMAT.note + '</p><p class="src">Source : <a href="' + D.CLIMAT.url + '" target="_blank" rel="noopener">' + D.CLIMAT.src + '</a></p>', 'span2');
    side += card('Votre dossier', 'receipt', '<ul class="cost">' + couts.map(function (c) {
      return '<li class="' + (c.c ? 'c-new' : '') + '"><span>' + c.l + (c.c ? ' <em class="bdg new">Nouveau</em>' : '') + '</span><b>' + fcfa(c.m) + '</b></li>';
    }).join('') + '</ul><div class="total"><span>Total TTC</span><span>' + (maj ? '<s>' + fcfa(1817900) + '</s>' : '') + '<b>' + fcfa(tot) + '</b></span></div>' +
      '<p class="mini">' + I('info') + (maj ? 'Nuit ajoutée transmise à Lagune Énergie Conseil par votre travel manager. Le retard ouvre droit à une demande d\u2019indemnisation auprès d\u2019Air France, suivie par votre travel manager.' : 'Assurance voyage et accompagnement du visa Schengen compris. Facturation après émission, paiement à 30 jours.') + '</p>', 'span2');
    side += card('Contacts d\u2019urgence', 'phone', '<ul class="ctc">' + D.CONTACTS.map(function (c) {
      return '<li><span class="pi' + (c.wa ? ' wa' : '') + '">' + I(c.i) + '</span><span><b>' + c.t + '</b><small>' + c.s + '</small></span><a href="' + c.href + '"' + (c.wa ? ' target="_blank" rel="noopener"' : '') + '>' + c.n + '</a></li>';
    }).join('') + '</ul>', 'span2');

    h += '<div class="grid"><div class="col-main">' + card('Jour par jour', 'calendar-days', frise(jours, { pre: maj ? 'm' : 'p' }), 'flat') + '</div><div class="col-side">' + side + '</div></div>';
    return h;
  }

  /* ================= séminaire ================= */
  function seminaire() {
    var h = '<div class="hero lagune"><div class="hero-in">' +
      '<div class="hero-top"><span class="ref">' + I('users') + 'Plan de groupe TB-G-2027-0121</span><span class="st">' + I('circle-check') + 'Hébergement confirmé</span></div>' +
      '<p class="who">Lagune Énergie Conseil · séminaire annuel 2027</p>' +
      '<h1>Assinie, au bord de la lagune</h1>' +
      '<p class="dates">' + I('calendar-days') + 'Jeu. 21 → sam. 23 janvier 2027 · Coucoué Lodge, Assinie-Mafia</p>' +
      '<div class="kpis k4"><div><b>28</b><small>participants</small></div><div><b>24</b><small>chambres</small></div><div><b>5</b><small>navettes</small></div><div><b>3</b><small>ateliers</small></div></div>' +
      '<svg class="waves" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 Q25 10 50 22 T100 22 T150 22 T200 22 T250 22 T300 22 T350 22 T400 22 V40 H0Z"/></svg>' +
      '</div></div>';

    h += '<article class="card find"><h2 class="ch">' + I('search') + '<span>Retrouver mon plan</span></h2>' +
      '<p class="mini">Chaque participant a son plan : navette, chambre, atelier, repas. Tapez votre nom.</p>' +
      '<div class="srch">' + I('search') + '<input id="q" type="search" placeholder="Votre nom, par exemple Touré" autocomplete="off" aria-label="Rechercher un participant"></div>' +
      '<ul class="people" id="people"></ul></article>';

    var nav = Object.keys(D.NAV).map(function (k) {
      var n = D.NAV[k], pax = D.PART.filter(function (p) { return p.aller === k || p.retour === k; });
      var cap = /18/.test(n.v) ? 18 : 8;
      return '<li class="nv"><div class="nv-h"><span class="nv-c ' + (n.sens === 'Retour' ? 'r' : '') + '">' + n.t + '</span><span><b>' + n.d + ' · ' + n.h.replace(':', ' h ') + '</b><small>' + n.de + ' → ' + n.a + '</small></span></div>' +
        '<div class="occ"><i style="width:' + Math.round(pax.length / cap * 100) + '%"></i></div><p class="mini">' + I('bus') + n.v + ' · <b>' + pax.length + ' participant' + (pax.length > 1 ? 's' : '') + '</b></p>' +
        '<details><summary>Voir la liste</summary><p class="pax">' + pax.map(function (p) { return '<a href="#seminaire/' + p.id + '">' + p.nom + '</a>'; }).join(', ') + '</p></details></li>';
    }).join('');

    var types = {};
    D.PART.forEach(function (p) { (types[p.ch] = types[p.ch] || {}); types[p.ch][p.lot] = (types[p.ch][p.lot] || []).concat([p]); });
    var ch = Object.keys(types).map(function (t) {
      var lots = types[t];
      return '<div class="rt"><h3>' + I('bed-double') + t + ' <small>' + Object.keys(lots).length + ' chambres</small></h3><ul class="lots">' + Object.keys(lots).map(function (l) {
        return '<li class="' + (lots[l].length > 1 ? 'dbl' : '') + '"><b>' + l + '</b><span>' + lots[l].map(function (p) { return '<a href="#seminaire/' + p.id + '">' + p.nom + '</a>'; }).join('<br>') + '</span></li>';
      }).join('') + '</ul></div>';
    }).join('');

    var ats = Object.keys(D.AT).map(function (k) {
      var n = D.PART.filter(function (p) { return p.at === k; }).length;
      return '<li><span class="atk">' + k + '</span><span><b>' + D.AT[k] + '</b><small>' + n + ' participants</small></span></li>';
    }).join('');

    var side = card('Rotations des navettes', 'bus', '<ul class="navs">' + nav + '</ul><p class="mini">' + I('info') + 'Environ 2 h à 2 h 30 de route entre Abidjan et Assinie par l\u2019autoroute de Grand-Bassam. Heure exacte confirmée la veille sur WhatsApp.</p>', 'span2') +
      card('Chambres', 'key-round', '<p class="mini">24 chambres : 20 individuelles et 4 partagées. Numéros remis à l\u2019accueil, sur la liste des lots.</p>' + ch, 'span2') +
      card('Ateliers', 'presentation', '<ul class="ats">' + ats + '</ul>') +
      card('Le lieu', 'map-pin', '<ul class="facts"><li>' + I('hotel') + '<span><b>Coucoué Lodge</b>, entre la lagune Aby et la plage d\u2019Assinie-Mafia</span></li><li>' + I('presentation') + '<span>Salle du Lodge by Coucoué : <b>60 places assises</b>, vidéoprojecteur, micro sans fil, climatisation</span></li><li>' + I('utensils') + '<span>Restaurant sur le ponton, au-dessus de la lagune</span></li></ul>');

    h += '<div class="grid"><div class="col-main">' + card('Programme', 'calendar-days', frise(D.PROG, { pre: 'g' }), 'flat') + '</div><div class="col-side">' + side + '</div></div>';
    return h;
  }

  function people(q) {
    q = (q || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    var l = D.PART.filter(function (p) { return !q || p.id.replace(/-/g, ' ').indexOf(q.replace(/-/g, ' ')) > -1; });
    $('#people').innerHTML = l.length ? l.map(function (p) {
      return '<li><a href="#seminaire/' + p.id + '"><span class="av">' + ini(p.nom) + '</span><span><b>' + p.nom + '</b><small>' + p.fn + '</small></span>' + I('chevron-right') + '</a></li>';
    }).join('') : '<li class="none">Aucun participant à ce nom. Écrivez-nous sur WhatsApp.</li>';
  }

  function fiche(p) {
    var a = D.NAV[p.aller], r = D.NAV[p.retour];
    function nv(n) {
      return '<div class="pp-nv"><span class="nv-c ' + (n.sens === 'Retour' ? 'r' : '') + '">' + n.t + '</span><span><small>' + n.sens + ' · ' + n.d + '</small><b>' + n.h.replace(':', ' h ') + ' · ' + n.de + '</b><small>Arrivée : ' + n.a + ' · ' + n.v + '</small></span></div>';
    }
    return '<div class="pp"><div class="pp-h"><span class="av big">' + ini(p.nom) + '</span><div><h3 id="sheet-t">' + p.nom + '</h3><p>' + p.fn + ' · Lagune Énergie Conseil</p></div></div>' +
      '<p class="pp-k">' + I('calendar-days') + 'Séminaire 2027 · jeu. 21 → sam. 23 janvier · Coucoué Lodge, Assinie</p>' +
      '<h4>' + I('bus') + 'Mes navettes</h4>' + nv(a) + nv(r) +
      '<div class="pp-g"><div><h4>' + I('key-round') + 'Ma chambre</h4><b>' + p.ch + '</b><small>Lot ' + p.lot + (p.avec ? ' · partagée avec ' + p.avec : ' · individuelle') + '</small></div>' +
      '<div><h4>' + I('presentation') + 'Mon atelier</h4><b>Atelier ' + p.at + '</b><small>' + D.AT[p.at] + '</small></div>' +
      '<div><h4>' + I('utensils') + 'Mes repas</h4><b>' + p.repas + '</b><small>Transmis au restaurant</small></div>' +
      '<div><h4>' + I('clock') + 'À retenir</h4><b>Plénière jeu. 10 h</b><small>Pinasse ven. 15 h 30 · retour sam. 15 h</small></div></div>' +
      '<div class="pp-act"><a class="btn wa" href="' + wa('Bonjour, ' + p.nom + ', une question sur mon plan du séminaire d\u2019Assinie.') + '" target="_blank" rel="noopener">' + I('message-circle') + 'Une question sur mon plan</a>' +
      '<button class="btn ghost" id="cp">' + I('share-2') + 'Copier le lien</button></div></div>';
  }
  function ouvrir(html) { $('#sheet-c').innerHTML = html; $('#sheet').hidden = false; document.body.classList.add('lock'); }
  function fermer() { $('#sheet').hidden = true; document.body.classList.remove('lock'); if (/^#seminaire\//.test(location.hash)) history.replaceState(null, '', '#seminaire'); }

  /* ================= préférences ================= */
  var Q = [
    { k: 'arr', t: 'Pour arriver à Paris', o: [['matin', 'Vol de nuit, arrivée le matin même'], ['veille', 'Arriver la veille']] },
    { k: 'cab', t: 'Si le vol dure moins de 7 h', o: [['premium', 'Premium economy, avec accord de l\u2019entreprise'], ['eco', 'Rester dans la politique : économique']] },
    { k: 'seat', t: 'Votre siège', o: [['couloir', 'Couloir'], ['hublot', 'Hublot']] },
    { k: 'avant', t: 'Place dans l\u2019avion', o: [['avant', 'À l\u2019avant'], ['ind', 'Indifférent']] },
    { k: 'meal', t: 'Repas en vol', o: [['VGML', 'Végétarien'], ['MOML', 'Musulman'], ['GFML', 'Sans gluten'], ['STD', 'Standard']] },
    { k: 'hot', t: 'Votre hôtel avant tout', o: [['pied', 'À pied de mes rendez-vous'], ['prix', 'Le meilleur prix']] },
    { k: 'trf', t: 'De l\u2019aéroport à l\u2019hôtel', o: [['chauffeur', 'Chauffeur à mon nom'], ['taxi', 'Taxi, réglé sur place'], ['rer', 'Transports en commun']] }
  ];
  var CHK = [['fb', 'Carte Flying Blue', 'award'], ['all', 'Carte ALL Accor', 'award'], ['etage', 'Chambre en étage élevé', 'building-2'], ['nf', 'Chambre non-fumeur', 'circle-dot']];
  var ST = { arr: 'matin', cab: 'premium', seat: 'couloir', avant: 'avant', meal: 'VGML', hot: 'pied', trf: 'chauffeur', fb: true, all: true, etage: true, nf: true };
  var MEAL = { VGML: 'végétarien (VGML)', MOML: 'musulman (MOML)', GFML: 'sans gluten (GFML)', STD: 'standard' };

  function prefs() {
    var f = '<form class="pf" id="pf" onsubmit="return false">' + Q.map(function (q) {
      return '<fieldset><legend>' + q.t + '</legend><div class="seg">' + q.o.map(function (o) {
        return '<label><input type="radio" name="' + q.k + '" value="' + o[0] + '"' + (ST[q.k] === o[0] ? ' checked' : '') + '><span>' + o[1] + '</span></label>';
      }).join('') + '</div></fieldset>';
    }).join('') + '<fieldset><legend>Cartes et chambre</legend><div class="tg">' + CHK.map(function (c) {
      return '<label><input type="checkbox" name="' + c[0] + '"' + (ST[c[0]] ? ' checked' : '') + '><span class="bx">' + I('check') + '</span>' + c[1] + '</label>';
    }).join('') + '</div></fieldset></form>';
    return '<div class="hero slim"><div class="hero-in"><div class="hero-top"><span class="ref">' + I('user-round') + 'Fiche voyageur · Mme Aïssata Touré</span></div>' +
      '<h1>Vos préférences, une fois pour toutes</h1><p class="dates">' + I('sparkles') + 'Chaque réponse change le plan à droite, en direct. Mission Paris du 14 au 18 décembre, réunion le 15 à 9 h à La Défense.</p></div></div>' +
      '<div class="grid pgrid"><div class="col-main">' + card('Préférences du voyageur', 'sliders-horizontal', f, 'flat') + '</div>' +
      '<div class="col-side"><div class="sticky" id="out"></div></div></div>';
  }
  function moteur() {
    var s = ST, log = [], items = [];
    var veille = s.arr === 'veille';
    var vol;
    if (veille) vol = { n: 'Royal Air Maroc via Casablanca', d: 'Dim. 13/12 · arrivée la veille de la mission · 1 escale', cab: 'Économique', p: 690000, seat: s.seat === 'couloir' ? (s.avant === 'avant' ? '9C' : '24C') : (s.avant === 'avant' ? '9A' : '24A'), af: false };
    else if (s.cab === 'premium') vol = { n: 'AF 703 direct', d: 'Lun. 14/12 23 h 35 → 7 h 10 · retour AF 702 ven. 18/12', cab: 'Premium economy', p: 1285000, seat: s.seat === 'couloir' ? (s.avant === 'avant' ? '22C' : '27C') : (s.avant === 'avant' ? '22A' : '27A'), af: true, ecart: true };
    else vol = { n: 'AF 703 direct', d: 'Lun. 14/12 23 h 35 → 7 h 10 · retour AF 702 ven. 18/12', cab: 'Économique', p: 845000, seat: s.seat === 'couloir' ? (s.avant === 'avant' ? '31C' : '44C') : (s.avant === 'avant' ? '31A' : '44A'), af: true };
    var nuits = veille ? 5 : 4;
    var hot = s.hot === 'pied' ? { n: 'Novotel Paris La Défense Esplanade', d: 'À pied de la réunion · 165 € TTC la nuit', e: 165, accor: true } : { n: 'Hôtel 4 étoiles à Courbevoie', d: '12 min en navette de La Défense · 149 € TTC la nuit', e: 149, accor: false };
    var hp = Math.round(nuits * hot.e * 655.957 / 100) * 100;
    var trf = s.trf === 'chauffeur' ? { n: 'Chauffeur Travel Blue à votre nom', p: 65000 } : s.trf === 'taxi' ? { n: 'Taxi à la sortie du terminal, réglé sur place', p: 0 } : { n: 'RER B jusqu\u2019à Châtelet puis RER A jusqu\u2019à La Défense', p: 0 };
    var tot = vol.p + hp + trf.p + 35000;

    log.push(['arr', veille ? 'Arriver la veille' : 'Vol de nuit', veille ? 'Seul vol qui arrive le dimanche : Royal Air Maroc via Casablanca, une nuit d\u2019hôtel en plus.' : 'AF 703 direct, arrivée 7 h 10 : à La Défense avant la réunion de 9 h.']);
    log.push(['cab', s.cab === 'premium' ? 'Premium si accord' : 'Politique', veille ? 'Pas de premium economy proposée sur ce vol : économique, conforme.' : (vol.ecart ? 'Vol de 6 h 35, sous le seuil de 7 h : écart signalé au travel manager, validé par l\u2019entreprise avant émission.' : 'Économique, conforme à la politique voyage.')]);
    log.push(['seat', s.seat === 'couloir' ? 'Couloir' : 'Hublot', 'Siège ' + vol.seat + ' réservé à l\u2019aller et au retour' + (s.avant === 'avant' ? ', dans les premières rangées.' : '.')]);
    log.push(['meal', MEAL[s.meal].split(' (')[0], s.meal === 'STD' ? 'Aucun repas spécial à demander.' : 'Code ' + s.meal + ' transmis à la compagnie sur les deux vols.']);
    log.push(['hot', s.hot === 'pied' ? 'À pied' : 'Meilleur prix', hot.n + ' : ' + hot.d + '.']);
    log.push(['trf', s.trf === 'chauffeur' ? 'Chauffeur' : s.trf === 'taxi' ? 'Taxi' : 'Transports', trf.n + (trf.p ? ' : ' + fcfa(trf.p) + ' l\u2019aller-retour.' : ' : rien à réserver.')]);
    if (s.fb) log.push(['fb', 'Flying Blue', vol.af ? 'Numéro •••• 4821 ajouté aux deux billets Air France.' : 'Royal Air Maroc n\u2019est pas partenaire Flying Blue : miles non crédités sur ce trajet.']);
    if (s.all) log.push(['all', 'ALL Accor', hot.accor ? 'Numéro •••• 7730 ajouté à la réservation du Novotel.' : 'Hôtel hors réseau Accor : carte non utilisable.']);
    if (s.etage || s.nf) log.push([s.etage ? 'etage' : 'nf', 'Chambre', 'Demande transmise à l\u2019hôtel : ' + [s.etage ? 'étage élevé' : '', s.nf ? 'non-fumeur' : ''].filter(Boolean).join(', ') + '.']);

    var same = !veille && s.cab === 'premium' && s.hot === 'pied' && s.trf === 'chauffeur';
    var o = '<article class="card out"><h2 class="ch">' + I('wand-sparkles') + '<span>Le plan se construit</span></h2>' +
      '<ol class="mini-tl">' +
      '<li><span class="ico">' + I('plane-takeoff') + '</span><span><b>' + vol.n + ' · ' + vol.cab + '</b><small>' + vol.d + ' · siège ' + vol.seat + '</small></span></li>' +
      '<li><span class="ico">' + I('car') + '</span><span><b>' + (s.trf === 'chauffeur' ? 'Chauffeur à l\u2019arrivée' : s.trf === 'taxi' ? 'Taxi' : 'RER B puis RER A') + '</b><small>Roissy-CDG → La Défense</small></span></li>' +
      '<li><span class="ico">' + I('hotel') + '</span><span><b>' + hot.n + '</b><small>' + nuits + ' nuits · ' + hot.d + '</small></span></li>' +
      '<li><span class="ico">' + I('briefcase') + '</span><span><b>Réunion client mar. 15/12 · 9 h</b><small>La Défense</small></span></li>' +
      '</ol><h3 class="sub">Vos réponses, ce que fait l\u2019agent</h3><ul class="log">' + log.map(function (l) {
        return '<li data-k="' + l[0] + '"><span class="q">' + l[1] + '</span>' + I('arrow-right') + '<span>' + l[2] + '</span></li>';
      }).join('') + '</ul>' +
      '<div class="total"><span>Estimation TTC</span><span><b>' + fcfa(tot) + '</b></span></div>' +
      '<p class="mini">' + I('info') + 'Vol ' + fcfa(vol.p) + ' · hôtel ' + fcfa(hp) + ' · transferts ' + fcfa(trf.p) + ' · frais de service ' + fcfa(35000) + '. Tarifs relevés le 6/12, garantis à l\u2019émission.</p>' +
      (same ? '<p class="same">' + I('circle-check') + 'C\u2019est le plan retenu pour Mme Touré : <a href="#plan">voir son plan</a>.</p>' : '') +
      '</article>';
    return o;
  }
  function majPrefs(k) {
    $('#out').innerHTML = moteur();
    if (k) $$('#out .log li[data-k="' + k + '"]').forEach(function (li) { li.classList.add('flash'); });
  }

  /* ================= check-list ================= */
  function check(root) {
    $$('.check', root).forEach(function (ul) {
      var key = 'tb-ck-' + ul.getAttribute('data-ck');
      var mem = {};
      try { mem = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) { mem = {}; }
      $$('input', ul).forEach(function (c) { if (c.getAttribute('data-k') in mem) c.checked = mem[c.getAttribute('data-k')]; });
      function compte() {
        var cs = $$('input', ul), n = cs.filter(function (c) { return c.checked; }).length;
        var suf = ul.getAttribute('data-ck') === 'm' ? 'm' : '';
        $('#cl-n' + suf).textContent = n + ' sur ' + cs.length + ' prêts';
        $('#cl-b' + suf).style.width = Math.round(n / cs.length * 100) + '%';
      }
      ul.addEventListener('change', function (e) {
        mem[e.target.getAttribute('data-k')] = e.target.checked;
        try { localStorage.setItem(key, JSON.stringify(mem)); } catch (er) { /* stockage indisponible */ }
        compte();
      });
      compte();
    });
  }

  /* ================= montage ================= */
  $('#v-plan').innerHTML = plan(false);
  $('#v-mise-a-jour').innerHTML = plan(true);
  $('#v-seminaire').innerHTML = seminaire();
  $('#v-preferences').innerHTML = prefs();
  icons(document);
  check(document);
  people('');
  majPrefs();
  $('#q').addEventListener('input', function (e) { people(e.target.value); });
  $('#pf').addEventListener('change', function (e) {
    var t = e.target; ST[t.name] = t.type === 'checkbox' ? t.checked : t.value; majPrefs(t.name);
  });
  var surl = $('#surl');
  surl.addEventListener('change', function () { $('#v-mise-a-jour').classList.toggle('nohl', !surl.checked); });
  document.addEventListener('click', function (e) {
    var go = e.target.closest('[data-go]');
    if (go) { e.preventDefault(); var el = document.getElementById(go.getAttribute('data-go')); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 128, behavior: 'smooth' }); return; }
    if (e.target.closest('[data-close]')) { fermer(); return; }
    if (e.target.closest('#cp')) {
      var u = location.href, b = e.target.closest('#cp');
      var ok = function () { b.innerHTML = I('check') + 'Lien copié'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok, function () { b.innerHTML = I('info') + u.split('#')[1]; });
    }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#sheet').hidden) fermer(); });

  function route() {
    var h = location.hash.replace('#', '') || 'plan';
    var parts = h.split('/'), v = parts[0];
    if (!document.getElementById('v-' + v)) v = 'plan';
    $$('.view').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-v') === v); });
    $$('#tabs a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-v') === v); a.setAttribute('aria-current', a.getAttribute('data-v') === v ? 'page' : 'false'); });
    var p = parts[1] && D.PART.filter(function (x) { return x.id === parts[1]; })[0];
    if (v === 'seminaire' && p) { ouvrir(fiche(p)); }
    else if (!$('#sheet').hidden) { $('#sheet').hidden = true; document.body.classList.remove('lock'); }
    if (!p && route.prev !== v) window.scrollTo(0, 0);
    route.prev = v;
  }
  window.addEventListener('hashchange', route);
  route();
})();
