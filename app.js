"use strict";
/* MES RECETTES AIR FRYER — V1.4.0 PWA — cuisine guidée de la préparation au service, base V1.1.10.
   V1.1.7 — test cuisine guidée C01/C02.
   Verrou natif exclusif sans attente, sans repli. Carnet et historiques
   dans une seule écriture atomique. Format d'échange JSON 6 inchangé.
   V1.1.6 constitue exclusivement la base de cette candidate.
   V1.1.4, candidate depuis la V1.1.3, commit b22d3ad, contre-recette
   indépendante WORK : uniquement les anomalies résiduelles C01,
   C02 et M04. C01 : un brouillon d’éditeur devenu obsolète (même
   fiche modifiée ou restaurée dans une autre vue, ou état
   incertain relu) ne peut plus être enregistré, au premier comme
   au deuxième ou troisième appui ; avertissement visible durable,
   saisie conservée, décision explicite de repartir de la recette
   actualisée exigée, aucune fusion automatique ; lecture du
   carnet ou de la session impossible avant écriture = écriture
   arrêtée, jamais tentée à l’aveugle ; actions de cuisine
   vérifiées avant exécution, geste bloqué jamais déjà accompli.
   C02 : sauvegarde de sécurité absente, invalide, brute ou
   temporairement inaccessible distinguées ; inaccessible ou
   invalide jamais présentée comme valide ni écrasée sans annonce,
   restauration et réinitialisation interrompues si son état ne
   peut pas être constaté ; réinitialisation écrite et vérifiée
   avant de remplacer la copie valide par les données illisibles,
   un échec la laisse intacte ; récupération jamais annoncée
   réussie ni copie annoncée préservée si ce n’est pas constaté.
   M04 : écritures et exports du carnet courant bloqués tant que
   son véritable contenu n’a pas été relu et vérifié, y compris
   pendant l’incertitude d’un import individuel ; export brut de
   récupération et export des véritables sauvegardes de sécurité
   préservés. M01, M02, M03 préservés ; M05 à M08, mineurs et
   confort suspendus. Fonctionnalités, ergonomie, recettes et
   format JSON 6 préservés.
   V1.1.3, candidate depuis la V1.1.2, commit 44458c9, audit général WORK :
   C01 changement du carnet ou de la session dans une autre vue
   détecté avant écriture, arrêt clair et relecture sans rejeu,
   session terminée ailleurs jamais recréée ; C02 précédente copie
   de sécurité utilisable préservée ou restaurée si le remplacement
   échoue, effet sur la copie valide annoncé avant confirmation et
   export de cette copie proposé sur l’écran de récupération ;
   M01 brouillon d’éditeur invalidé après restauration réussie,
   saisie réelle en cours annoncée avant remplacement, restauration
   annulée sans effet sur la saisie ; M02 mode cuisine et remise
   des coches à zéro exigeant la lecture du vrai carnet, jamais la
   recette d’exemple provisoire ; M03 ligne de cuisson visée
   retirée avant filtrage des lignes vides ; M04 écriture à
   relecture échouée = état incertain généralisé, comme l’import
   individuel : écritures et exports du carnet courant bloqués
   jusqu’à relecture et adoption de l’état réel. M05 à M08, points
   mineurs et confort suspendus, non traités. Fonctionnalités,
   ergonomie, recettes et format JSON 6 préservés.
   V1.1.2, corrective de la candidate
   V1.1.1, commit 789c65c : W111-01 effacement de session à
   vérification échouée = état incertain explicite, écriture et
   suppression bloquées jusqu’à relecture réussie, jamais de session
   effacée recréée ; W111-02 maintien de l’écran libéré avant tout
   remplacement de la session en mémoire lors d’une relecture, et
   vérifié à la sortie du mode cuisine et à la fin de session.
   V1.1.1, corrective de la candidate V1.1.0 : W110-01 cohérence des confirmations de
   session après modification/réorganisation/restauration de la
   recette — empreinte simple des ingrédients et de la chronologie,
   décision explicite avant reprise incompatible, aucun rapprochement
   des coches ; W110-02 effacement de session vérifié, jamais annoncé
   terminé s’il a échoué ; W110-03 session non lue jamais remplacée
   en silence, relecture réussie exigée avant toute écriture ;
   W110-04 avertissement immédiat et durable si une modification de
   session n’a pas pu être conservée, fiche et mode cuisine.
   Chronomètre, pause/reprise, veille et ergonomie inchangés.
   V1.1.0 : gestion du temps et
   progression en mode cuisine, depuis la V1.0.1 officiellement
   validée : T01 chronomètre général à déclenchement manuel, T02
   utilisation complète sans chronomètre, T03 distinction temps
   écoulé / moment prévu, T04 navigation libre, T05 confirmation
   manuelle, T06 étape suivante discrète, T07 session conservée et
   reprise après interruption, navigation ou fermeture, T08 fin et
   remise à zéro explicites. Le temps écoulé et la progression sont
   indépendants : le chronomètre est une aide, jamais une contrainte,
   aucune étape validée automatiquement, aucun blocage, aucun
   recalcul de chronologie ni modification des réglages. Une seule
   session active, conservée temporairement sous une clé distincte,
   indépendante des recettes et de leurs sauvegardes ; format de
   données 6 inchangé, aucune migration. Maintien facultatif de
   l’écran allumé préservé sans évolution, libéré à la sortie du
   mode cuisine. Accueil P14 et fiches inchangés hors accès session.
   P14 : optimisation ergonomique de l’écran d’accueil.
   Lot 6 : A09 notation personnelle 1 à 5 étoiles, G01 liste de courses
   par recette)
   Notation facultative, jamais automatique, indépendante du statut ;
   liste de courses en session seulement (jamais enregistrée, recette
   originale intacte), copie des seuls achats restants. Lot 5 mode
   cuisine intégralement préservé. Impression/PDF maintenus au parking
   (réserve W70-01 acceptée), import/export JSON préservés.
   Import d’une seule recette JSON (bouton « Importer une recette »,
   prévisualisation, confirmation), strictement distinct de la restauration
   complète du carnet. W60-01 : catégories associées par intitulé exact
   uniquement, identifiants externes ignorés et signalés. W60-02 : échec
   d’écriture distingué d’un échec de relecture après écriture, état
   incertain annoncé honnêtement, réessai et annulation sécurisés par
   relecture ; tant que cet état incertain n’est pas levé par la relecture,
   navigation et écritures concurrentes sont bloquées sur la
   prévisualisation, pour ne pas écraser la recette importée.
   W60-03 : import bloqué tant que le carnet original n’a pas
   été relu avec succès. W90-01 : même exigence pour TOUTES les
   écritures (notation, favoris, enregistrement, catégories,
   corbeille, restauration, sauvegarde de sécurité) — tant que le
   carnet original n’a pas été relu et adopté, rien ne s’écrit
   depuis les données provisoires, et l’action tentée n’est jamais
   rejouée automatiquement. Résiduel W90-01 (V0.9.2) : même exigence
   avant tout export du carnet courant ou d’une recette (sauvegarde
   complète, bandeau non enregistré, export individuel, fiche
   imprimable partagée ou aperçu d’impression) — jamais de sauvegarde
   provisoire ou incomplète présentée comme fiable ; l’export brut de
   récupération et l’export des véritables sauvegardes de sécurité,
   qui exportent des données réelles déjà préservées, restent
   disponibles tels quels. W90-02 : le texte de secours de la
   liste de courses est masqué dès qu’une coche change. Assistance à la cuisson C04/C06/C10 conservée.
   Format de données 6 : le champ rating (note, null ou entier 1 à 5)
   est explicite, car le validateur strict refuse les champs inconnus —
   un carnet enrichi déclaré au format 5 serait illisible par la V0.8.1
   sans le dire. Migration sécurisée depuis les formats 1 à 5
   (sauvegarde préalable, blocage des écritures en cas d’échec, W21-01) ;
   aucune note attribuée automatiquement pendant la migration.
   Sécurité des données : jamais d'écrasement silencieux, validation stricte,
   sauvegarde de sécurité avant migration et avant restauration. */

var STORAGE_KEY = "mes-recettes-air-fryer-v1";
var SAFETY_KEY = "mes-recettes-air-fryer-sauvegarde-securite";
/* Clés historiques, exclusivement lues par V1.1.6. */
var SAFETY_PREV_KEY = "mes-recettes-air-fryer-sauvegarde-securite-precedente";
/* Carnet et historiques validés dans une seule valeur atomique.
   Ce format interne n'est pas le format d'échange JSON (toujours 6). */
var BUNDLE_KEY = "mes-recettes-air-fryer-carnet-atomique-v1";
var lastKnownBundleRaw;
var bundleSeen = false;
/* V1.1.0 T07 : session de cuisine temporaire, clé distincte du
   carnet — jamais incluse dans les sauvegardes/exports JSON. */
var SESSION_KEY = "mes-recettes-air-fryer-session-cuisine";
var guideDemo = window.location && (window.location.search === "?visite=1" || /\/visite\.html$/.test(window.location.pathname));
if (guideDemo) {
  STORAGE_KEY += "-visite"; SAFETY_KEY += "-visite"; SAFETY_PREV_KEY += "-visite";
  BUNDLE_KEY += "-visite"; SESSION_KEY += "-visite";
}
var FORMAT = "mes-recettes-air-fryer";
var FORMAT_VERSION = 6;
var APP_VERSION = "V1.5.4 PWA";
var OFFLINE_CACHE_VERSION = "v1.5.4";
var RECIPE_FORMAT = "mes-recettes-air-fryer-recette";
var RECIPE_FORMAT_VERSION = 1;
/* V1.1.3 C01/M04 : dernière valeur du carnet connue de cette vue
   (lue ou écrite et vérifiée par elle ; null = absence constatée,
   undefined = état inconnu) et écriture à relecture échouée.
   Toute divergence constatée avant une écriture ou un export du
   carnet courant arrête l’action et exige une relecture. */
var notebookWriteUncertain = false;
var lastKnownNotebookRaw = undefined;
/* V1.1.4 C01 : brouillon d’éditeur parti d’une fiche qui a changé
   depuis (autre vue, restauration, relecture d’un état incertain).
   Il reste affiché et conservé, mais son enregistrement est
   définitivement bloqué jusqu’à la décision explicite de repartir
   de la recette actualisée ; aucun appui répété ne contourne. */
var draftObsolete = false;

var DEFAULT_CATEGORIES = [
  "Viandes", "Volailles", "Poissons et fruits de mer", "Légumes",
  "Accompagnements", "Plats complets", "Desserts", "Autres"
];
function defaultCategories() {
  return DEFAULT_CATEGORIES.map(function (name, i) {
    return { id: "cat-" + (i + 1), name: name };
  });
}
var SEED = {
  format: FORMAT,
  version: FORMAT_VERSION,
  categories: defaultCategories(),
  trash: [],
  recipes: [
    {
      id: "recette-initiale-poulet-riz",
      estimatedTotalMinutes: 70,
      title: "Poulet mariné, riz, courgettes et champignons forestiers",
      subtitle: "Recette testée — tiroir 1, tiroir 2 et poêle",
      ingredients: [
        "2 pilons de poulet.",
        "1 cuillère à soupe d’huile d’olive.",
        "1 cuillère à café de paprika.",
        "½ cuillère à café d’ail en poudre.",
        "Herbes de Provence, sel et poivre.",
        "Riz et eau selon mes proportions habituelles, sans grammage imposé.",
        "Courgettes.",
        "Champignons forestiers congelés crus."
      ],
      preparation: [
        "Dans un bol, mélanger 1 cuillère à soupe d’huile d’olive, 1 cuillère à café de paprika, ½ cuillère à café d’ail en poudre et des herbes de Provence. Saler et poivrer. Enrober les 2 pilons de poulet. Couvrir et laisser mariner 30 min au réfrigérateur. Pendant ce temps, préparer le riz et les courgettes.",
        "Rincer le riz dans une passoire en utilisant la quantité habituelle. Égoutter et déposer le riz dans un bol adapté au tiroir 2 et résistant à 240 °C. Réserver la quantité d’eau habituelle sans la verser.",
        "Couper les courgettes en demi-rondelles de 1,5 à 2 cm. Assaisonner avec de l’huile d’olive, du sel et du poivre. Réserver pour les 12 dernières minutes de cuisson du poulet."
      ],
      tiles: [
        {
          id: "t1", kind: "beige", title: "Tiroir 1", mode: "AIR FRY", temp: "200", coreFood: "", coreTemp: "",
          lines: [
            { label: "Poulet", value: "environ 25 min" },
            { label: "Courgettes", value: "12 min" }
          ]
        },
        {
          id: "t2", kind: "bleu", title: "Tiroir 2", mode: "AIR FRY", temp: "240", coreFood: "", coreTemp: "",
          lines: [
            { label: "Préchauffage", value: "5 min" },
            { label: "Riz", value: "16 min" }
          ]
        },
        {
          id: "t3", kind: "vert", title: "Poêle", mode: "Feu moyen", temp: "", coreFood: "", coreTemp: "",
          lines: [
            { label: "Champignons", value: "20 à 30 min" },
            { label: "Ail et persil", value: "facultatifs" }
          ]
        }
      ],
      timeline: [
        { time: "00 min", title: "Lancer le poulet et les champignons", text: "Tiroir 1 · AIR FRY · 200 °C\nUne fois la marinade terminée, déposer les 2 pilons et programmer environ 25 min.\nPoêle · Feu moyen\nEn parallèle, cuire les champignons forestiers surgelés, environ 20 à 30 min. N’utiliser que des espèces comestibles identifiées avec certitude. Cuire chaque espèce séparément selon ses exigences." },
        { time: "04 min", title: "Préchauffer et faire bouillir", text: "Tiroir 2 · AIR FRY · 240 °C\nPréchauffer à vide pendant 5 min. Pendant ce temps, faire bouillir dans la bouilloire la quantité d’eau habituelle pour le riz." },
        { time: "09 min", title: "Lancer le riz", text: "Tiroir 2 · AIR FRY · 240 °C\nVerser la quantité habituelle d’eau bouillante sur le riz rincé dans le bol résistant à 240 °C. Si l’appareil autorise l’aluminium, le fixer fermement sur le bol, loin de la résistance. Placer le bol couvert dans le tiroir préchauffé et cuire 16 min." },
        { time: "13 min", title: "Retourner et ajouter les courgettes", text: "Tiroir 1 · Conserver le réglage en cours\nRetourner les 2 pilons. Ajouter les demi-rondelles de courgettes assaisonnées et poursuivre la cuisson 12 min." },
        { time: "25 min", title: "Repos du riz, contrôle du poulet", text: "Tiroir 2 · Éteint\nUne fois le riz cuit, laisser reposer le riz couvert 5 min dans le tiroir éteint.\nTiroir 1 · Contrôler le poulet\nVérifier à la sonde que chaque pilon atteint au moins 74 °C à cœur, sans toucher l’os. Prolonger si nécessaire et contrôler à nouveau. Réserver les courgettes si elles sont déjà cuites." },
        { time: "Assemblage", title: "Réunir et terminer", text: "Tiroir 1 · AIR FRY · 180 °C\nUne fois les pilons cuits à cœur (74 °C minimum) et les champignons entièrement cuits à la poêle, les réunir avec les courgettes. Ajouter ail et persil si souhaité. Régler à 180 °C et terminer 3 à 5 min." },
        { time: "30 à 35 min", title: "Servir", text: "Après les 5 min de repos du riz, retirer le bol du tiroir 2 avec des maniques. Découvrir en évitant la vapeur. Servir le riz avec les 2 pilons cuits à cœur, les courgettes et les champignons entièrement cuits." }
      ],
      vigilance: [
        "Poulet : 74 °C minimum à cœur, sonde sans toucher l’os. Prolonger la cuisson si nécessaire.",
        "Riz : bol résistant à 240 °C, aluminium correctement fixé et sans contact avec la résistance.",
        "Champignons sauvages : uniquement des espèces comestibles identifiées avec certitude, cuites séparément selon les exigences de chaque espèce avant assemblage.",
        "Les repères de cuisson commencent après la préparation et la marinade."
      ],
      observations: [],
      categoryIds: [],
      favorite: false,
      servings: null,
      status: null,
      lastTried: null,
      nextAdjustments: "",
      totalCost: null,
      cookingProgram: null,
      rating: null
    }
  ]
};

/* ---------- Utilitaires ---------- */
function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
var uidCounter = 0;
function uid(existing) {
  var id;
  do {
    uidCounter += 1;
    id = "r" + Date.now().toString(36) + uidCounter.toString(36) +
      Math.random().toString(36).slice(2, 10);
  } while (existing && existing.indexOf(id) >= 0);
  return id;
}
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/* ---------- Validation stricte (W02, W04) ----------
   Aucune suppression ni correction silencieuse : tout champ invalide
   fait refuser le fichier entier, avec un message précis.
   Les quantités libres (« au feeling ») restent de simples textes. */
var TILE_KINDS = ["beige", "bleu", "vert", "rose"];
var STATUS_LABELS = { "a-tester": "À tester", "testee": "Testée", "validee": "Validée" };
var PROGRAM_LABELS = {
  "independantes": "Cuissons indépendantes",
  "sync": "SYNC — Fin simultanée",
  "match": "MATCH — Réglages identiques"
};
/* C10 : contrôles élémentaires, uniquement sur les champs structurés.
   Bornes volontairement conservatrices, « manifestement invalide » seulement :
   - température de cuisson : nombre strictement positif, au plus 400 °C
     (au-delà, c’est une faute de frappe, aucun appareil domestique) ;
   - température à cœur : nombre strictement positif, au plus 150 °C
     (un aliment cuit à cœur reste très en dessous, l’eau bout à 100 °C) ;
   - durée : contrôlée seulement si elle est purement numérique
     (« 12 », « 12 min », « -5 min ») ; les durées libres (« environ 25 min »,
     « 3 à 5 min », « selon la cuisson ») ne sont jamais refusées.
   Aucune correction automatique : la saisie est conservée et signalée. */
function parseTempInput(v) {
  var text = String(v == null ? "" : v).trim().replace(/°\s*C$/i, "").trim();
  if (text === "") return { ok: true, value: null };
  var n = Number(text.replace(",", "."));
  if (!isFinite(n)) return { ok: false };
  return { ok: true, value: n };
}
function cookingControlsError(tiles) {
  for (var i = 0; i < tiles.length; i++) {
    var t = tiles[i];
    var name = t.title && t.title.trim() ? t.title.trim() : "tuile n°" + (i + 1);
    var temp = parseTempInput(t.temp);
    if (!temp.ok || (temp.value !== null && (temp.value <= 0 || temp.value > 400)))
      return { error: "temperature-invalide",
        message: "La température de cuisson de « " + name + " » semble invalide (" +
          t.temp + "). Corrige-la ou laisse le champ vide. Ta saisie est conservée." };
    var core = parseTempInput(t.coreTemp);
    if (!core.ok || (core.value !== null && (core.value <= 0 || core.value > 150)))
      return { error: "temperature-coeur-invalide",
        message: "La température à cœur de « " + name + " » semble invalide (" +
          t.coreTemp + "). Corrige-la ou laisse le champ vide. Ta saisie est conservée." };
    for (var l = 0; l < t.lines.length; l++) {
      var value = String(t.lines[l].value || "").trim();
      var m = value.match(/^(-?\d+(?:[.,]\d+)?)\s*(min|mn|minutes?|h|heures?|s|sec|secondes?)?$/i);
      if (m && Number(m[1].replace(",", ".")) <= 0)
        return { error: "duree-invalide",
          message: "La durée « " + value + " » de « " + name +
            " » est négative ou nulle. Corrige-la ; les durées libres comme « environ 25 min » restent acceptées. Ta saisie est conservée." };
    }
  }
  return null;
}
function isValidDateString(v) {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  var d = new Date(v + "T12:00:00Z");
  return !isNaN(d) && d.toISOString().slice(0, 10) === v;
}
function parseServingsInput(v) {
  if (v === null || v === undefined || String(v).trim() === "") return { ok: true, value: null };
  var n = Number(String(v).trim().replace(",", "."));
  if (!Number.isInteger(n) || n < 1 || n > 100) return { ok: false };
  return { ok: true, value: n };
}
function parseCostInput(v) {
  if (v === null || v === undefined || String(v).trim() === "") return { ok: true, value: null };
  var n = Number(String(v).trim().replace(/\s/g, "").replace(",", ".").replace(/€$/, ""));
  if (!isFinite(n) || n < 0 || n > 100000) return { ok: false };
  return { ok: true, value: Math.round(n * 100) / 100 };
}
function pricePerPerson(r) {
  if (!r || r.servings === null || r.servings === undefined ||
      r.totalCost === null || r.totalCost === undefined) return null;
  return r.totalCost / r.servings;
}
function formatEuro(n) {
  return n.toFixed(2).replace(".", ",") + " €";
}
function ingredientGroupName(line) {
  var m = String(line || "").trim().match(/^##\s*(.+)$/) ||
          String(line || "").trim().match(/^\[(.+)\]$/);
  return m ? m[1].trim() : null;
}
function isStringArray(v) {
  return Array.isArray(v) && v.every(function (x) { return typeof x === "string"; });
}
function validateData(data) {
  function fail(msg) { return { ok: false, error: msg }; }
  if (!data || typeof data !== "object" || Array.isArray(data))
    return fail("Le fichier ne contient pas un objet valide.");
  var topKeys = Object.keys(data);
  for (var i = 0; i < topKeys.length; i++) {
    if (["format", "version", "exportedAt", "recipes", "categories", "trash"].indexOf(topKeys[i]) < 0)
      return fail("Champ inconnu dans le fichier : « " + topKeys[i] + " ».");
  }
  if (data.format !== FORMAT)
    return fail("Ce fichier n’est pas une sauvegarde MES RECETTES AIR FRYER.");
  if (data.version !== 1 && data.version !== 2 && data.version !== 3 &&
      data.version !== 4 && data.version !== 5 && data.version !== 6)
    return fail("Version de format incompatible : " + JSON.stringify(data.version) +
      " (versions acceptées : 1, 2, 3, 4, 5 et 6).");
  if (data.exportedAt !== undefined && typeof data.exportedAt !== "string")
    return fail("Le champ exportedAt doit être un texte.");
  if (!Array.isArray(data.recipes))
    return fail("La liste des recettes est absente ou invalide.");
  /* W20-04 : refuser les structures hybrides — catégories et corbeille
     n’existent qu’au format 3 ; les ignorer serait une perte silencieuse. */
  if (data.version < 3 && (data.categories !== undefined || data.trash !== undefined))
    return fail("Structure hybride refusée : ce fichier est déclaré au format " + data.version +
      " mais contient des catégories ou une corbeille, qui n’existent qu’à partir du format 3. Rien n’a été modifié.");
  var categoryIds = [];
  if (data.version >= 3) {
    if (!Array.isArray(data.categories))
      return fail("La liste des catégories est absente ou invalide.");
    var categoryNames = [];
    for (var c = 0; c < data.categories.length; c++) {
      var cat = data.categories[c];
      if (!cat || typeof cat !== "object" || Array.isArray(cat) ||
          typeof cat.id !== "string" || !cat.id.trim() ||
          typeof cat.name !== "string" || !cat.name.trim() ||
          Object.keys(cat).length !== 2)
        return fail("Catégorie n°" + (c + 1) + " invalide (identifiant et nom en textes attendus).");
      if (categoryIds.indexOf(cat.id) >= 0)
        return fail("Identifiant de catégorie en double : « " + cat.id + " ».");
      var normalized = cat.name.trim().toLowerCase();
      if (categoryNames.indexOf(normalized) >= 0)
        return fail("Catégorie en double : « " + cat.name + " ».");
      categoryIds.push(cat.id);
      categoryNames.push(normalized);
    }
    if (!Array.isArray(data.trash))
      return fail("La corbeille est absente ou invalide.");
  }

  var recipeKeys = data.version === 1
    ? ["id", "title", "subtitle", "preparation", "tiles", "timeline", "vigilance"]
    : data.version === 2
      ? ["id", "title", "subtitle", "ingredients", "preparation", "tiles", "timeline", "vigilance", "observations"]
      : data.version === 3
        ? ["id", "title", "subtitle", "ingredients", "preparation", "tiles", "timeline", "vigilance", "observations", "categoryId", "favorite"]
        : data.version === 4
          ? ["id", "title", "subtitle", "ingredients", "preparation", "tiles", "timeline", "vigilance", "observations", "categoryIds", "favorite", "servings", "status", "lastTried", "nextAdjustments", "totalCost"]
          : data.version === 5
            ? ["id", "title", "subtitle", "ingredients", "preparation", "tiles", "timeline", "vigilance", "observations", "categoryIds", "favorite", "servings", "status", "lastTried", "nextAdjustments", "totalCost", "cookingProgram"]
            : ["id", "title", "subtitle", "ingredients", "preparation", "tiles", "timeline", "vigilance", "observations", "categoryIds", "favorite", "servings", "status", "lastTried", "nextAdjustments", "totalCost", "cookingProgram", "rating", "estimatedTotalMinutes"];
  var seenIds = [];
  var allRecipes = data.recipes.slice();
  if (data.version >= 3) {
    for (var tr = 0; tr < data.trash.length; tr++) {
      var entry = data.trash[tr];
      if (!entry || typeof entry !== "object" || Array.isArray(entry) ||
          typeof entry.deletedAt !== "string" || !entry.recipe ||
          Object.keys(entry).length !== 2)
        return fail("Entrée de corbeille n°" + (tr + 1) + " invalide.");
      allRecipes.push(entry.recipe);
    }
  }
  for (var r = 0; r < allRecipes.length; r++) {
    var rec = allRecipes[r];
    var where = "Recette n°" + (r + 1);
    if (!rec || typeof rec !== "object" || Array.isArray(rec))
      return fail(where + " invalide : ce n’est pas un objet.");
    var keys = Object.keys(rec);
    for (var k = 0; k < keys.length; k++) {
      if (recipeKeys.indexOf(keys[k]) < 0)
        return fail(where + " invalide : champ inconnu « " + keys[k] + " ».");
    }
    if (rec.estimatedTotalMinutes != null && !validMinutes(rec.estimatedTotalMinutes))
      return fail(where + " invalide. La durée totale estimée doit être un nombre entier positif de minutes.");
    if (typeof rec.id !== "string" || !rec.id.trim())
      return fail(where + " invalide : identifiant manquant ou incorrect.");
    if (seenIds.indexOf(rec.id) >= 0)
      return fail("Identifiant en double : « " + rec.id + " » apparaît plusieurs fois. Fichier refusé, rien n’a été modifié.");
    seenIds.push(rec.id);
    where = "Recette « " + (typeof rec.title === "string" && rec.title ? rec.title : rec.id) + " »";
    if (typeof rec.title !== "string" || !rec.title.trim())
      return fail(where + " invalide : titre manquant.");
    if (rec.subtitle !== undefined && typeof rec.subtitle !== "string")
      return fail(where + " invalide : le sous-titre doit être un texte.");
    if (data.version === 3) {
      if (rec.categoryId !== null && categoryIds.indexOf(rec.categoryId) < 0)
        return fail(where + " invalide : catégorie inconnue.");
      if (typeof rec.favorite !== "boolean")
        return fail(where + " invalide : le statut favori doit être vrai ou faux.");
    }
    if (data.version >= 4) {
      if (!Array.isArray(rec.categoryIds) ||
          rec.categoryIds.some(function (id) { return categoryIds.indexOf(id) < 0; }) ||
          new Set(rec.categoryIds).size !== rec.categoryIds.length)
        return fail(where + " invalide : catégories inconnues ou en double.");
      if (typeof rec.favorite !== "boolean")
        return fail(where + " invalide : le statut favori doit être vrai ou faux.");
      if (rec.servings !== null &&
          (!Number.isInteger(rec.servings) || rec.servings < 1 || rec.servings > 100))
        return fail(where + " invalide : le nombre de personnes doit être un entier entre 1 et 100, ou vide.");
      if (rec.status !== null && ["a-tester", "testee", "validee"].indexOf(rec.status) < 0)
        return fail(where + " invalide : statut inconnu.");
      if (rec.lastTried !== null && !isValidDateString(rec.lastTried))
        return fail(where + " invalide : la date du dernier essai doit être une date valide.");
      if (typeof rec.nextAdjustments !== "string")
        return fail(where + " invalide : les ajustements doivent être un texte.");
      if (rec.totalCost !== null &&
          (typeof rec.totalCost !== "number" || !isFinite(rec.totalCost) ||
           rec.totalCost < 0 || rec.totalCost > 100000))
        return fail(where + " invalide : le coût total doit être un montant positif ou vide.");
    }
    if (data.version >= 5 &&
        rec.cookingProgram !== null &&
        ["independantes", "sync", "match"].indexOf(rec.cookingProgram) < 0)
      return fail(where + " invalide : programmation des cuissons inconnue.");
    if (data.version === 6 &&
        rec.rating !== null &&
        (!Number.isInteger(rec.rating) || rec.rating < 1 || rec.rating > 5))
      return fail(where + " invalide : la note personnelle doit être un entier entre 1 et 5, ou vide.");
    var lists = data.version === 1
      ? ["preparation", "vigilance"]
      : ["ingredients", "preparation", "vigilance", "observations"];
    for (var l = 0; l < lists.length; l++) {
      if (!isStringArray(rec[lists[l]]))
        return fail(where + " invalide : « " + lists[l] + " » doit être une liste de textes.");
    }
    if (!Array.isArray(rec.tiles))
      return fail(where + " invalide : les tuiles de cuisson sont absentes.");
    var tileIds = [];
    for (var t = 0; t < rec.tiles.length; t++) {
      var tile = rec.tiles[t];
      if (!tile || typeof tile !== "object" || Array.isArray(tile))
        return fail(where + " invalide : tuile n°" + (t + 1) + " incorrecte.");
      var tileKeys = data.version >= 5
        ? ["id", "kind", "title", "mode", "temp", "coreFood", "coreTemp", "lines"]
        : ["id", "kind", "title", "mode", "temp", "lines"];
      var tKeys = Object.keys(tile);
      for (var tk = 0; tk < tKeys.length; tk++) {
        if (tileKeys.indexOf(tKeys[tk]) < 0)
          return fail(where + " invalide : champ inconnu « " + tKeys[tk] + " » dans une tuile.");
      }
      if (typeof tile.id !== "string" || !tile.id.trim())
        return fail(where + " invalide : identifiant de tuile manquant.");
      if (tileIds.indexOf(tile.id) >= 0)
        return fail(where + " invalide : identifiant de tuile en double « " + tile.id + " ».");
      tileIds.push(tile.id);
      if (TILE_KINDS.indexOf(tile.kind) < 0)
        return fail(where + " invalide : couleur de tuile inconnue « " + tile.kind + " ».");
      if (typeof tile.title !== "string" || !tile.title.trim())
        return fail(where + " invalide : titre de tuile manquant.");
      if (typeof tile.mode !== "string" || typeof tile.temp !== "string")
        return fail(where + " invalide : mode et température doivent être des textes.");
      if (data.version >= 5 &&
          (typeof tile.coreFood !== "string" || typeof tile.coreTemp !== "string"))
        return fail(where + " invalide : aliment et température à cœur doivent être des textes.");
      if (!Array.isArray(tile.lines))
        return fail(where + " invalide : lignes de cuisson absentes dans une tuile.");
      for (var ln = 0; ln < tile.lines.length; ln++) {
        var line = tile.lines[ln];
        if (!line || typeof line !== "object" || Array.isArray(line) ||
            typeof line.label !== "string" || typeof line.value !== "string" ||
            Object.keys(line).length !== 2)
          return fail(where + " invalide : ligne de cuisson incorrecte (aliment et durée en textes attendus).");
      }
    }
    if (!Array.isArray(rec.timeline))
      return fail(where + " invalide : la chronologie est absente.");
    for (var s = 0; s < rec.timeline.length; s++) {
      var step = rec.timeline[s];
      if (!step || typeof step !== "object" || Array.isArray(step) ||
          typeof step.time !== "string" || typeof step.text !== "string")
        return fail(where + " invalide : étape de chronologie incorrecte (moment et instructions en textes attendus).");
      var sKeys = Object.keys(step);
      for (var sk = 0; sk < sKeys.length; sk++) {
        if (["time", "title", "text"].indexOf(sKeys[sk]) < 0)
          return fail(where + " invalide : champ inconnu « " + sKeys[sk] + " » dans une étape.");
      }
      if (step.title !== undefined && typeof step.title !== "string")
        return fail(where + " invalide : le titre d’étape doit être un texte.");
    }
  }
  return { ok: true };
}

/* Migration sans perte vers le format 6 (lot 6, notation A09) :
   - format 5 : tout est préservé, rating démarre à null, aucune note
     attribuée automatiquement ;
   - format 1 : ingrédients et observations démarrent vides ;
   - formats 1 et 2 : catégories initiales proposées, aucune catégorie,
     aucun favori ni aucune nouvelle information attribués ;
   - format 3 : categoryId devient categoryIds (liste, vide si null),
     favoris, catégories et corbeille intégralement préservés ;
   - nouvelles informations facultatives : null / texte vide, jamais inventées ;
   - format 4 : tout est préservé, cookingProgram démarre à null et chaque
     tuile reçoit coreFood/coreTemp vides, aucune programmation ni aucune
     température à cœur attribuées automatiquement, rating à null. */
function migrateRecipeTo6(r, version) {
  var copy;
  if (version === 1) {
    copy = {
      id: r.id, title: r.title, subtitle: r.subtitle || "",
      ingredients: [], preparation: r.preparation, tiles: r.tiles,
      timeline: r.timeline.map(function (s) {
        return { time: s.time, title: s.title || "", text: s.text };
      }),
      vigilance: r.vigilance, observations: []
    };
  } else {
    copy = clone(r);
  }
  if (version === 5) {
    copy.rating = null;
  } else if (version === 4) {
    copy.cookingProgram = null;
    copy.rating = null;
  } else {
    copy.categoryIds = version === 3
      ? (r.categoryId ? [r.categoryId] : [])
      : [];
    delete copy.categoryId;
    copy.favorite = version === 3 ? r.favorite : false;
    copy.servings = null;
    copy.status = null;
    copy.lastTried = null;
    copy.nextAdjustments = "";
    copy.totalCost = null;
    copy.cookingProgram = null;
    copy.rating = null;
  }
  copy.tiles = copy.tiles.map(function (t) {
    var tile = clone(t);
    if (tile.coreFood === undefined) tile.coreFood = "";
    if (tile.coreTemp === undefined) tile.coreTemp = "";
    return tile;
  });
  return copy;
}
function migrateData(data) {
  if (data.version === FORMAT_VERSION) return data;
  return {
    format: FORMAT,
    version: FORMAT_VERSION,
    categories: data.version >= 3 ? clone(data.categories) : defaultCategories(),
    trash: data.version >= 3
      ? data.trash.map(function (e) {
          return { recipe: migrateRecipeTo6(e.recipe, data.version), deletedAt: e.deletedAt };
        })
      : [],
    recipes: data.recipes.map(function (r) { return migrateRecipeTo6(r, data.version); })
  };
}

/* ---------- Stockage local (W01, W05) ----------
   - Première utilisation : carnet initial créé.
   - Données présentes mais illisibles/invalides : JAMAIS écrasées ;
     l’écran de récupération propose l’export brut et une réinitialisation explicite.
   - Toute écriture est vérifiée par relecture ; un échec est annoncé, jamais masqué. */
function rawStorageGet(key) {
  try { return { ok: true, value: localStorage.getItem(key) }; }
  catch (e) { return { ok: false, error: e }; }
}
function canonicalNotebook(value) {
  function stable(v) {
    if (Array.isArray(v)) return v.map(stable);
    if (v && typeof v === "object") {
      var sorted = Object.create(null);
      Object.keys(v).sort().forEach(function (k) {
        sorted[k] = stable(v[k]);
      });
      return sorted;
    }
    return v;
  }
  var copy = clone(value);
  // Date d'export = métadonnée, pas le contenu du carnet.
  delete copy.exportedAt;
  return JSON.stringify(stable(copy));
}
/* V1.1.9 : distinguer structure lisible et restauration effectivement autorisée.
   Un seul contrôle C10 partagé avec la restauration, actif ET corbeille. */
function notebookCookingError(notebook) {
  var invalid = notebook.recipes.concat(notebook.trash.map(function (entry) {
    return entry.recipe;
  })).find(function (recipe) { return !!cookingControlsError(recipe.tiles); });
  return invalid ? "« " + invalid.title + " ». " + cookingControlsError(invalid.tiles).message : null;
}
function safetyCookingError(item) {
  return item.status === "valid" ? notebookCookingError(migrateData(clone(item.data))) : null;
}
function safetyContent(raw) {
  var item = parseSafetyValue(raw);
  return item.status === "valid" ? canonicalNotebook(migrateData(clone(item.data))) : null;
}
function addSafetyValue(bundle, raw, newest) {
  if (raw === null) return;
  var content = safetyContent(raw);
  if (content === null) {
    var item = parseSafetyValue(raw);
    var actual = item.status === "raw" ? item.raw : raw;
    if (!bundle.raw.some(function (v) {
      var p = parseSafetyValue(v);
      return (p.status === "raw" ? p.raw : v) === actual;
    })) bundle.raw.push(raw);
    return;
  }
  var duplicate = bundle.backups.findIndex(function (value) {
    return safetyContent(value) === content;
  });
  if (duplicate >= 0) {
    if (newest && duplicate !== 0) {
      bundle.backups.unshift(bundle.backups.splice(duplicate, 1)[0]);
    }
    return;
  }
  if (newest) bundle.backups.unshift(raw);
  else bundle.backups.push(raw);
  // Toujours garder le carnet qui vient d'être remplacé.
  // Si possible, garder aussi une copie réellement restaurable plutôt
  // qu'une seconde copie nécessitant une correction C10.
  if (newest && bundle.backups.length > 2 &&
      safetyCookingError(parseSafetyValue(bundle.backups[1])) &&
      !safetyCookingError(parseSafetyValue(bundle.backups[2])))
    bundle.backups.splice(1, 1);
  bundle.backups = bundle.backups.slice(0, 2);
}
function readNotebookBundle() {
  var got = rawStorageGet(BUNDLE_KEY);
  if (!got.ok) return got;
  if (got.value !== null) {
    bundleSeen = true;
    try {
      var bundle = JSON.parse(got.value);
      if (!bundle || bundle.version !== 1 ||
          !(bundle.active === null || typeof bundle.active === "string") ||
          !Array.isArray(bundle.backups) || bundle.backups.length > 2 ||
          !bundle.backups.every(function (raw) {
            return typeof raw === "string" && safetyContent(raw) !== null;
          }) || !Array.isArray(bundle.raw) ||
          !bundle.raw.every(function (raw) { return typeof raw === "string"; }))
        throw new Error("Enveloppe interne invalide");
      bundle.backups = bundle.backups.filter(function (raw, i, all) {
        return all.findIndex(function (other) { return safetyContent(other) === safetyContent(raw); }) === i;
      });
      return { ok: true, value: bundle, fingerprint: got.value, legacy: false };
    } catch (e) { return { ok: false, error: e, corruptRaw: got.value }; }
  }
  // Aucun repli vers des données anciennes après apparition de l'enveloppe.
  if (bundleSeen) return { ok: false, error: new Error("Enveloppe précédemment observée désormais absente.") };
  var active = rawStorageGet(STORAGE_KEY);
  var safety = rawStorageGet(SAFETY_KEY);
  var previous = rawStorageGet(SAFETY_PREV_KEY);
  if (!active.ok || !safety.ok || !previous.ok)
    return { ok: false, error: active.error || safety.error || previous.error };
  var legacy = { version: 1, active: active.value, backups: [], raw: [] };
  addSafetyValue(legacy, safety.value, false);
  addSafetyValue(legacy, previous.value, false);
  return { ok: true, value: legacy, legacy: true,
    fingerprint: JSON.stringify([active.value, safety.value, previous.value]) };
}
function storageGet(key) {
  if (key !== STORAGE_KEY && key !== SAFETY_KEY && key !== SAFETY_PREV_KEY)
    return rawStorageGet(key);
  var bundle = readNotebookBundle();
  if (!bundle.ok) return bundle;
  return { ok: true, value: key === STORAGE_KEY ? bundle.value.active :
    (bundle.value.backups[key === SAFETY_KEY ? 0 : 1] || null) };
}
function storageSet(key, value) {
  // Seul le carnet atomique et la session sont inscriptibles, sous verrou.
  if (!writeLockHeld || (key !== BUNDLE_KEY && key !== SESSION_KEY))
    return { ok: false, phase: "write", error: new Error("Écriture sans verrou interdite.") };
  try { localStorage.setItem(key, value); if (key === BUNDLE_KEY) bundleSeen = true; }
  catch (e) { return { ok: false, phase: "write", error: e }; }
  var back = rawStorageGet(key);
  if (!back.ok || back.value !== value)
    return { ok: false, phase: "verify",
      error: back.error || new Error("La relecture après écriture ne correspond pas aux données enregistrées.") };
  return { ok: true };
}

/* V1.1.6 C01 : un seul verrou natif, sans file ni autre régime.
   Aucun acteur ne peut écrire via le mécanisme historique. */
var WRITE_LOCK_NAME = "mes-recettes-air-fryer-ecriture";
var writeLockHeld = false;
var writeRequestInFlight = false;
var gestureRevision = 0;
function invalidateWriteGesture() { gestureRevision += 1; }
function webLocksAvailable() {
  try { return typeof navigator !== "undefined" && !!navigator.locks &&
    typeof navigator.locks.request === "function"; }
  catch (e) { return false; }
}
function writeRefused(text) {
  var el = document.getElementById("write-protection-notice");
  if (el) {
    var label = document.getElementById("write-protection-text");
    (label || el).textContent = text;
    el.hidden = false;
  }
  return false;
}
function clearWriteRefusal() {
  var el = document.getElementById("write-protection-notice");
  if (el) el.hidden = true;
}
function captureWriteGesture(el) {
  var revision = gestureRevision;
  var screen = app && app.firstElementChild;
  var targetDraft = draft;
  var targetSession = activeCookingSession;
  var targetImport = pendingImport;
  var targetData = data;
  return function () {
    return revision === gestureRevision &&
      (!el || el.isConnected !== false) &&
      (!app || app.firstElementChild === screen) &&
      targetDraft === draft && targetSession === activeCookingSession &&
      targetImport === pendingImport && targetData === data &&
      !document.hidden;
  };
}
function withWriteLock(fn, stillCurrent) {
  if (writeRequestInFlight || writeLockHeld)
    return writeRefused("Un enregistrement est déjà en cours. Rien n’a été ajouté à une file d’attente ; refais ton geste.");
  if (!webLocksAvailable())
    return writeRefused("Protection d’écriture indisponible : enregistrement refusé. Tes données restent intactes.");
  var current = stillCurrent || captureWriteGesture();
  var invoked = false;
  var result;
  writeRequestInFlight = true;
  try {
    result = navigator.locks.request(WRITE_LOCK_NAME,
      { mode: "exclusive", ifAvailable: true }, function (lock) {
        if (!lock) return writeRefused("Enregistrement refusé : une autre vue utilise le carnet. Refais ton geste après sa libération.");
        if (!current()) return writeRefused("Action annulée : son écran ou sa saisie a changé. Rien n’a été exécuté ; refais ton geste.");
        invoked = true;
        writeLockHeld = true;
        clearWriteRefusal();
        try { return fn(); }
        finally { writeLockHeld = false; }
      });
  } catch (e) {
    writeRequestInFlight = false;
    if (invoked) { notebookWriteUncertain = true; cookingSessionBlocked = "read"; }
    return writeRefused(invoked ? "Action interrompue : relis le carnet avant de réessayer." :
      "Protection d’écriture refusée : aucune écriture. Refais ton geste.");
  }
  return Promise.resolve(result).catch(function () {
    // Le callback ne sera jamais rappelé, même s'il a levé une exception.
    if (invoked) {
      notebookWriteUncertain = true;
      cookingSessionBlocked = "read";
    }
    return writeRefused(invoked ? "Action interrompue : relis le carnet et la session avant de réessayer." :
      "Protection d’écriture refusée : aucune écriture. Refais ton geste.");
  }).finally(function () { writeRequestInFlight = false; });
}
/* Seules les commandes persistantes prennent le verrou.
   Saisie, lecture, navigation et listes de courses restent libres. */
var WRITE_GESTURE_IDS = [
  "btn-save", "btn-heart", "btn-cat-add",
  "btn-retry-migration", "btn-retry-save", "btn-import-confirm",
  "btn-session-reset-checks", "btn-session-persist-retry",
  "btn-cooking-skip-prep", "btn-cooking-done",
  "btn-cooking-prev", "btn-cooking-next"
];
function gestureNeedsWriteLock(el, type) {
  if (type !== "click" || !el) return false;
  if (WRITE_GESTURE_IDS.indexOf(el.id) >= 0) return true;
  if (!el.getAttribute) return false;
  return ["data-heart", "data-rating", "data-trash-restore", "data-cooking-step"].some(function (attr) {
      return el.getAttribute(attr) !== null;
    }) || (el.getAttribute("data-ingredient-index") !== null &&
      cookingSession && cookingSession.active);
}
// Un second contact peut toucher un autre bouton après le changement de carte.
var lastGuideContact = null;
function sessionGuideButton(el) { return /^btn-cooking-/.test(el.id || "") || (el.getAttribute && el.getAttribute("data-cooking-step") != null); }
function bindGesture(el, type, fn) {
  if (!el || typeof el.addEventListener !== "function") return;
  el.addEventListener(type, function (event) {
    if (type === "click" && event && event.detail > 0 && sessionGuideButton(el)) {
      var last = lastGuideContact;
      var confirmStep = el.id === "btn-cooking-done";
      var navigationStep = el.id === "btn-cooking-prev" || el.id === "btn-cooking-next";
      if (last && last.session === cookingSession &&
          performance.now() - last.at < 350 &&
          ((confirmStep && last.id === "btn-cooking-done") || (navigationStep && last.id === el.id) ||
            Math.hypot(event.clientX - last.x, event.clientY - last.y) < 32)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      lastGuideContact = (confirmStep || navigationStep || el.getAttribute("data-cooking-step") != null) ? {at: performance.now(), x: event.clientX,
        y: event.clientY, session: cookingSession, id: el.id} : null;
    }
    if (!gestureNeedsWriteLock(el, type)) {
      if (type === "click" || type === "change" || type === "input")
        invalidateWriteGesture();
      return fn(event);
    }
    // La carte parente ne doit pas recevoir le clic avant le verrou asynchrone.
    if (el.getAttribute && el.getAttribute("data-heart") !== null && event)
      event.stopPropagation();
    return withWriteLock(function () { return fn(event); }, captureWriteGesture(el));
  });
}
/* V1.1.4 C01/M04 : état du carnet stocké par rapport à cette vue.
   "ok" inchangé et constaté ; "changed" autre vue ; "unreadable"
   lecture impossible ; "unknown" dernière valeur inconnue après
   une écriture à relecture échouée. Hors "ok", aucune écriture ni
   export du carnet courant ne part de l’état en mémoire : une
   lecture impossible n’autorise jamais une écriture à l’aveugle. */
function notebookFreshness() {
  if (lastKnownNotebookRaw === undefined || lastKnownBundleRaw === undefined) return "unknown";
  var got = readNotebookBundle();
  if (!got.ok) return "unreadable";
  return got.value.active !== lastKnownNotebookRaw ||
    got.fingerprint !== lastKnownBundleRaw ? "changed" : "ok";
}
function notebookChangedExternally() {
  return notebookFreshness() === "changed";
}
/* V1.1.4 C01 : la fiche du brouillon a-t-elle changé entre le
   carnet en mémoire et le carnet réel relu ? Même fiche modifiée,
   restaurée, mise en corbeille ou apparue : brouillon obsolète.
   Autre recette créée ailleurs ou nouvelle recette en saisie :
   la fiche visée est inchangée, la saisie reste enregistrable
   sur le carnet actualisé, sans fusion. */
function draftBecameObsolete(freshData) {
  if (!draft) return false;
  if (!freshData) return true;
  var after = freshData.recipes.find(function (r) { return r.id === draft.id; });
  if (draftIsNew) return !!after || freshData.trash.some(function (e) {
    return e.recipe.id === draft.id;
  });
  return !after || draftBaseline !== JSON.stringify(after);
}
/* V1.1.3 C01/M04, renforcé V1.1.4 : arrêt clair et relecture.
   Carnet changé dans une autre vue, écriture précédente
   incertaine, état inconnu ou lecture impossible : l’action est
   bloquée avant exécution et jamais rejouée, le carnet réel est
   relu et adopté quand c’est possible, Michel refait son geste
   sur lui. Une saisie d’éditeur est conservée ; si sa fiche a
   changé, le brouillon devient obsolète et son enregistrement
   reste bloqué jusqu’à décision explicite. */
function blockIfNotebookStale(sessionResult) {
  if (importWriteUncertain()) return blockWhileImportUncertain();
  var freshness = notebookFreshness();
  if (!notebookWriteUncertain && freshness === "ok") return false;
  var uncertain = notebookWriteUncertain ||
    freshness === "unknown";
  var fresh = loadState();
  if (fresh.status === "unavailable") {
    notebookWriteUncertain = true;
    notice = { type: "err", text: uncertain
      ? "Action bloquée et non rejouée : l’enregistrement " +
        "précédent est incertain et le carnet ne peut toujours " +
        "pas être relu sur cet appareil. Aucune écriture ni " +
        "export du carnet courant n’est autorisé avant cette " +
        "relecture, pour ne rien écraser ni présenter comme " +
        "fiable. Réessaie quand le stockage redevient accessible."
      : freshness === "unreadable"
      ? "Action bloquée et non rejouée : le carnet ne peut pas " +
        "être relu sur cet appareil, donc son véritable état " +
        "n’est pas constaté. Rien n’a été écrit ni exporté à " +
        "l’aveugle ; réessaie quand le stockage redevient " +
        "accessible."
      : "Action bloquée et non rejouée : le carnet a changé " +
        "dans une autre vue et sa relecture est impossible pour " +
        "le moment. Rien n’a été écrasé ; réessaie quand le " +
        "stockage redevient accessible." };
    if (sessionResult !== undefined) notice = sessionReadNotice(sessionResult, false);
    if (typeof pendingImport !== "undefined" && pendingImport)
      renderImportPreview();
    else if (typeof state !== "undefined" && state &&
        state.status === "corrupt") renderRecovery();
    else if (typeof data !== "undefined" && data) renderHome();
    return true;
  }
  var hadUnsaved = unsavedChanges;
  var hadDraftEntry = !!(draft && draftDirty);
  var obsolete = draftBecameObsolete(fresh.data);
  leaveCookingView();
  endShoppingSession();
  state = fresh;
  data = fresh.data;
  notebookReadable =
    fresh.status === "ok" || fresh.status === "first";
  notebookWriteUncertain = false;
  unsavedChanges = false;
  if (fresh.status === "ok" && !fresh.error)
    migrationBlocked = false;
  if (fresh.status === "corrupt") {
    if (draft) draftObsolete = true;
    pendingImport = null;
  } else if (obsolete) {
    draftObsolete = true;
  }
  notice = { type: "err", text: "Action bloquée et non rejouée : " +
    (uncertain
      ? "le résultat de l’enregistrement précédent devait être vérifié."
      : freshness === "unreadable"
      ? "la lecture du carnet a échoué."
      : "le carnet a changé dans une autre vue depuis son " +
        "ouverture.") +
    " Le carnet réel vient d’être relu et adopté ci-dessous ; " +
    "refais ton geste sur lui. Rien n’a été écrasé." +
    (hadUnsaved
      ? " L’ancien affichage provisoire a été remplacé par le carnet relu."
      : "") +
    (draftObsolete && fresh.status !== "corrupt"
      ? " Ta saisie en cours dans l’éditeur est conservée, mais " +
        "elle partait de l’ancienne fiche : ce brouillon est " +
        "obsolète et ne peut plus être enregistré, même en " +
        "réappuyant sur Enregistrer. Ouvre l’éditeur et choisis " +
        "explicitement de repartir de la recette actualisée."
      : hadDraftEntry && fresh.status !== "corrupt"
      ? " Ta saisie en cours dans l’éditeur est conservée : " +
        "la fiche visée n’a pas changé, elle pourra être " +
        "enregistrée sur le carnet actualisé."
      : "") };
  if (sessionResult !== undefined) notice = sessionReadNotice(sessionResult, true);
  currentTab = "recettes";
  if (fresh.status === "corrupt") renderRecovery();
  else renderHome();
  return true;
}
/* Le contrôle du réaffichage ne peut annuler une action déjà exécutée. */
function sessionReadNotice(verified, reread) {
  return { type: "err", text: (verified
    ? "Progression de cuisine enregistrée et vérifiée. "
    : "La conservation du dernier geste de cuisine n’a pas pu être confirmée. ") +
    (reread ? "Le carnet a été relu avant le retour à l’accueil. "
      : "Le carnet reste à relire avant la reprise. ") +
    (verified ? "Reprends la session à son état enregistré. "
      : "Consulte l’état de la session et, si proposé, utilise Réessayer l’enregistrement ou Relire la session. ") +
    "Ne répète pas ce geste simplement à cause de cette alerte." };
}
function originalNotebookUnread() {
  /* W90-01 : lecture du carnet original échouée au démarrage
     (stockage inaccessible) et données provisoires affichées.
     notebookReadable/state sont déclarés plus bas ; pendant le
     premier loadState(), state n’existe pas encore et la migration
     sécurisée comme le premier enregistrement restent possibles. */
  return !notebookLoading && !notebookReadable &&
    typeof state !== "undefined" &&
    !!state && state.status === "unavailable";
}
function saveData(data, opts) {
  /* W90-01 filet central : tant que le carnet original n’a pas été
     relu et adopté, aucune écriture du carnet ne part des données
     provisoires — même si setItem répondait alors que la lecture
     échoue, ce qui écraserait le vrai carnet avant l’erreur. */
  if (originalNotebookUnread())
    return { ok: false, phase: "write", error: new Error(
      "carnet original non relu : écriture bloquée pour ne rien écraser depuis les données provisoires") };
  /* W60-02 résiduel : tant que l’écriture d’un import est incertaine
     (pendingImport.writeUncertain), aucune autre écriture du carnet ne
     doit partir de l’ancien carnet en mémoire et écraser la recette
     peut-être déjà enregistrée. La confirmation d’import elle-même
     n’est pas concernée : elle ne réécrit qu’après constat par
     relecture, état incertain alors levé. */
  if (importWriteUncertain())
    return { ok: false, phase: "write", error: new Error(
      "enregistrement incertain en cours : relecture du carnet requise avant toute autre écriture") };
  /* W21-01 : tant que la migration n’est pas sécurisée, aucune écriture ne
     doit remplacer le carnet original. Seule la nouvelle tentative de
     migration sécurisée (retryMigration) peut écrire. */
  if (migrationBlocked)
    return { ok: false, phase: "write", error: new Error("migration non sécurisée : écriture bloquée pour préserver le carnet original") };
  /* V1.1.3 M04 filet central : tant qu’une écriture précédente
     est incertaine, aucune autre écriture du carnet ne part de
     l’état en mémoire. L’import individuel garde son mécanisme
     propre W60-02 (opts.importWrite) et ne pose pas cet état. */
  if (notebookWriteUncertain && !(opts && opts.importWrite))
    return { ok: false, phase: "write", error: new Error(
      "enregistrement précédent incertain : relecture du carnet requise avant toute autre écriture") };
  /* V1.1.4 C01/M04 filet central : carnet changé dans une autre
     vue, état inconnu ou lecture impossible, l’écriture issue de
     l’état en mémoire est arrêtée avant tout écrasement, jamais
     tentée à l’aveugle. L’import individuel, qui ne réécrit
     qu’après constat par relecture, garde son mécanisme W60-02. */
  var freshness = notebookFreshness();
  if (freshness !== "ok")
    return { ok: false,
      phase: freshness === "changed" ? "conflict" : "unreadable",
      error: new Error(freshness === "changed"
        ? "le carnet a changé dans une autre vue depuis son ouverture : écriture arrêtée pour ne rien écraser, relis le carnet"
        : "le véritable état du carnet n’a pas pu être relu et vérifié : écriture arrêtée pour ne rien écraser à l’aveugle, relis le carnet") };
  if (!writeLockHeld)
    return { ok: false, phase: "write", error: new Error("Verrou d’écriture requis.") };
  var check = validateData(data);
  if (!check.ok || data.version !== FORMAT_VERSION)
    return { ok: false, phase: "write", error: new Error("Carnet invalide : " + (check.error || "format incorrect")) };
  var raw = JSON.stringify(data);
  var live = readNotebookBundle();
  if (!live.ok) return { ok: false, phase: "unreadable", error: live.error };
  if (live.fingerprint !== lastKnownBundleRaw || live.value.active !== lastKnownNotebookRaw)
    return { ok: false, phase: "conflict", error: new Error("Carnet modifié : relis-le.") };
  var bundle = live.value;
  // La sécurité est intégrée à la même écriture atomique, jamais pré-écrite.
  // Seuls une restauration, une migration ou une réinitialisation la font évoluer.
  if (opts && opts.preserve && bundle.active !== null) {
    var old = bundle.active;
    var oldData;
    try { oldData = JSON.parse(old); } catch (e) {}
    var oldValid = oldData && validateData(oldData).ok;
    if (!oldValid || canonicalNotebook(oldData) !== canonicalNotebook(data)) {
      bundle.backups = bundle.backups.filter(function (value) {
        return safetyContent(value) !== canonicalNotebook(data);
      });
      addSafetyValue(bundle, JSON.stringify(oldValid
        ? { savedAt: new Date().toISOString(), data: oldData }
        : { savedAt: new Date().toISOString(), raw: old }), true);
    }
  }
  bundle.active = raw;
  var encoded = JSON.stringify(bundle);
  var res = storageSet(BUNDLE_KEY, encoded);
  if (res.ok) {
    lastKnownNotebookRaw = raw;
    lastKnownBundleRaw = encoded;
    if (!(opts && opts.importWrite)) notebookWriteUncertain = false;
  } else if (res.phase === "verify") {
    lastKnownNotebookRaw = undefined;
    lastKnownBundleRaw = undefined;
    if (!(opts && opts.importWrite)) notebookWriteUncertain = true;
  }
  return res;
}
function retryMigration() {
  if (blockWhileImportUncertain()) return false;
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  if (!migrationBlocked) return true;
  migrationBlocked = false;
  var written = saveData(data, { preserve: true });
  if (!written.ok) {
    migrationBlocked = true;
    notice = { type: "err", text: written.phase === "verify"
      ? "Migration incertaine : relis le carnet pour constater son état réel."
      : "Migration non enregistrée : carnet original et sauvegardes inchangés (" + written.error.message + ")." };
    return false;
  }
  unsavedChanges = false;
  state.error = null;
  notebookReadable = true;
  notice = { type: "ok", text: "Migration sécurisée réussie : carnet original sauvegardé, carnet migré enregistré." };
  return true;
}
var notebookLoading = false; /* W90-01 : pendant loadState(), les
   écritures partent du carnet réellement lu (premier enregistrement,
   migration sécurisée après préservation), jamais du provisoire. */
function loadState() {
  notebookLoading = true;
  try { return loadStateInner(); }
  finally { notebookLoading = false; }
}
function loadStateInner() {
  var got = readNotebookBundle();
  if (!got.ok) {
    if (got.corruptRaw !== undefined)
      return { status: "corrupt", data: null, raw: got.corruptRaw,
        error: "Le stockage interne est illisible. Exporte son contenu brut ; aucune écriture n’est autorisée tant que son état ne peut pas être constaté." };
    return { status: "unavailable", data: clone(SEED), raw: null,
      error: "Le stockage local est inaccessible sur cet appareil." };
  }
  lastKnownNotebookRaw = got.value.active;
  lastKnownBundleRaw = got.fingerprint;
  if (got.value.active === null)
    return { status: "first", data: clone(SEED), raw: null, error: null };
  var raw = got.value.active;
  var parsed;
  try { parsed = JSON.parse(raw); }
  catch (e) {
    return { status: "corrupt", data: null, raw: raw,
      error: "Les données enregistrées sur cet appareil sont illisibles (JSON invalide)." };
  }
  var check = validateData(parsed);
  if (!check.ok)
    return { status: "corrupt", data: null, raw: raw,
      error: "Les données enregistrées sur cet appareil sont invalides : " + check.error };
  if (parsed.version === FORMAT_VERSION) {
    migrationBlocked = false;
    return { status: "ok", data: parsed, raw: raw, error: null };
  }
  var migrated = migrateData(parsed);
  var migratedCheck = validateData(migrated);
  migrationBlocked = true;
  return { status: "ok", data: migrated, raw: raw,
    error: migratedCheck.ok ? "Migration sécurisée requise." :
      "Migration interrompue : " + migratedCheck.error };
}

/* ---------- État et navigation (W12) ---------- */
var app = document.getElementById("app");
var navEl = document.getElementById("bottom-nav");
var migrationBlocked = false; /* W21-01 : migration non sécurisée, écritures bloquées */
var notebookReadable = false; /* W60-03 : carnet original lu (ou relu) avec succès */
/* W60-02 résiduel : réutiliser l’état d’incertitude existant de l’import
   (pendingImport.writeUncertain, déclaré plus bas) pour empêcher toute
   navigation ou écriture concurrente tant que la relecture n’a pas
   constaté l’état réel du carnet. Le chemin de résolution reste la
   prévisualisation : « Relire le carnet et vérifier » / « Annuler après
   relecture », réessayables si la relecture échoue encore. */
function importWriteUncertain() {
  return !!(pendingImport && pendingImport.writeUncertain);
}
function blockWhileImportUncertain() {
  if (!importWriteUncertain()) return false;
  notice = { type: "err", text: "Navigation et écritures bloquées : " +
    "l’enregistrement de la recette importée est incertain. Relis le " +
    "carnet depuis cette prévisualisation pour constater son état réel " +
    "avant toute autre navigation ou écriture." };
  renderImportPreview();
  return true;
}
/* W90-01 : exiger une relecture réussie et l’adoption du véritable
   carnet avant de réautoriser les écritures. L’action tentée sur les
   données provisoires est bloquée et JAMAIS rejouée automatiquement :
   Michel refait son geste sur le vrai carnet. Carnet corrompu relu :
   écran de récupération existant, restauration/réinitialisation
   explicites préservées, rien écrasé avant. Format ancien relu :
   migration sécurisée existante sur le vrai original. */
function blockUntilOriginalNotebookReread() {
  if (!originalNotebookUnread()) return false;
  var fresh = loadState();
  draft = null; draftIsNew = false; draftDirty = false;
    draftObsolete = false;
  pendingImport = null;
  /* V1.1.0 : la session de cuisine est indépendante du carnet ;
     quitter la vue ne l’efface jamais en silence (T07). */
  leaveCookingView();
  endShoppingSession();
  if (fresh.status === "ok" || fresh.status === "first") {
    state = fresh;
    data = fresh.data;
    notebookReadable = true;
    unsavedChanges = false;
    notice = { type: "err", text: "Action bloquée et non rejouée : ton " +
      "carnet original n’avait pas pu être lu au démarrage. Il vient " +
      "d’être relu et adopté ci-dessous ; refais ton geste sur ton " +
      "vrai carnet. Rien n’a été écrasé." };
    currentTab = "recettes";
    renderHome();
    return true;
  }
  if (fresh.status === "corrupt") {
    state = fresh;
    data = null;
    notebookReadable = false;
    notice = { type: "err", text: "Action bloquée et non rejouée : la " +
      "relecture montre des données illisibles sur cet appareil. " +
      "Rien n’a été écrasé ; utilise l’écran de récupération." };
    renderRecovery();
    return true;
  }
  state = fresh;
  data = fresh.data;
  notebookReadable = false;
  notice = { type: "err", text: "Action bloquée : ton carnet original " +
    "n’a toujours pas pu être relu sur cet appareil. Les données " +
    "affichées sont provisoires et aucune écriture n’est autorisée " +
    "depuis elles, pour ne rien écraser. Réessaie quand le stockage " +
    "redevient accessible." };
  currentTab = "recettes";
  renderHome();
  return true;
}
var state = null;
state = loadState();
var data = state.data;
notebookReadable = state.status === "ok" || state.status === "first";
var notice = null;
var currentTab = "recettes";
var unsavedChanges = false; /* W12-03 : modifications en mémoire non encore enregistrées */
/* migrationBlocked est déclaré avant loadState() ci-dessus (W21-01) */
var swStatus = { state: "inconnu", detail: "Vérification en cours…" };
var searchQuery = "";
var filterFavorites = false;
var filterCategoryId = "";
// Un état interne distinct des identifiants importés, non enregistré.
var UNCATEGORIZED_FILTER = Symbol("sans catégorie");
var filterMaxMinutes = 0;
var homeShowAll = false;
var filterStatus = "";
/* P14 : panneau des filtres catégorie/statut, fermé par défaut ;
   l’état d’ouverture vit en mémoire et survit aux réaffichages de
   l’accueil (recherche, changement de filtre), sans rien enregistrer. */
var filtersPanelOpen = false;
/* Lot 5 + V1.1.0 — session de cuisine.
   Coches ingrédients (B04) et étapes (D03) jamais écrites dans la
   recette ni le carnet. V1.1.0 T07 : dès l’entrée en mode cuisine,
   la session devient la session active unique, conservée
   temporairement sous SESSION_KEY (clé distincte, hors sauvegardes
   et exports) : recette, étape courante et coches
   survivent à la navigation, à l’interruption et à la fermeture.
   T08 : seule la fin explicite (confirmée) l’efface et remet tout
   à zéro. Commencer sur une autre recette alors qu’une session est
   active demande confirmation, jamais d’écrasement silencieux.
   Avant l’entrée en mode cuisine, les coches de fiche restent une
   session d’affichage éphémère, comme au lot 5.
   D08 : maintien de l’écran allumé facultatif, uniquement en mode
   cuisine, libéré à chaque sortie du mode ; mécanisme inchangé. */
var cookingSession = null;       /* session affichée (active ou éphémère) */
var activeCookingSession = null; /* session active conservée (T07) */
var cookingSessionPersistFailed = false;
/* W110-03 : "read" = session enregistrée non lue (lecture échouée),
   "invalid" = contenu illisible ; dans les deux cas aucune écriture
   de session ne doit la remplacer en silence. */
var cookingSessionBlocked = null;
/* W111-01 : effacement tenté mais vérification impossible, l’état
   réel est incertain — ni terminée ni toujours active ne peut être
   annoncé. Même blocage W110-03 (cookingSessionBlocked = "read") :
   aucune écriture ni suppression avant relecture réussie. */
var cookingSessionEraseUncertain = false;
/* V1.1.3 C01 variante session : dernière valeur de session connue
   de cette vue et changement constaté dans une autre vue. Même
   blocage W110-03 : aucune écriture ni suppression avant
   relecture, une session terminée ailleurs n’est jamais recréée. */
var lastKnownSessionRaw = undefined;
var cookingSessionChangedExternally = false;
function newCookingSession(id, title) {
  return {
    recipeId: id, recipeTitle: title || "", recipeFingerprint: "",
    active: false,
    gesture: 0, stepIndex: 0, prepIndex: 0, guidePhase: "preparation",
    preparationFingerprint: "", donePreparation: {}, inCookingMode: false,
    checkedIngredients: {}, doneSteps: {},
    timerStartedAt: null, timerAccumulatedMs: 0, timerRunning: false,
    wakeLockWanted: false, wakeLock: null, wakeLockPending: null,
    wakeLockState: wakeLockSupported() ? "off" : "unavailable"
  };
}
function sanitizeSessionChecks(obj) {
  var out = {};
  if (obj && typeof obj === "object")
    Object.keys(obj).forEach(function (k) {
      if (/^\d+$/.test(k) && obj[k] === true) out[k] = true;
    });
  return out;
}
/* W110-01 : empreinte simple du seul contenu auquel les coches se
   rapportent par position — lignes d’ingrédients et étapes de la
   chronologie (moment, intitulé, texte). Titre, tuiles/réglages,
   note, favori, catégories, prix et statut n’y figurent pas : les
   changer pendant une session ne bloque rien. Aucun rapprochement
   ni recalcul des coches : en cas de différence, décision explicite
   du cuisinier (coches remises à zéro ou fin de session). */
function cookingRecipeFingerprint(recipe) {
  if (!recipe) return "";
  var content = JSON.stringify({
    ingredients: recipe.ingredients || [],
    timeline: (recipe.timeline || []).map(function (step) {
      return { time: step.time || "", title: step.title || "",
        text: step.text || "" };
    })
  });
  var hash = 5381;
  for (var i = 0; i < content.length; i++)
    hash = ((hash << 5) + hash + content.charCodeAt(i)) >>> 0;
  return "fp" + content.length + "-" + hash.toString(16);
}
/* La préparation et la chronologie gardent deux espaces de coches.
   Les positions de cuisson historiques ne changent donc jamais. */
function preparationFingerprint(recipe) {
  return JSON.stringify(recipe ? recipe.preparation || [] : []);
}
function guidedSteps(recipe) {
  var steps = (recipe.preparation || []).map(function (line, i) {
    return { phase: "preparation", localIndex: i, text: line };
  });
  (recipe.timeline || []).forEach(function (step, i) {
    steps.push({ phase: "cuisson", localIndex: i, text: step.text,
      time: step.time, title: step.title });
  });
  /* Conserver les indices de la recette pour les coches existantes.
     Un repère horaire seul ne donne aucune consigne à exécuter. */
  return steps.filter(function (st) {
    return (st.title || "").trim() || (st.text || "").trim();
  });
}
function guidedIndex(session, steps) {
  var matches = steps.filter(function (st) { return st.phase === session.guidePhase; });
  if (!matches.length) return 0;
  var local = session.guidePhase === "preparation" ? session.prepIndex : session.stepIndex;
  var current = matches.find(function (st) { return st.localIndex >= local; });
  if (current) return steps.indexOf(current);
  var last = steps.indexOf(matches[matches.length - 1]);
  return Math.min(last + 1, steps.length - 1);
}
function setGuidedIndex(session, steps, index) {
  var step = steps[index];
  if (!step) return;
  session.gesture = 0; session.guidePhase = step.phase;
  if (step.phase === "preparation") session.prepIndex = step.localIndex;
  else session.stepIndex = step.localIndex;
}
function guideChecks(session, step) {
  return step.phase === "preparation" ? session.donePreparation : session.doneSteps;
}
function guideDone(session, step) {
  return !!guideChecks(session, step)[step.localIndex];
}
function cookingSessionHasProgress(session) {
  return !!session && (session.gesture > 0 || session.stepIndex > 0 ||
    Object.keys(session.checkedIngredients || {}).length > 0 ||
    Object.keys(session.doneSteps || {}).length > 0 ||
    session.prepIndex > 0 || Object.keys(session.donePreparation || {}).length > 0);
}
function cookingSessionIncompatible(session, recipe) {
  if (!session || !session.active || !recipe ||
      session.recipeId !== recipe.id) return false;
  /* Session d’avant W110-01, sans empreinte : si une progression
     existe, son attribution est invérifiable, même décision exigée ;
     sans progression, l’empreinte est adoptée à la reprise. */
  if (!session.recipeFingerprint)
    return cookingSessionHasProgress(session);
  return session.recipeFingerprint !== cookingRecipeFingerprint(recipe) ||
    (session.preparationFingerprint !== "" &&
      session.preparationFingerprint !== preparationFingerprint(recipe));
}
function readStoredCookingSession() {
  var got = storageGet(SESSION_KEY);
  if (!got.ok) return { status: "read", session: null, raw: undefined };
  if (got.value === null)
    return { status: "none", session: null, raw: null };
  var parsed;
  try { parsed = JSON.parse(got.value); }
  catch (e) { return { status: "invalid", session: null, raw: got.value }; }
  if (!parsed || parsed.version !== 1 ||
      typeof parsed.recipeId !== "string" || !parsed.recipeId)
    return { status: "invalid", session: null, raw: got.value };
  var session = newCookingSession(parsed.recipeId,
    typeof parsed.recipeTitle === "string" ? parsed.recipeTitle : "");
  session.active = true;
  session.recipeFingerprint =
    typeof parsed.recipeFingerprint === "string"
      ? parsed.recipeFingerprint : "";
  session.stepIndex = Number.isInteger(parsed.stepIndex) &&
    parsed.stepIndex >= 0 ? parsed.stepIndex : 0;
  session.checkedIngredients =
    sanitizeSessionChecks(parsed.checkedIngredients);
  session.doneSteps = sanitizeSessionChecks(parsed.doneSteps);
  /* Une session V1.1.x reprend sa cuisson, sans cocher la préparation. */
  session.guidePhase = parsed.guidePhase === "preparation" ? "preparation" : "cuisson";
  session.gesture = [1,2].includes(parsed.gesture) ? parsed.gesture : 0;
  session.prepIndex = Number.isInteger(parsed.prepIndex) && parsed.prepIndex >= 0
    ? parsed.prepIndex : 0;
  session.donePreparation = sanitizeSessionChecks(parsed.donePreparation);
  session.preparationFingerprint = typeof parsed.preparationFingerprint === "string"
    ? parsed.preparationFingerprint : "";
  session.timerAccumulatedMs =
    typeof parsed.timerAccumulatedMs === "number" &&
    isFinite(parsed.timerAccumulatedMs) &&
    parsed.timerAccumulatedMs > 0 ? parsed.timerAccumulatedMs : 0;
  session.timerRunning = parsed.timerRunning === true &&
    typeof parsed.timerStartedAt === "number" &&
    isFinite(parsed.timerStartedAt);
  session.timerStartedAt = session.timerRunning
    ? parsed.timerStartedAt : null;
  return { status: "ok", session: session, raw: got.value };
}
function loadStoredCookingSession() {
  var read = readStoredCookingSession();
  /* W110-03 : lecture échouée ou contenu illisible, la session
     enregistrée est signalée et conservée telle quelle ; elle ne
     sera ni remplacée ni effacée sans relecture réussie constatant
     son état réel, ou effacement explicite du contenu illisible. */
  cookingSessionBlocked =
    (read.status === "read" || read.status === "invalid")
      ? read.status : null;
  cookingSessionEraseUncertain = false;
  cookingSessionChangedExternally = false;
  if (read.status !== "read") lastKnownSessionRaw = read.raw;
  return read.session;
}
function rereadCookingSession() {
  var read = readStoredCookingSession();
  if (read.status === "read" || read.status === "invalid") {
    cookingSessionBlocked = read.status;
    /* Contenu constaté illisible : l’état réel est connu, seul
       l’effacement explicite W110-03 reste possible. */
    if (read.status === "invalid") {
      cookingSessionEraseUncertain = false;
      cookingSessionChangedExternally = false;
      lastKnownSessionRaw = read.raw;
    }
    notice = { type: "err", text: "Session de cuisine toujours " +
      "non lue sur cet appareil : rien n’a été écrasé. Réessaie la " +
      "relecture quand le stockage redevient accessible." };
    return false;
  }
  /* État réel constaté et adopté ; l’action bloquée n’est jamais
     rejouée automatiquement, le cuisinier refait son geste.
     W111-02 : libérer le maintien de l’écran de la session en
     mémoire AVANT de la remplacer, demande en cours comprise —
     aucun verrou orphelin ne survit à la relecture. */
  releaseCookingWakeLock(cookingSession);
  if (activeCookingSession &&
      activeCookingSession !== cookingSession)
    releaseCookingWakeLock(activeCookingSession);
  if (cookingSession) cookingSession.inCookingMode = false;
  if (activeCookingSession) activeCookingSession.inCookingMode = false;
  cookingSessionBlocked = null;
  cookingSessionEraseUncertain = false;
  cookingSessionChangedExternally = false;
  lastKnownSessionRaw = read.raw;
  cookingSessionPersistFailed = false;
  activeCookingSession = read.session;
  cookingSession = read.session;
  notice = { type: "ok", text: read.session
    ? "Session de cuisine relue : son état réel est affiché " +
      "ci-dessous, rien n’a été écrasé."
    : "Relecture réussie : aucune session de cuisine n’est " +
      "enregistrée sur cet appareil." };
  return true;
}
function persistCookingSession() {
  if (!activeCookingSession) return true;
  /* W110-03 filet central : tant que la session enregistrée n’a pas
     été relue, aucune écriture ne peut l’écraser. */
  if (cookingSessionBlocked) {
    cookingSessionPersistFailed = true;
    return false;
  }
  /* V1.1.4 C01 : session changée ou terminée dans une autre vue,
     ou lecture impossible, l’écriture issue de l’ancienne vue
     est arrêtée avant tout écrasement ou recréation silencieuse,
     jamais tentée à l’aveugle. */
  var storedNow = storageGet(SESSION_KEY);
  if (!storedNow.ok || lastKnownSessionRaw === undefined ||
      storedNow.value !== lastKnownSessionRaw) {
    cookingSessionBlocked = "read";
    cookingSessionChangedExternally = storedNow.ok &&
      lastKnownSessionRaw !== undefined;
    cookingSessionPersistFailed = true;
    notice = { type: "err", text: cookingSessionChangedExternally
      ? "La session de cuisine a changé ou s’est terminée dans " +
        "une autre vue : écriture arrêtée, elle ne sera pas " +
        "recréée en silence. Relis la session pour constater " +
        "son état réel."
      : "La session de cuisine ne peut pas être relue sur cet " +
        "appareil : écriture arrêtée pour ne rien écraser ni " +
        "recréer à l’aveugle. Relis la session pour constater " +
        "son état réel." };
    return false;
  }
  var session = activeCookingSession;
  var sessionRaw = JSON.stringify({
    version: 1, recipeId: session.recipeId,
    recipeTitle: session.recipeTitle || "",
    recipeFingerprint: session.recipeFingerprint || "",
    stepIndex: session.stepIndex,
    checkedIngredients: session.checkedIngredients,
    doneSteps: session.doneSteps,
    gesture: session.gesture, guidePhase: session.guidePhase, prepIndex: session.prepIndex,
    donePreparation: session.donePreparation,
    preparationFingerprint: session.preparationFingerprint,
    timerStartedAt: session.timerStartedAt,
    timerAccumulatedMs: session.timerAccumulatedMs,
    timerRunning: session.timerRunning,
    updatedAt: new Date().toISOString()
  });
  if (!writeLockHeld) {
    cookingSessionPersistFailed = true;
    return false;
  }
  var res = storageSet(SESSION_KEY, sessionRaw);
  if (res.ok) lastKnownSessionRaw = sessionRaw;
  else if (res.phase === "verify") lastKnownSessionRaw = undefined;
  cookingSessionPersistFailed = !res.ok;
  /* W110-03 : écriture faite mais relecture de vérification
     impossible, l’état réel est incertain — mêmes blocage et
     relecture exigée qu’une lecture échouée. */
  if (!res.ok && res.phase === "verify")
    cookingSessionBlocked = "read";
  return res.ok;
}
function cookingSessionPersistWarningHtml() {
  /* W110-04 : avertissement durable, présent dans le DOM dès
     l’affichage (masqué si tout va bien) pour apparaître
     immédiatement, sans réaffichage, dès qu’une conservation
     échoue — fiche, accueil et mode cuisine. Il persiste tant
     qu’un enregistrement réussi ne l’a pas levé. */
  if (cookingSessionBlocked) return "";
  return '<div class="notice err cooking-session-persist-warning' +
    (cookingSessionPersistFailed ? "" : " hidden") +
    '" id="session-persist-warning" role="alert">' +
    "Modification de session n’a pas pu être conservée sur cet " +
    "appareil : la session reste utilisable maintenant, mais une " +
    "fermeture peut perdre ce changement. " +
    '<button class="btn small-btn cooking-session-retry" ' +
    'id="btn-session-persist-retry" type="button">' +
    "Réessayer l’enregistrement</button></div>";
}
function updateSessionPersistWarning() {
  var el = document.getElementById("session-persist-warning");
  if (!el) return;
  if (cookingSessionPersistFailed) el.classList.remove("hidden");
  else el.classList.add("hidden");
}
function cookingSessionBlockedHtml() {
  if (!cookingSessionBlocked) return "";
  var invalid = cookingSessionBlocked === "invalid";
  var uncertain = cookingSessionEraseUncertain;
  var writeUncertain = !invalid && !uncertain && cookingSessionPersistFailed &&
    lastKnownSessionRaw === undefined;
  var changed = cookingSessionChangedExternally && !invalid;
  var html = '<section class="card cooking-session-banner ' +
    'cooking-session-blocked no-print" ' +
    'aria-label="Session de cuisine non lue">' +
    '<div class="cooking-session-title">' +
    (invalid ? "Session de cuisine illisible"
      : uncertain || writeUncertain ? "Session de cuisine à relire"
      : changed ? "Session de cuisine modifiée ailleurs"
      : "Session de cuisine non lue") + "</div>" +
    '<p class="hint">' + (changed
      ? "La session a changé ou s’est terminée dans une autre " +
        "vue : l’écriture issue de cette vue a été arrêtée et " +
        "rien n’a été recréé en silence. Relis la session pour " +
        "constater son état réel avant de reprendre ou de " +
        "commencer une session."
      : uncertain
      ? "L’effacement de la session n’a pas pu être vérifié : " +
        "son état réel est incertain, elle n’est annoncée ni " +
        "terminée ni toujours active. Aucune écriture ni " +
        "suppression de session n’est possible avant une " +
        "relecture réussie constatant son état réel."
      : writeUncertain
      ? "La dernière modification de session a peut-être été enregistrée, " +
        "mais sa vérification a échoué. Son état réel est incertain. " +
        "Relis la session pour retrouver sa progression réelle avant toute " +
        "autre action. Ne répète pas le geste."
      : "La session enregistrée n’a pas pu être lue " +
        "sur cet appareil. Elle est conservée telle quelle et ne " +
        "sera pas remplacée en silence : relis-la pour constater " +
        "son état réel avant de commencer ou reprendre une " +
        "session.") + "</p>" +
    '<div class="cooking-session-actions">' +
    '<button class="btn primary cooking-session-btn" ' +
    'id="btn-session-reread" type="button">' +
    "Relire la session</button>";
  if (invalid)
    html += '<button class="btn danger cooking-session-btn" ' +
      'id="btn-session-erase-invalid" type="button">' +
      "Effacer cette session illisible</button>";
  return html + "</div></section>";
}
function eraseStoredCookingSession() {
  /* W110-02/W111-01 : effacement vérifié par relecture, comme les
     écritures. Trois issues seulement : "erased" (absence
     constatée), "failed" (session constatée toujours présente,
     réessai possible) et "uncertain" (vérification impossible,
     état réel inconnu — jamais annoncé comme certain). */
  if (!writeLockHeld) return "failed";
  var before = storageGet(SESSION_KEY);
  if (!before.ok || lastKnownSessionRaw === undefined ||
      before.value !== lastKnownSessionRaw) return "uncertain";
  try { localStorage.removeItem(SESSION_KEY); }
  catch (e) { /* relecture constate l'état réel */ }
  var back = storageGet(SESSION_KEY);
  if (!back.ok) return "uncertain";
  return back.value === null ? "erased" : "failed";
}
/* Lot 6 — G01 liste de courses : coches uniquement en mémoire, jamais
   écrites dans la recette ni le carnet. La session vit tant qu’on reste
   sur la fiche ou sa liste ; quitter la fiche la remet à zéro. */
var shoppingSession = null;
function ensureShoppingSession(id) {
  if (shoppingSession && shoppingSession.recipeId !== id)
    shoppingSession = null;
  if (!shoppingSession)
    shoppingSession = { recipeId: id, checked: {} };
  return shoppingSession;
}
function endShoppingSession() { shoppingSession = null; }
function wakeLockSupported() {
  return typeof navigator !== "undefined" && !!navigator.wakeLock &&
    typeof navigator.wakeLock.request === "function";
}
function ensureCookingSession(id, title) {
  if (cookingSession && cookingSession.recipeId === id) {
    if (title && !originalNotebookUnread()) cookingSession.recipeTitle = title;
    return cookingSession;
  }
  if (activeCookingSession && activeCookingSession.recipeId === id) {
    /* W111-02 : aucun verrou orphelin lors d’un remplacement. */
    releaseCookingWakeLock(cookingSession);
    if (cookingSession) cookingSession.inCookingMode = false;
    cookingSession = activeCookingSession;
    if (title && !originalNotebookUnread()) cookingSession.recipeTitle = title;
    return cookingSession;
  }
  /* Fiche d’une autre recette : session d’affichage éphémère, la
     session active éventuelle reste conservée telle quelle.
     W111-02 : libérer le maintien de la session remplacée. */
  releaseCookingWakeLock(cookingSession);
  if (cookingSession) cookingSession.inCookingMode = false;
  cookingSession = newCookingSession(id, title);
  return cookingSession;
}
function activateCookingSession(session, title, recipe) {
  if (title) session.recipeTitle = title;
  if (recipe) {
    session.recipeFingerprint = cookingRecipeFingerprint(recipe);
    session.preparationFingerprint = preparationFingerprint(recipe);
    var steps = guidedSteps(recipe);
    var position = guidedIndex(session, steps), savedGesture = session.gesture;
    setGuidedIndex(session, steps, position);
    if (!position && guideTemplate(recipe,steps[0]) === 1) session.gesture = savedGesture || 0;
  }
  session.active = true;
  if (cookingSession && cookingSession !== session) {
    releaseCookingWakeLock(cookingSession);
    cookingSession.inCookingMode = false;
  }
  if (activeCookingSession && activeCookingSession !== session) {
    releaseCookingWakeLock(activeCookingSession);
    activeCookingSession.inCookingMode = false;
  }
  activeCookingSession = session;
  cookingSession = session;
  persistCookingSession();
  return session;
}
function releaseCookingWakeLock(session) {
  /* W111-02 : libère le verrou de la session visée (par défaut la
     session affichée), y compris avant son remplacement en
     mémoire ; une demande en cours sera libérée à l’octroi car
     l’état repasse à "off" et la session n’est plus en mode. */
  session = session || cookingSession;
  if (!session) return;
  var lock = session.wakeLock;
  session.wakeLock = null;
  /* W80-02 : une demande encore en cours n’est pas annulable, mais
     son octroi ultérieur sera libéré immédiatement (voir
     requestCookingWakeLock) car le mode est quitté ou l’option
     désactivée entre-temps. */
  if (session.wakeLockState === "on" ||
      session.wakeLockState === "pending")
    session.wakeLockState = "off";
  if (lock) {
    try {
      var released = lock.release();
      if (released && released.catch) released.catch(function () {});
    } catch (e) { /* libération déjà faite par le système : rien à faire */ }
  }
}
function leaveCookingView() {
  /* Navigation ou interruption : la session active est conservée
     (T07), seule la vue éphémère est abandonnée ; le maintien de
     l’écran est libéré comme à chaque sortie du mode cuisine. */
  if (!cookingSession) return;
  cookingSession.inCookingMode = false;
  releaseCookingWakeLock();
  if (!cookingSession.active) cookingSession = null;
}
/* V1.1.3 C01 : la session stockée diffère-t-elle de la dernière
   valeur connue de cette vue ? Constaté avant toute suppression,
   pour ne pas effacer à l’aveugle l’état d’une autre vue. */
function cookingSessionChangedInStorage() {
  return cookingSessionFreshness() === "changed";
}
function blockCookingSessionChanged() {
  cookingSessionBlocked = "read";
  cookingSessionChangedExternally = true;
  notice = { type: "err", text: "La session de cuisine a " +
    "changé ou s’est terminée dans une autre vue : suppression " +
    "arrêtée, rien n’a été effacé à l’aveugle. Relis la session " +
    "pour constater son état réel." };
  return false;
}
/* V1.1.4 C01 : avant toute action de cuisine, vérifier le carnet
   ET la session stockés. Changement ailleurs, état incertain ou
   lecture impossible : action bloquée avant exécution, jamais
   déjà accomplie puis annoncée non rejouée. */
function cookingSessionFreshness() {
  if (lastKnownSessionRaw === undefined) return "unknown";
  var got = storageGet(SESSION_KEY);
  if (!got.ok) return "unreadable";
  return got.value !== lastKnownSessionRaw ? "changed" : "ok";
}
function blockCookingActionIfStale(id) {
  if (blockUntilOriginalNotebookReread()) return true;
  if (blockIfNotebookStale()) return true;
  if (!activeCookingSession) return false;
  if (cookingSessionBlocked) {
    renderRecipe(id);
    return true;
  }
  var freshness = cookingSessionFreshness();
  if (freshness === "ok") return false;
  cookingSessionBlocked = "read";
  cookingSessionChangedExternally = freshness === "changed";
  notice = { type: "err", text: freshness === "changed"
    ? "Action bloquée et non rejouée : la session de cuisine a " +
      "changé ou s’est terminée dans une autre vue. Rien n’a " +
      "été modifié ; relis la session ci-dessous pour constater " +
      "son état réel, puis refais ton geste."
    : "Action bloquée et non rejouée : la session de cuisine ne " +
      "peut pas être relue sur cet appareil, son véritable état " +
      "n’est pas constaté. Rien n’a été modifié ni recréé à " +
      "l’aveugle ; relis la session ci-dessous." };
  renderRecipe(id);
  return true;
}
function endCookingSession() {
  /* T08/W110-02/W111-01 : fin explicite uniquement (appelée après
     confirmation). Tant que l’état réel n’est pas constaté par
     une relecture réussie, aucune suppression non plus : un
     effacement à vérification échouée ne doit ni recréer ni
     effacer en aveugle. L’effacement est ensuite tenté et
     vérifié : constaté sans effet, la session reste active et un
     nouvel essai est possible ; vérification impossible, l’état
     est incertain et annoncé comme tel, jamais comme certain. */
  if (cookingSessionBlocked) {
    notice = { type: "err", text: cookingSessionEraseUncertain
      ? "L’effacement de la session n’a pas pu être vérifié : " +
        "son état réel est incertain. Relis la session pour le " +
        "constater avant toute écriture ou suppression."
      : "La session enregistrée n’a pas pu être lue : relis-la " +
        "pour constater son état réel avant de la terminer." };
    return false;
  }
  if (cookingSessionChangedInStorage())
    return blockCookingSessionChanged();
  if (cookingSessionFreshness() !== "ok") {
    cookingSessionBlocked = "read";
    notice = { type: "err", text: "La session de cuisine ne peut " +
      "pas être relue sur cet appareil : suppression arrêtée pour " +
      "ne rien effacer à l’aveugle. Relis la session pour " +
      "constater son état réel avant de la terminer." };
    return false;
  }
  var erased = eraseStoredCookingSession();
  if (erased === "uncertain") {
    cookingSessionBlocked = "read";
    cookingSessionEraseUncertain = true;
    lastKnownSessionRaw = undefined;
    notice = { type: "err", text: "L’effacement de la session " +
      "n’a pas pu être vérifié sur cet appareil : son état réel " +
      "est incertain, elle n’est annoncée ni terminée ni " +
      "toujours active. Relis la session pour constater son " +
      "état réel ; aucune écriture ni suppression n’est " +
      "possible avant cette relecture." };
    return false;
  }
  if (erased !== "erased") {
    notice = { type: "err", text: "La session de cuisine n’a pas " +
      "pu être effacée sur cet appareil : elle est toujours " +
      "active et n’est pas terminée. Réessaie « Terminer la " +
      "session » quand le stockage redevient accessible." };
    return false;
  }
  /* W111-02 : maintien de l’écran libéré à la fin de session,
     session affichée et session active si elles diffèrent. */
  releaseCookingWakeLock(cookingSession);
  if (cookingSession) cookingSession.inCookingMode = false;
  if (activeCookingSession &&
      activeCookingSession !== cookingSession) {
    releaseCookingWakeLock(activeCookingSession);
    activeCookingSession.inCookingMode = false;
  }
  activeCookingSession = null;
  /* Une session d’affichage éphémère d’une autre fiche survit :
     seule la session active terminée est remise à zéro. */
  if (cookingSession && cookingSession.active) cookingSession = null;
  cookingSessionPersistFailed = false;
  /* Effacement vérifié : l’état réel est établi, plus de blocage. */
  cookingSessionBlocked = null;
  cookingSessionEraseUncertain = false;
  cookingSessionChangedExternally = false;
  lastKnownSessionRaw = null;
  return true;
}
function confirmEndCookingSession(rerender) {
  if (!activeCookingSession) return false;
  var title = activeCookingSession.recipeTitle || "cette recette";
  if (!window.confirm("Terminer la session de cuisine de « " + title +
      " » et remettre coches et progression à zéro ? " +
      "La recette ne sera pas modifiée."))
    return false;
  return withWriteLock(function () {
    var ended = endCookingSession();
    if (ended) notice = { type: "ok", text: "Session de cuisine terminée et remise à zéro." };
    if (rerender) rerender(ended);
    return ended;
  });
}
function eraseInvalidCookingSession(rerender) {
  /* W110-03 : seul effacement possible sans relecture réussie,
     explicite et confirmé, du contenu constaté illisible. */
  if (cookingSessionBlocked !== "invalid") return false;
  if (!window.confirm("Effacer définitivement cette session de " +
      "cuisine illisible ? Son contenu ne peut pas être relu ; " +
      "aucune recette ne sera modifiée."))
    return false;
  return withWriteLock(function () {
    var result = eraseInvalidCookingSessionInner();
    if (rerender) rerender();
    return result;
  });
}
function eraseInvalidCookingSessionInner() {
  if (cookingSessionChangedInStorage())
    return blockCookingSessionChanged();
  if (cookingSessionFreshness() !== "ok") {
    cookingSessionBlocked = "read";
    cookingSessionChangedExternally = false;
    notice = { type: "err", text: "La session illisible ne peut " +
      "pas être relue sur cet appareil : suppression arrêtée pour " +
      "ne rien effacer à l’aveugle. Relis la session pour " +
      "constater son état réel." };
    return false;
  }
  var erasedInvalid = eraseStoredCookingSession();
  if (erasedInvalid === "uncertain") {
    /* W111-01 : même incertitude, même blocage jusqu’à relecture. */
    cookingSessionBlocked = "read";
    cookingSessionEraseUncertain = true;
    lastKnownSessionRaw = undefined;
    notice = { type: "err", text: "L’effacement de la session " +
      "illisible n’a pas pu être vérifié : son état réel est " +
      "incertain. Relis la session pour le constater avant " +
      "toute écriture ou suppression." };
    return false;
  }
  if (erasedInvalid !== "erased") {
    notice = { type: "err", text: "La session illisible n’a pas " +
      "pu être effacée sur cet appareil : elle est toujours là. " +
      "Réessaie quand le stockage redevient accessible." };
    return false;
  }
  cookingSessionBlocked = null;
  cookingSessionEraseUncertain = false;
  cookingSessionChangedExternally = false;
  lastKnownSessionRaw = null;
  cookingSessionPersistFailed = false;
  /* W111-02 : aucun verrou orphelin à l’effacement explicite. */
  releaseCookingWakeLock(cookingSession);
  if (cookingSession) cookingSession.inCookingMode = false;
  if (activeCookingSession &&
      activeCookingSession !== cookingSession) {
    releaseCookingWakeLock(activeCookingSession);
    activeCookingSession.inCookingMode = false;
  }
  activeCookingSession = null;
  if (cookingSession && cookingSession.active) cookingSession = null;
  notice = { type: "ok",
    text: "Session de cuisine illisible effacée." };
  return true;
}
function resumeSessionResettingChecks() {
  /* V1.1.3 M02 : remettre les coches à zéro exige le vrai carnet,
     jamais la recette d’exemple provisoire. */
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  if (activeCookingSession &&
      blockCookingActionIfStale(activeCookingSession.recipeId))
    return false;
  /* W110-01 : décision explicite du cuisinier — reprendre la
     session devenue incompatible en repartant des coches et de
     l’étape à zéro, sans aucun
     rapprochement avec les anciennes positions. */
  var session = activeCookingSession;
  if (!session) return false;
  var recipe = findRecipe(session.recipeId);
  if (!recipe) return false;
  var controls = cookingControlsError(recipe.tiles);
  if (controls) {
    notice = { type: "err", text: "Mode cuisine non repris : " + controls.message };
    renderRecipe(recipe.id);
    return false;
  }
  session.checkedIngredients = {};
  session.doneSteps = {};
  session.donePreparation = {};
  session.gesture = 0; session.prepIndex = 0;
  session.guidePhase = "preparation";
  session.stepIndex = 0;
  session.recipeTitle = recipe.title;
  session.recipeFingerprint = cookingRecipeFingerprint(recipe);
  session.preparationFingerprint = preparationFingerprint(recipe);
  if (cookingSession && cookingSession !== session) {
    releaseCookingWakeLock(cookingSession);
    cookingSession.inCookingMode = false;
  }
  cookingSession = session;
  renderCookingMode(recipe.id, persistCookingSession());
  return true;
}
function cookingSessionBannerHtml() {
  var html = cookingSessionBlockedHtml();
  /* W111-01 : état incertain, ne pas afficher la session comme
     « en cours » ni proposer de la terminer avant la relecture.
     V1.1.3 C01 : même retenue si elle a changé ailleurs. */
  if (cookingSessionBlocked) return html;
  if (!activeCookingSession) {
    if (html) html += cookingSessionPersistWarningHtml();
    return html;
  }
  var session = activeCookingSession;
  /* V1.1.3 M02 : carnet original non lu, la session réelle ne
     doit pas reprendre sur la recette d’exemple provisoire.
     Relecture du vrai carnet d’abord ; terminer reste possible,
     il ne dépend pas du carnet. */
  if (originalNotebookUnread()) {
    html += '<section class="card cooking-session-banner no-print" ' +
      'aria-label="Session de cuisine en cours">' +
      '<div class="cooking-session-title">Session de cuisine en cours</div>' +
      '<div class="cooking-session-recipe">' +
      esc(session.recipeTitle || "") + "</div>" +
      '<p class="hint">Ton carnet n’a pas pu être lu au ' +
      "démarrage : la reprise est bloquée pour ne pas cuisiner " +
      "sur la recette d’exemple affichée à titre provisoire. " +
      "Relis le carnet pour retrouver ta vraie recette, ses " +
      "réglages et ta progression.</p>" +
      cookingSessionPersistWarningHtml() +
      '<div class="cooking-session-actions">' +
      '<button class="btn primary cooking-session-btn" ' +
      'id="btn-session-notebook-reread" type="button">' +
      "Relire le carnet</button>" +
      '<button class="btn cooking-session-btn" ' +
      'id="btn-session-end" type="button">Terminer la session</button>' +
      "</div></section>";
    return html;
  }
  var recipe = (typeof data !== "undefined" && data)
    ? findRecipe(session.recipeId) : null;
  var title = recipe ? recipe.title : (session.recipeTitle || "");
  var incompatible = cookingSessionIncompatible(session, recipe);
  var details = [];
  if (!incompatible && recipe) {
    var steps = guidedSteps(recipe);
    if (steps.length) {
      var index = guidedIndex(session, steps);
      var doneCount = steps.filter(function (st) { return guideDone(session, st); }).length;
      details.push((steps[index].phase === "preparation" ? "Préparation" : "Cuisson / service") +
        " · Étape " + (index + 1) + " sur " + steps.length + " · " + doneCount + " confirmée(s)");
    }
  }
  html += '<section class="card cooking-session-banner no-print" ' +
    'aria-label="Session de cuisine en cours">' +
    '<div class="cooking-session-title">Session de cuisine en cours</div>' +
    '<div class="cooking-session-recipe">' + esc(title) + "</div>";
  if (details.length)
    html += '<div class="cooking-session-details">' +
      esc(details.join(" · ")) + "</div>";
  if (incompatible)
    html += '<p class="hint">La recette a changé depuis le début ' +
      "de cette session (ingrédients, préparation ou chronologie modifiés, " +
      "réorganisés ou restaurés) : la session est incompatible " +
      "avec son contenu actuel, et ses confirmations ne seront " +
      "pas attribuées à d’autres étapes ou ingrédients. " +
      "Reprends en remettant les coches à zéro, ou termine la " +
      "session ; sans décision, elle est conservée telle quelle.</p>";
  else if (!recipe)
    html += '<p class="hint">Cette recette n’est plus dans le carnet ' +
      "(corbeille ou restauration) : la session est conservée, " +
      "termine-la quand tu le décides.</p>";
  html += cookingSessionPersistWarningHtml();
  html += '<div class="cooking-session-actions">';
  if (recipe && incompatible && !cookingSessionBlocked)
    html += '<button class="btn primary cooking-session-btn" ' +
      'id="btn-session-reset-checks" type="button">' +
      "Reprendre, coches remises à zéro</button>";
  else if (recipe && !cookingSessionBlocked)
    html += '<button class="btn primary cooking-session-btn" ' +
      'id="btn-session-resume" type="button">Reprendre la session</button>';
  html += '<button class="btn cooking-session-btn" ' +
    'id="btn-session-end" type="button">Terminer la session</button>' +
    "</div></section>";
  return html;
}
function bindCookingSessionAlerts(rerender, retryRerender) {
  var reread = document.getElementById("btn-session-reread");
  if (reread) bindGesture(reread, "click", function () {
    rereadCookingSession();
    rerender();
  });
  var erase = document.getElementById("btn-session-erase-invalid");
  if (erase) bindGesture(erase, "click", function () {
    eraseInvalidCookingSession(rerender);
  });
  var retry = document.getElementById("btn-session-persist-retry");
  if (retry) bindGesture(retry, "click", function () {
    if (blockUntilOriginalNotebookReread() || blockIfNotebookStale()) return;
    var recipe = activeCookingSession && findRecipe(activeCookingSession.recipeId);
    if (!recipe || cookingSessionIncompatible(activeCookingSession, recipe)) {
      notice = { type: "err", text: "La session ne correspond plus à la recette actuelle. Aucune progression n’a été enregistrée. Choisis de reprendre avec les coches remises à zéro ou de terminer la session." };
      rerender();
      return;
    }
    var verified = persistCookingSession();
    if (!verified) { rerender(); return; }
    (retryRerender || rerender)(verified);
  });
}
function bindCookingSessionBanner(rerender) {
  bindCookingSessionAlerts(rerender);
  var notebookReread =
    document.getElementById("btn-session-notebook-reread");
  if (notebookReread)
    bindGesture(notebookReread, "click", function () {
      blockUntilOriginalNotebookReread();
    });
  var resume = document.getElementById("btn-session-resume");
  if (resume) bindGesture(resume, "click", function () {
    if (activeCookingSession)
      enterCookingMode(activeCookingSession.recipeId);
  });
  var reset = document.getElementById("btn-session-reset-checks");
  if (reset) bindGesture(reset, "click", function () {
    resumeSessionResettingChecks();
  });
  var end = document.getElementById("btn-session-end");
  if (end) bindGesture(end, "click", function () {
    /* W110-02 : réafficher en cas de fin ou d’échec, pour montrer
       l’erreur et la session toujours active ; annuler ne change
       rien à l’écran. */
    confirmEndCookingSession(rerender);
  });
}
function enterCookingMode(id) {
  /* V1.1.3 M02 : cuisiner exige la lecture du vrai carnet. */
  if (blockUntilOriginalNotebookReread()) return false;
  /* V1.1.3 C01 : jamais cuisiner ni écrire la session depuis
     une fiche périmée d’une autre vue ; relire d’abord. */
  if (blockIfNotebookStale()) return false;
  if (!data) { renderRecovery(); return false; }
  var r = findRecipe(id);
  if (!r) { renderHome(); return false; }
  var controls = cookingControlsError(r.tiles);
  if (controls) {
    notice = { type: "err", text: "Mode cuisine non démarré : " + controls.message };
    renderRecipe(id);
    return false;
  }
  /* W110-03 : session enregistrée non lue, aucune écriture avant
     relecture réussie. La tentative déclenche la relecture ; si
     elle réussit, l’état réel est adopté et l’action n’est pas
     rejouée automatiquement. */
  if (cookingSessionBlocked) {
    if (cookingSessionBlocked === "read") rereadCookingSession();
    else notice = { type: "err", text: "Session de cuisine " +
      "illisible conservée telle quelle : relis-la ou efface-la " +
      "explicitement ci-dessous avant de commencer une session." };
    renderRecipe(id);
    return false;
  }
  var switchSession = activeCookingSession && activeCookingSession.recipeId !== id;
  if (switchSession) {
    var otherTitle = activeCookingSession.recipeTitle ||
      "une autre recette";
    if (!window.confirm("Une session de cuisine est en cours sur « " +
        otherTitle + " ». La terminer et commencer une session sur « " +
        r.title + " » ? Ses coches et sa progression seront remis " +
        "à zéro, sans modifier aucune recette."))
      return false;
  }
  return withWriteLock(function () {
  if (blockUntilOriginalNotebookReread() || blockIfNotebookStale()) return false;
  if (cookingSessionChangedInStorage()) {
    blockCookingSessionChanged();
    renderRecipe(id);
    return false;
  }
  if (cookingSessionFreshness() !== "ok") {
    rereadCookingSession();
    renderRecipe(id);
    return false;
  }
  /* W110-02 : si l’effacement échoue, ne rien commencer. */
  if (switchSession && !endCookingSession()) { renderRecipe(id); return false; }
  if (activeCookingSession &&
      cookingSessionIncompatible(activeCookingSession, r)) {
    notice = { type: "err", text: "La recette a changé depuis le " +
      "début de cette session : elle est incompatible avec son " +
      "contenu actuel. Reprends en remettant les coches à zéro, " +
      "ou termine la session ci-dessous." };
    renderRecipe(id);
    return false;
  }
  var session = ensureCookingSession(r.id, r.title);
  activateCookingSession(session, r.title, r);
  renderCookingMode(r.id, !cookingSessionPersistFailed);
  return true;
  });
}
activeCookingSession = loadStoredCookingSession();
cookingSession = activeCookingSession;
function requestCookingWakeLock() {
  if (!cookingSession) return Promise.resolve(false);
  var session = cookingSession;
  /* W80-02 : une seule demande en vol à la fois. Appuis rapides,
     bascules et retour au premier plan pendant l’attente réutilisent
     la même demande : aucun verrou orphelin possible. */
  if (session.wakeLockPending) return session.wakeLockPending;
  if (session.wakeLock) return Promise.resolve(true);
  if (!wakeLockSupported()) {
    session.wakeLockState = "unavailable";
    return Promise.resolve(false);
  }
  session.wakeLockState = "pending";
  var pending;
  try {
    pending = navigator.wakeLock.request("screen").then(function (lock) {
      if (session.wakeLockPending === pending) session.wakeLockPending = null;
      if (cookingSession !== session || !session.inCookingMode ||
          !session.wakeLockWanted) {
        /* Sortie du mode, fin de session ou désactivation pendant la
           demande : libération immédiate dès l’octroi. */
        try {
          var releasedLate = lock.release();
          if (releasedLate && releasedLate.catch)
            releasedLate.catch(function () {});
        } catch (e) {}
        if (cookingSession === session) session.wakeLockState = "off";
        return false;
      }
      if (session.wakeLock && session.wakeLock !== lock) {
        try { session.wakeLock.release(); } catch (e) {}
      }
      session.wakeLock = lock;
      session.wakeLockState = "on";
      if (lock.addEventListener) bindGesture(lock, "release", function () {
        if (cookingSession === session && session.wakeLock === lock) {
          session.wakeLock = null;
          if (session.wakeLockState === "on") session.wakeLockState = "off";
          if (session.inCookingMode) renderCookingMode(session.recipeId);
        }
      });
      return true;
    }).catch(function () {
      if (session.wakeLockPending === pending) session.wakeLockPending = null;
      if (cookingSession === session)
        session.wakeLockState =
          (session.inCookingMode && session.wakeLockWanted)
            ? "refused" : "off";
      return false;
    });
  } catch (e) {
    session.wakeLockState = "refused";
    return Promise.resolve(false);
  }
  session.wakeLockPending = pending;
  return pending;
}
function cookingVisibilityChanged() {
  /* iOS libère le Wake Lock quand l’app passe en arrière-plan : au retour,
     le redemander si Michel l’avait activé et qu’il est toujours en mode
     cuisine. Sans blocage si la demande échoue. */
  if (!cookingSession || !cookingSession.inCookingMode ||
      !cookingSession.wakeLockWanted || cookingSession.wakeLock ||
      cookingSession.wakeLockPending) return;
  if (typeof document !== "undefined" && document.visibilityState &&
      document.visibilityState !== "visible") return;
  requestCookingWakeLock().then(function () {
    if (cookingSession && cookingSession.inCookingMode)
      renderCookingMode(cookingSession.recipeId);
  });
}
if (typeof document !== "undefined" &&
    typeof document.addEventListener === "function") {
  document.addEventListener("visibilitychange", cookingVisibilityChanged);
}
function normalizeText(t) {
  return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function categoryName(id) {
  if (id === UNCATEGORIZED_FILTER) return "Sans catégorie";
  if (!id) return "";
  for (var i = 0; i < data.categories.length; i++)
    if (data.categories[i].id === id) return data.categories[i].name;
  return "";
}
function recipeCategoryNames(r) {
  return (r.categoryIds || []).map(categoryName).filter(Boolean);
}
function uncategorizedOptionValue() {
  var key = "__sans_categorie__";
  while (data.categories.some(function(c) { return c.id === key; })) key += "_";
  return key;
}
function recipeHasCategory(r, id) {
  if (id === UNCATEGORIZED_FILTER) return !recipeCategoryNames(r).length;
  return (r.categoryIds || []).indexOf(id) >= 0;
}
function visibleRecipes() {
  var q = normalizeText(searchQuery.trim());
  return data.recipes.filter(function (r) {
    if (filterMaxMinutes && (!validMinutes(r.estimatedTotalMinutes) || r.estimatedTotalMinutes > filterMaxMinutes)) return false;
    if (filterFavorites && !r.favorite) return false;
    if (filterCategoryId && !recipeHasCategory(r, filterCategoryId)) return false;
    if (filterStatus === "sans-statut" && r.status) return false;
    if (filterStatus && filterStatus !== "sans-statut" && r.status !== filterStatus) return false;
    if (!q) return true;
    var haystack = normalizeText(r.title + " " + recipeCategoryNames(r).join(" ") + " " +
      (STATUS_LABELS[r.status] || "") + " " + r.ingredients.join(" "));
    return haystack.indexOf(q) >= 0;
  });
}
/* Opérations du carnet (lot 2A) : les gestionnaires d’interface les appellent,
   les tests fonctionnels exercent ces mêmes fonctions. */
function saveDraft() {
  if (blockWhileImportUncertain()) return { ok: false, error: "import-incertain" };
  if (blockUntilOriginalNotebookReread())
    return { ok: false, error: "carnet-non-relu" };
  if (blockIfNotebookStale())
    return { ok: false, error: "carnet-a-relire" };
  /* V1.1.4 C01 : brouillon obsolète, enregistrement définitivement
     bloqué, au deuxième et troisième appui comme au premier, tant
     que Michel n’a pas explicitement choisi de repartir de la
     recette actualisée. La saisie reste conservée et affichée. */
  if (draft && draftBecameObsolete(data)) draftObsolete = true;
  if (draftObsolete)
    return { ok: false, error: "brouillon-obsolete" };
  if (!draft.title.trim()) return { ok: false, error: "titre-manquant" };
  var untitled = draft.tiles.filter(function (t) {
    return !t.title.trim() && (t.mode.trim() || t.temp.trim() ||
      (t.coreFood || "").trim() || (t.coreTemp || "").trim() || t.lines.length);
  });
  if (untitled.length) return { ok: false, error: "tuile-sans-titre" };
  var servings = parseServingsInput(draft.servings);
  if (!servings.ok) return { ok: false, error: "personnes-invalides" };
  var cost = parseCostInput(draft.totalCost);
  if (!cost.ok) return { ok: false, error: "cout-invalide" };
  if (draft.lastTried && !isValidDateString(draft.lastTried))
    return { ok: false, error: "date-invalide" };
  var controls = cookingControlsError(draft.tiles.filter(function (t) { return t.title.trim(); }));
  if (controls) return { ok: false, error: controls.error, message: controls.message };
  var candidate = clone(data);
  var cleanDraft = clone(draft);
  var minutes = draft.estimatedTotalMinutes == null ? "" : String(draft.estimatedTotalMinutes).trim();
  if (minutes && (!/^[0-9]+$/.test(minutes) || !validMinutes(Number(minutes))))
    return { ok:false, error:"total-minutes-invalide" };
  if (minutes) cleanDraft.estimatedTotalMinutes = Number(minutes);
  else delete cleanDraft.estimatedTotalMinutes;
  cleanDraft.servings = servings.value;
  cleanDraft.totalCost = cost.value;
  cleanDraft.lastTried = cleanDraft.lastTried || null;
  cleanDraft.status = cleanDraft.status || null;
  cleanDraft.cookingProgram = cleanDraft.cookingProgram || null;
  cleanDraft.rating = (cleanDraft.rating === undefined ? null : cleanDraft.rating);
  cleanDraft.nextAdjustments = cleanDraft.nextAdjustments || "";
  cleanDraft.categoryIds = (cleanDraft.categoryIds || []).filter(function (id, i, arr) {
    return arr.indexOf(id) === i;
  });
  cleanDraft.tiles = cleanDraft.tiles.filter(function (t) { return t.title.trim(); });
  var found = false;
  candidate.recipes = candidate.recipes.map(function (x) {
    if (x.id === cleanDraft.id) { found = true; return cleanDraft; }
    return x;
  });
  if (!found) candidate.recipes.push(cleanDraft);
  /* W20-01 : valider le carnet complet au format 6, catégories et corbeille
     comprises, avant toute écriture. */
  var check = validateData(candidate);
  if (!check.ok) return { ok: false, error: check.error };
  var saved = persistOrWarn("Recette enregistrée sur cet appareil.", candidate);
  return { ok: saved, error: saved ? null : "ecriture", id: cleanDraft.id };
}
function duplicateDraft(id) {
  if (blockUntilOriginalNotebookReread()) return null;
  if (blockIfNotebookStale()) return null;
  /* V1.1.4 C01 : ne jamais remplacer en silence un brouillon
     obsolète conservé. */
  if (draftObsolete && draft) { renderEditHub(draft.id); return null; }
  if (draft && draftDirty && !window.confirm("Abandonner la saisie en cours pour dupliquer cette recette ?")) return null;
  var r = findRecipe(id);
  if (!r) return null;
  draft = clone(r);
  draft.id = uid(data.recipes.concat(data.trash.map(function (e) { return e.recipe; }))
    .map(function (x) { return x.id; }));
  draft.title = r.title + " (copie)";
  draft.favorite = false;
  /* A09 : la copie ne reçoit pas automatiquement la note de l’originale. */
  draft.rating = null;
  draftIsNew = true;
  draftBaseline = null;
  draftDirty = true;
  draftObsolete = false;
  return draft;
}
function trashRecipe(id) {
  if (blockWhileImportUncertain()) return false;
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  var r = findRecipe(id);
  if (!r) return false;
  var candidate = clone(data);
  candidate.recipes = candidate.recipes.filter(function (x) { return x.id !== id; });
  candidate.trash.push({ recipe: clone(r), deletedAt: new Date().toISOString() });
  return persistOrWarn("Recette placée dans la corbeille.", candidate);
}
function restoreFromTrash(id) {
  if (blockWhileImportUncertain()) return false;
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  var entry = data.trash.filter(function (e) { return e.recipe.id === id; })[0];
  if (!entry) return false;
  if (data.recipes.some(function (r) { return r.id === id; })) return false;
  var candidate = clone(data);
  candidate.trash = candidate.trash.filter(function (e) { return e.recipe.id !== id; });
  candidate.recipes.push(clone(entry.recipe));
  return persistOrWarn("Recette restaurée.", candidate);
}
function deleteFromTrash(id) {
  if (blockWhileImportUncertain()) return false;
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  var candidate = clone(data);
  candidate.trash = candidate.trash.filter(function (e) { return e.recipe.id !== id; });
  return persistOrWarn("Recette supprimée définitivement.", candidate);
}
function addCategory(name) {
  if (blockWhileImportUncertain()) return { ok: false, error: "import-incertain" };
  if (blockUntilOriginalNotebookReread())
    return { ok: false, error: "carnet-non-relu" };
  if (blockIfNotebookStale())
    return { ok: false, error: "carnet-a-relire" };
  name = String(name || "").trim();
  if (!name) return { ok: false, error: "vide" };
  if (data.categories.some(function (c) { return c.name.trim().toLowerCase() === name.toLowerCase(); }))
    return { ok: false, error: "double" };
  var candidate = clone(data);
  candidate.categories.push({ id: uid(data.categories.map(function (c) { return c.id; })), name: name });
  return { ok: persistOrWarn("Catégorie créée.", candidate) };
}
function renameCategory(id, name) {
  if (blockWhileImportUncertain()) return { ok: false, error: "import-incertain" };
  if (blockUntilOriginalNotebookReread())
    return { ok: false, error: "carnet-non-relu" };
  if (blockIfNotebookStale())
    return { ok: false, error: "carnet-a-relire" };
  name = String(name || "").trim();
  if (!name) return { ok: false, error: "vide" };
  if (data.categories.some(function (c) {
    return c.id !== id && c.name.trim().toLowerCase() === name.toLowerCase();
  })) return { ok: false, error: "double" };
  var cat = data.categories.filter(function (c) { return c.id === id; })[0];
  if (!cat) return { ok: false, error: "inconnue" };
  var candidate = clone(data);
  candidate.categories.find(function (c) { return c.id === id; }).name = name;
  return { ok: persistOrWarn("Catégorie renommée.", candidate) };
}
function removeCategory(id) {
  if (blockWhileImportUncertain()) return false;
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  var candidate = clone(data);
  candidate.categories = candidate.categories.filter(function (c) { return c.id !== id; });
  candidate.recipes.forEach(function (r) {
    r.categoryIds = (r.categoryIds || []).filter(function (x) { return x !== id; });
  });
  candidate.trash.forEach(function (e) {
    e.recipe.categoryIds = (e.recipe.categoryIds || []).filter(function (x) { return x !== id; });
  });
  var saved = persistOrWarn("Catégorie retirée, recettes conservées.", candidate);
  if (saved && filterCategoryId === id) filterCategoryId = "";
  return saved;
}
function toggleFavorite(id) {
  if (blockWhileImportUncertain()) return false;
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  var r = findRecipe(id);
  if (!r) return false;
  var candidate = clone(data);
  var target = candidate.recipes.find(function (x) { return x.id === id; });
  target.favorite = !target.favorite;
  return persistOrWarn(target.favorite ? "Recette ajoutée aux favoris." : "Recette retirée des favoris.", candidate);
}
/* ---------- Lot 6 : A09 notation personnelle ----------
   Note facultative de 1 à 5 étoiles, jamais attribuée automatiquement,
   indépendante du statut. Réappuyer sur l’étoile courante retire la
   note. Conservée par les modifications, la corbeille, la restauration
   et la sauvegarde complète (champ rating du format 6). */
function validMinutes(n) {
  return Number.isSafeInteger(n) && n > 0;
}
function durationHtml(r) {
  var n = r.estimatedTotalMinutes;
  if (!validMinutes(n)) return "";
  var h = Math.floor(n / 60), m = n % 60;
  var label = h ? h + " h" + (m ? " " + String(m).padStart(2, "0") : "") : m + " min";
  return '<div class="estimated-duration">Durée totale · Environ ' + label + '</div>';
}
function ratingStarsText(rating) {
  if (!rating) return "";
  var text = "";
  for (var i = 1; i <= 5; i++) text += i <= rating ? "★" : "☆";
  return text;
}
function ratingDisplayHtml(r) {
  if (!r || !r.rating) return "";
  return '<div class="rating-display" role="img" aria-label="Note personnelle : ' +
    r.rating + " sur 5\">" + ratingStarsText(r.rating) +
    '<span class="rating-count">' + r.rating + "/5</span></div>";
}
function setRecipeRating(id, rating) {
  if (blockWhileImportUncertain()) return false;
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  var r = findRecipe(id);
  if (!r) return false;
  if (rating !== null &&
      (!Number.isInteger(rating) || rating < 1 || rating > 5)) return false;
  var candidate = clone(data);
  candidate.recipes.find(function (x) { return x.id === id; }).rating = rating;
  return persistOrWarn(rating === null
    ? "Note retirée."
    : "Note enregistrée : " + rating + " sur 5.", candidate);
}

function noticeHtml() {
  var html = "";
  if (notice) {
    html += '<div class="notice ' + notice.type + '">' + esc(notice.text) + "</div>";
    notice = null;
  }
  if (notebookWriteUncertain) {
    html += '<div class="notice err" role="alert">Carnet à relire : les données affichées sont celles connues avant l’incident. Toute modification ou export courant exige de constater le carnet réel ; aucun geste ne sera rejoué automatiquement.</div>';
  }
  if (migrationBlocked) {
    html += '<div class="notice err">Migration interrompue : ton carnet original est préservé tel quel ' +
      "et les enregistrements sont bloqués pour le protéger. " +
      '<button class="small-btn" id="btn-retry-migration" type="button">Relancer la migration sécurisée</button></div>';
  }
  if (unsavedChanges && !migrationBlocked) {
    html += '<div class="notice err">Premier enregistrement non vérifié. ' +
      "Aucun carnet provisoire ne sera présenté comme une sauvegarde. " +
      '<button class="small-btn" id="btn-retry-save" type="button">Réessayer l’enregistrement</button></div>';
  }
  return html;
}
function bindUnsavedBanner() {
  var retryMigrationBtn = document.getElementById("btn-retry-migration");
  if (retryMigrationBtn) bindGesture(retryMigrationBtn, "click", function () {
    if (blockWhileImportUncertain()) return;
    if (blockUntilOriginalNotebookReread()) return;
    if (blockIfNotebookStale()) return;
    retryMigration();
    renderHome();
  });
  var retry = document.getElementById("btn-retry-save");
  if (retry) bindGesture(retry, "click", function () {
    if (blockWhileImportUncertain()) return;
    if (blockUntilOriginalNotebookReread()) return;
    /* V1.1.3 C01/M04 : réessayer commence par relire si l’état
       est incertain ou a changé ailleurs, jamais par réécrire. */
    if (blockIfNotebookStale()) return;
    if (persistOrWarn("Modifications enregistrées sur cet appareil.")) renderHome();
    else renderSettings();
  });
  var exp = document.getElementById("btn-unsaved-export");
  if (exp) bindGesture(exp, "click", function () {
    /* Résiduel W90-01 : jamais d’export du carnet courant depuis les
       données provisoires ; relecture et adoption du vrai carnet
       d’abord, export non rejoué automatiquement. */
    if (blockUntilOriginalNotebookReread()) return;
    /* Un export réussi n’est pas un enregistrement local : l’indicateur reste affiché. */
    if (!exportJson(data, "mes-recettes-air-fryer-sauvegarde")) return;
    notice = { type: "ok", text: "Sauvegarde JSON exportée. Les modifications restent non enregistrées sur cet appareil." };
    renderSettings();
  });
}
function renderNav() {
  navEl.innerHTML = '<div class="inner">' +
    '<button data-tab="recettes" class="' + (currentTab === "recettes" ? "active" : "") + '">Recettes</button>' +
    '<button data-tab="reglages" class="' + (currentTab === "reglages" ? "active" : "") + '">Réglages</button>' +
    "</div>";
  Array.prototype.forEach.call(navEl.querySelectorAll("[data-tab]"), function (btn) {
    bindGesture(btn, "click", function () {
      /* W60-02 résiduel : en état d’écriture incertain, la navigation
         inférieure ne doit pas quitter la prévisualisation. */
      if (blockWhileImportUncertain()) return;
      /* W12-01 : collecter la saisie en cours avant tout changement d’écran,
         le brouillon est conservé en mémoire. */
      if (collectCurrentSection) collectCurrentSection();
      currentTab = btn.getAttribute("data-tab");
      if (state.status === "corrupt") { renderRecovery(); return; }
      if (currentTab === "recettes") {
        if (draft) renderEditHub(draft.id); else renderHome();
      } else renderSettings();
    });
  });
}
function findRecipe(id) {
  if (!data) return null;
  for (var i = 0; i < data.recipes.length; i++)
    if (data.recipes[i].id === id) return data.recipes[i];
  return null;
}
function persistOrWarn(successText, candidate) {
  if (blockUntilOriginalNotebookReread()) return false;
  if (!candidate && blockIfNotebookStale()) return false;
  var res = saveData(candidate || data);
  if (res.ok) {
    if (candidate) {
      if (draft && draftBecameObsolete(candidate)) draftObsolete = true;
      data = candidate;
      state.data = data;
    }
    unsavedChanges = false;
    notice = { type: "ok", text: successText };
    return true;
  }
  if (res.phase === "unreadable" || res.phase === "conflict") notebookWriteUncertain = true;
  notice = { type: "err", text: res.phase === "conflict"
    ? "Enregistrement arrêté : le carnet a changé dans une autre " +
      "vue depuis son ouverture, rien n’a été écrasé. Relis le " +
      "carnet (bouton ci-dessous ou export) puis refais ton geste."
    : res.phase === "unreadable"
    ? "Enregistrement arrêté : le véritable état du carnet n’a " +
      "pas pu être relu et vérifié, rien n’a été écrit à " +
      "l’aveugle. Réessaie quand le stockage redevient accessible."
    : res.phase === "verify"
    ? "Enregistrement incertain sur cet appareil (" + res.error.message +
      "). L’écriture a eu lieu mais sa relecture a échoué : tes modifications sont peut-être déjà conservées. " +
      "Écritures et exports du carnet courant sont bloqués jusqu’à " +
      "une relecture constatant l’état réel ; l’export de la " +
      "sauvegarde de sécurité reste disponible dans les Réglages."
    : "Enregistrement impossible sur cet appareil (" + res.error.message +
      "). Le carnet affiché reste celui vérifié auparavant. Ta saisie dans l’éditeur, le cas échéant, est conservée ; refais ton geste." };
  return false;
}

/* ---------- Écran de récupération (W01) ---------- */
function renderRecovery() {
  if (blockWhileImportUncertain()) return;
  leaveCookingView();
  endShoppingSession();
  collectCurrentSection = null;
  renderNav();
  /* V1.1.3 C02 variante corruption : une copie de sécurité valide
     peut exister alors que le carnet actif est illisible. Elle
     est proposée à l’export ici, et l’effet d’une restauration
     ou d’une réinitialisation sur elle est annoncé avant toute
     confirmation, jamais écrasée en silence. */
  var safetySnapshot = readNotebookBundle();
  var safety = safetyBackupState(safetySnapshot);
  var safetyHtml = "";
  if (safety.status === "valid") {
    var safetyError = safetyCookingError(safety);
    safetyHtml = "<p>Une <strong>" + (safetyError
      ? "copie de sécurité exportable mais non restaurable telle quelle"
      : "sauvegarde de sécurité directement restaurable") + "</strong> " +
      "existe sur cet appareil (" + safety.count + " recette(s)" +
      (typeof safety.savedAt === "string" && safety.savedAt ? ", " + esc(safety.savedAt.slice(0, 10)) : "") +
      "). Exporte-la avant de restaurer ou de réinitialiser : " +
      "les données illisibles seront conservées séparément des " +
      "copies valides.</p>" +
      (safetyError ? '<p class="hint">' + esc(safetyError) +
        " Corrige une copie du fichier JSON avant de la restaurer.</p>" : "") +
      '<div class="toolbar">' +
      '<button class="btn" id="btn-recovery-safety-export">' +
      "Exporter la sauvegarde de sécurité</button></div>";
  } else if (safety.status === "raw") {
    safetyHtml = "<p>Des données brutes préservées existent dans " +
      "la sauvegarde de sécurité. Exporte-les avant de restaurer " +
      "ou de réinitialiser : ces opérations les remplaceront.</p>" +
      '<div class="toolbar">' +
      '<button class="btn" id="btn-recovery-safety-export">' +
      "Exporter la sauvegarde de sécurité</button></div>";
  } else if (safety.status === "invalid") {
    safetyHtml = "<p>La copie présente dans l’emplacement de " +
      "sécurité est <strong>invalide</strong> (" +
      esc(safety.error) + ") : ce n’est pas une sauvegarde de " +
      "sécurité valide et elle ne peut pas être restaurée. " +
      "Tu peux exporter son contenu brut avant de restaurer ou " +
      "de réinitialiser, opérations qui la remplaceront.</p>" +
      '<div class="toolbar">' +
      '<button class="btn" id="btn-recovery-safety-export">' +
      "Exporter la copie invalide (données brutes)</button></div>";
  } else if (safety.status === "unreadable") {
    safetyHtml = "<p>La sauvegarde de sécurité est " +
      "<strong>temporairement inaccessible</strong> sur cet " +
      "appareil : son véritable état n’est pas constaté. " +
      "Restauration et réinitialisation sont interrompues tant " +
      "qu’elle ne peut pas être relue, pour ne pas écraser une " +
      "éventuelle copie valide. Réessaie quand le stockage " +
      "redevient accessible.</p>";
  }
  safetyHtml += safetyPreviousHtml(safety, "btn-recovery-");
  safetyHtml += rawSafetyHtml(safetySnapshot);
  app.innerHTML = "<h1>Carnet illisible</h1>" + noticeHtml() +
    '<div class="card"><p style="margin-top:0">' + esc(state.error) + "</p>" +
    "<p>Tes données existantes n’ont <strong>pas</strong> été supprimées ni remplacées. " +
    "Tu peux les exporter telles quelles pour tenter une récupération, restaurer une sauvegarde JSON valide, " +
    "ou réinitialiser le carnet — uniquement si tu le décides explicitement.</p>" +
    safetyHtml +
    '<div class="toolbar">' +
    '<button class="btn" id="btn-raw-export">Exporter les données brutes</button>' +
    '<button class="btn" id="btn-import">Restaurer une sauvegarde JSON</button>' +
    '<input type="file" id="file-import" accept=".json,application/json" class="hidden">' +
    '<button class="btn danger" id="btn-reset">Réinitialiser le carnet…</button>' +
    "</div></div>" +
    "<footer>MES RECETTES AIR FRYER</footer>";
  window.scrollTo(0, 0);
  bindUnsavedBanner();
  bindGesture(document.getElementById("btn-raw-export"), "click", function () {
    downloadText(state.raw || "", "mes-recettes-air-fryer-donnees-brutes.json");
  });
  var safetyExport = document.getElementById("btn-recovery-safety-export");
  if (safetyExport) bindGesture(safetyExport, "click", function () {
    /* Export d’une véritable sauvegarde déjà préservée : toujours
       disponible, y compris en état incertain ou illisible ;
       état relu au moment du geste, jamais périmé. */
    var live = checkedDisplayedSafety(safetySnapshot, renderRecovery);
    if (live) exportSafetyState(safetyBackupState(live));
  });
  bindSafetyPrevious("btn-recovery-", renderRecovery, safetySnapshot);
  bindRawSafetyExport(safetySnapshot, renderRecovery);
  var fileInput = document.getElementById("file-import");
  bindGesture(document.getElementById("btn-import"), "click", function () { fileInput.click(); });
  bindGesture(fileInput, "change", function () {
    if (fileInput.files && fileInput.files[0]) importJson(fileInput.files[0]);
    fileInput.value = "";
  });
  bindGesture(document.getElementById("btn-reset"), "click", function () {
    /* W90-01 : réinitialisation seulement depuis un carnet corrompu
       relu, jamais depuis des données provisoires. */
    if (blockUntilOriginalNotebookReread()) return;
    if (blockIfNotebookStale()) return;
    /* V1.1.4 C02 : sauvegarde de sécurité temporairement
       inaccessible, son état n’est pas constaté : interrompre
       avant confirmation, ne jamais écraser une éventuelle copie
       valide à l’aveugle. */
    var currentSafety = safetyBackupState();
    if (currentSafety.status === "unreadable") {
      notice = { type: "err", text: "Réinitialisation interrompue : " +
        "la sauvegarde de sécurité est temporairement " +
        "inaccessible, son véritable état n’est pas constaté. " +
        "Rien n’a été modifié ; réessaie quand le stockage " +
        "redevient accessible." };
      renderRecovery();
      return;
    }
    var resetMessage = "Réinitialiser le carnet ? Les données illisibles actuelles seront remplacées par la recette initiale. Pense à exporter les données brutes avant, si tu veux pouvoir les récupérer." +
      safetyReplacementWarning(currentSafety,
        "la préservation des données illisibles");
    if (!window.confirm(resetMessage))
      return;
    return withWriteLock(function () {
    /* V1.1.4 C01/C02 : une autre vue a pu écrire pendant la
       confirmation, et la copie a pu devenir inaccessible ;
       revérifier les deux avant de toucher à quoi que ce soit. */
    if (blockIfNotebookStale()) return;
    if (safetyBackupState().status === "unreadable") {
      notice = { type: "err", text: "Réinitialisation interrompue : " +
        "la sauvegarde de sécurité est devenue temporairement " +
        "inaccessible, son véritable état n’est pas constaté. " +
        "Rien n’a été modifié ; réessaie quand le stockage " +
        "redevient accessible." };
      renderRecovery();
      return;
    }
    /* V1.1.4 C02 : écrire et vérifier le carnet initial AVANT de
       remplacer la copie de sécurité par les données illisibles.
       Un échec, même double, laisse alors la copie précédente
       intacte dans son emplacement, jamais annoncée préservée à
       tort. La préservation des données illisibles ne remplace la
       copie qu’une fois la réinitialisation constatée, comme
       annoncé avant confirmation. */
    var fresh = clone(SEED);
    var res = saveData(fresh, { preserve: true });
    if (!res.ok) {
      notice = { type: "err", text: res.phase === "verify"
        ? "Réinitialisation incertaine : l’écriture a eu lieu mais sa relecture a échoué (" +
          res.error.message + "). Le carnet initial est peut-être déjà en place ; " +
          "écritures et exports du carnet courant sont bloqués jusqu’à relecture. " +
          "Le carnet et ses sauvegardes sont enregistrés ensemble ; relis leur état réel."
        : "Réinitialisation impossible : " + res.error.message +
          " Le carnet illisible est inchangé et la sauvegarde de " +
          "sécurité précédente est préservée, elle n’a pas été touchée." };
      renderRecovery();
      return;
    }
    data = fresh;
    state = { status: "ok", data: data, raw: null, error: null };
    notebookReadable = true;
    draft = null; draftIsNew = false; draftDirty = false;
    draftObsolete = false;
    pendingImport = null;
    notice = { type: "ok", text: "Carnet réinitialisé. Les données brutes et les sauvegardes de sécurité sont préservées." };
    currentTab = "recettes";
    renderHome();
    });
  });
}

/* ---------- Accueil : Recettes ---------- */
function symbol(key) {
  var paths = {
    plus:"M12 4v16M4 12h16",clock:"M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6v6l4 2",
    gear:"M9.5 2h5l.6 2.6 2 .9 2.4-1.1 2.3 4-2.1 1.8v3.6l2.1 1.8-2.3 4-2.4-1.1-2 .9-.6 2.6h-5l-.6-2.6-2-.9-2.4 1.1-2.3-4 2.1-1.8v-3.6L2.2 8.4l2.3-4 2.4 1.1 2-.9z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0",
    filters:"M3 7H8M12 7H21M3 17H13M17 17H21M8 5H12V9H8ZM13 15H17V19H13Z",
    up:"M12 16V3M7 8L12 3L17 8M4 13V21H20V13",down:"M12 3V16M7 11L12 16L17 11M4 17V21H20V17",
    heart:"M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.5a5.5 5.5 0 0 0 0-7.8Z",
    poultry:"M16 3c3.5 0 6 2.7 6 6 0 3.8-3 6-6.5 6-1.2 0-2.2-.3-3.1-.9L8 18.5a2.5 2.5 0 1 1-3.5 0 2.5 2.5 0 1 1 0-3.5l4.4-4.4C8.3 9.7 8 8.7 8 7.5 8 4 11.5 2 16 3Z",
    fish:"M2 12c4-5 8-7 12-5l6-4v7l2 2-2 2v7l-6-4C10 19 6 17 2 12ZM7 11h.1M12 7c1 3 1 7 0 10",
    meal:"M3 10h18v7a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-7ZM1 12h2m18 0h2M4 7h16M9 7V4h6v3",
    utensils:"M4 3v6a3 3 0 0 0 6 0V3M7 3v18M17 3c-3 2-4 5-4 10h4m0-10v18",
    meat:"M14 3c4 0 8 3 8 7s-4 6-8 6c-3 0-4 5-8 5-3 0-4-2-4-5C2 10 8 3 14 3ZM15 7c-2 0-3 2-3 3s2 2 3 2 3-1 3-2-1-3-3-3Z",
    veg:"M4 20c1-8 5-15 16-17 1 10-4 18-13 18M4 20 17 7M10 14v-5M10 14h5",
    side:"M3 12h18c0 5-4 9-9 9s-9-4-9-9ZM2 9h20M8 3l2 3M14 3l2 3",
    dessert:"M4 11h16v10H4ZM4 16h16M12 11V5M12 2c-2 2-1 4 0 4s2-2 0-4Z",
    chevron:"M9 6l6 6-6 6",
    tag:"M3 3H12L22 13L13 22L3 12ZM8 8H8.5",bin:"M3 6H21M9 6V3H15V6M5 6L7 21H17L19 6M10 10V17M14 10V17"
  };
  return '<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"></path></svg>';
}
function timeLabel(value) {
  return /^\s*0+\s*min(?:utes?)?\.?\s*$/i.test(value) ? "Début de cuisson" : value;
}
// Only style explicit equipment lines. Never infer or overwrite recipe values.
function guidedInstructions(text,plainText) {
  var groups = [];
  String(text || "").split("\n").forEach(function(line){
    if (!line.trim()) return;
    var heading = /^\s*(Tiroir\s+1|Tiroir\s+2|Poêle)\s*[:·]/i.exec(line);
    if(heading || !groups.length) groups.push({kind:heading ? (/1$/.test(heading[1])?"beige":/2$/.test(heading[1])?"bleu":"vert"):"plain",lines:[]});
    groups[groups.length-1].lines.push(line);
  });
  return groups.map(function(group){
    return '<section class="task '+group.kind+'">'+group.lines.map(function(line){
      if(plainText) return '<p>'+esc(line)+'</p>';
      return '<p>'+esc(line).replace(/(?:environ )?\d+(?: à \d+)? (?:min(?:utes?)?|°C)\b/g,"<strong>$&</strong>")+'</p>';
    }).join("")+'</section>';
  }).join("");
}
// V1.4.7 : un seul gestionnaire de bascule pour les deux menus d'options.
function currentOptionsMenu() {
  return document.getElementById("add-menu") || document.getElementById("recipe-options");
}
function setOptionsMenuOpen(menu, open, restoreFocus) {
  var trigger = menu.querySelector("summary");
  menu.open = open;
  if (restoreFocus && trigger) trigger.focus();
}
document.addEventListener("click",function(e){
  var menu = currentOptionsMenu();
  if (!menu) return;
  var trigger = menu.querySelector("summary");
  if (trigger && trigger.contains(e.target)) {
    // Une seule bascule explicite, sans action native supplémentaire.
    e.preventDefault();
    e.stopImmediatePropagation();
    invalidateWriteGesture();
    setOptionsMenuOpen(menu, !menu.open, false);
    return;
  }
  if (!menu.open) return;
  if (!menu.contains(e.target)) {
    // Le premier appui extérieur ferme uniquement le menu.
    e.preventDefault();
    e.stopImmediatePropagation();
    invalidateWriteGesture();
    setOptionsMenuOpen(menu, false, true);
    return;
  }
  var command = e.target.closest && e.target.closest("button");
  if (command && menu.contains(command) && !command.disabled) {
    // Fermer avant l'action, même en cas d'annulation ou de refus.
    // Le clic continue jusqu'à la commande et son verrou habituel.
    setOptionsMenuOpen(menu, false, true);
  }
},true);
document.addEventListener("keydown",function(e){
  var menu = currentOptionsMenu();
  if(menu && menu.open && e.key==="Escape"){
    e.preventDefault();
    e.stopPropagation();
    setOptionsMenuOpen(menu, false, true);
  }
});

// V1.4.5 — courtes indications visuelles, jamais liées à l'ordre des catégories.
function homeCategoryAppearance(name) {
  switch(normalizeText(name).trim()) {
    case "volailles": return "poultry";
    case "poissons et fruits de mer": return "fish";
    case "plats complets": return "meal";
    case "viandes": return "meat";
    case "legumes": return "veg";
    case "accompagnements": return "side";
    case "desserts": return "dessert";
    default: return "utensils";
  }
}
function homeCategoryCard(id, name, count) {
  var appearance = homeCategoryAppearance(name);
  return '<button class="category-card category-'+appearance+'" type="button" data-home-category="'+esc(id)+'"'+(count?'':' disabled')+'><span class="category-icon">'+symbol(appearance)+'</span><strong>'+esc(name)+'</strong><span class="category-bottom">'+count+' recette'+(count===1?'':'s')+symbol("chevron")+'</span></button>';
}

/* V1.5.3 — balayage des fiches de résultats, sans écriture au geste.
   Le même chemin de confirmation et de corbeille sert aux deux accès. */
function confirmTrashRecipe(r) {
  if (!r || blockUntilOriginalNotebookReread() || blockIfNotebookStale()) return;
  if (!window.confirm("Placer « " + r.title + " » dans la corbeille ? Elle pourra être restaurée depuis les Réglages.")) return;
  return withWriteLock(function () {
    if (blockIfNotebookStale()) return;
    trashRecipe(r.id);
    renderHome();
  });
}
var openSwipeRow = null;
var swipeClickGuard = 0;
var swipeCloseGuard = null, swipeContactGuard = null;
var SWIPE_CLOSE_MS = 420, SWIPE_CLOSE_RADIUS = 36;
function nearSwipePoint(point, guard) {
  return !!(point && guard && Number.isFinite(point.clientX) && Number.isFinite(point.clientY)
    && Math.hypot(point.clientX-guard.x, point.clientY-guard.y) <= SWIPE_CLOSE_RADIUS);
}
function rememberSwipeClose(x,y) {
  swipeContactGuard = null;
  swipeCloseGuard = Number.isFinite(x) && Number.isFinite(y)
    ? {x:x,y:y,until:Date.now()+SWIPE_CLOSE_MS} : null;
}
var SWIPE_WIDTH = 112;
function setSwipeRow(row, open) {
  if (!row) return;
  if (open && openSwipeRow && openSwipeRow !== row) setSwipeRow(openSwipeRow, false);
  var card = row.querySelector(".recipe-card");
  var action = row.querySelector("[data-swipe-trash]");
  row.classList.remove("swipe-dragging");
  card.style.transform = "";
  if (open) row.classList.add("swipe-open");
  else row.classList.remove("swipe-open");
  action.disabled = !open;
  action.setAttribute("aria-hidden", open ? "false" : "true");
  action.setAttribute("tabindex", open ? "0" : "-1");
  if (open) openSwipeRow = row;
  else if (openSwipeRow === row) openSwipeRow = null;
}
// Nouveau contact : libérer le clic synthétique, mais conserver la garde
// spatiale de fermeture. Un contact ailleurs reste immédiatement utilisable.
document.addEventListener("touchstart", function (e) {
  swipeClickGuard = 0;
  var t = e && e.touches && e.touches.length === 1 ? e.touches[0] : null;
  swipeContactGuard = swipeCloseGuard && Date.now() < swipeCloseGuard.until
    && nearSwipePoint(t,swipeCloseGuard)
    ? {x:t.clientX,y:t.clientY,until:Date.now()+650} : null;
}, {capture:true, passive:true});
document.addEventListener("click", function (e) {
  if (e.detail !== 0 && ((swipeCloseGuard && Date.now() < swipeCloseGuard.until && nearSwipePoint(e,swipeCloseGuard))
    || (swipeContactGuard && Date.now() < swipeContactGuard.until && nearSwipePoint(e,swipeContactGuard)))) {
    swipeContactGuard = null;
    e.preventDefault(); e.stopImmediatePropagation(); return;
  }
  if (swipeClickGuard && Date.now() < swipeClickGuard && e.detail !== 0) {
    swipeClickGuard = 0;
    e.preventDefault(); e.stopImmediatePropagation(); return;
  }
  if (!openSwipeRow) return;
  var row = openSwipeRow;
  var action = row.querySelector("[data-swipe-trash]");
  if (action.contains(e.target)) return;
  var inside = row.contains(e.target);
  setSwipeRow(row, false);
  // Un appui sur la carte déjà ouverte sert uniquement à refermer le volet.
  if (inside) { rememberSwipeClose(e.clientX,e.clientY); e.preventDefault(); e.stopImmediatePropagation(); }
}, true);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && openSwipeRow) {
    setSwipeRow(openSwipeRow, false); e.preventDefault();
  }
});
function bindRecipeSwipe(row) {
  var card = row.querySelector(".recipe-card");
  var action = row.querySelector("[data-swipe-trash]");
  var gesture = null;
  function cancel() {
    if (!gesture) return;
    var wasOpen = gesture.wasOpen;
    gesture = null;
    setSwipeRow(row, wasOpen);
  }
  card.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) { cancel(); return; }
    var t = e.touches[0];
    gesture = {id:t.identifier, x:t.clientX, y:t.clientY, dx:0, axis:null, wasOpen:openSwipeRow===row};
  }, {passive:true});
  card.addEventListener("touchmove", function (e) {
    if (!gesture) return;
    if (e.touches.length !== 1 || e.touches[0].identifier !== gesture.id) { cancel(); return; }
    var t = e.touches[0], dx = t.clientX-gesture.x, dy = t.clientY-gesture.y;
    if (!gesture.axis) {
      if (Math.max(Math.abs(dx),Math.abs(dy)) < 10) return;
      if (Math.abs(dy) >= Math.abs(dx)*0.8) { gesture.axis="vertical"; return; }
      gesture.axis="horizontal";
      if (openSwipeRow && openSwipeRow!==row) setSwipeRow(openSwipeRow,false);
      row.classList.add("swipe-dragging");
    }
    if (gesture.axis !== "horizontal") return;
    if (e.cancelable) e.preventDefault();
    gesture.dx = dx; gesture.dy = dy;
    var offset = Math.max(-SWIPE_WIDTH, Math.min(0, (gesture.wasOpen?-SWIPE_WIDTH:0)+dx));
    card.style.transform = "translateX(" + offset + "px)";
  }, {passive:false});
  card.addEventListener("touchend", function (e) {
    if (!gesture) return;
    var g = gesture;
    gesture = null;
    if (g.axis !== "horizontal") return;
    if (e.cancelable) e.preventDefault();
    swipeClickGuard = Date.now()+650;
    var willOpen = g.wasOpen ? g.dx < 32 : g.dx <= -42;
    setSwipeRow(row, willOpen);
    if (g.wasOpen && !willOpen) {
      var t = Array.from(e.changedTouches || []).find(function(p){return p.identifier===g.id;});
      rememberSwipeClose(t ? t.clientX : g.x+g.dx, t ? t.clientY : g.y+(g.dy||0));
    } else if (willOpen) { swipeCloseGuard = null; swipeContactGuard = null; }
  }, {passive:false});
  card.addEventListener("touchcancel", cancel, {passive:true});
  action.addEventListener("touchstart", function () { swipeClickGuard=0; }, {passive:true});
  bindGesture(action, "click", function (e) {
    if (openSwipeRow !== row || action.disabled) return;
    e.stopPropagation();
    var r = findRecipe(action.getAttribute("data-swipe-trash"));
    setSwipeRow(row,false);
    var result = confirmTrashRecipe(r);
    rememberSwipeClose(e.clientX,e.clientY);
    return result;
  });
}

function renderHome() {
  setSwipeRow(openSwipeRow, false);
  if (blockWhileImportUncertain()) return;
  leaveCookingView();
  endShoppingSession();
  collectCurrentSection = null;
  currentTab = "recettes";
  renderNav();
  // Une restauration ou relecture peut avoir remplacé les catégories.
  if (filterCategoryId && filterCategoryId !== UNCATEGORIZED_FILTER && !categoryName(filterCategoryId)) filterCategoryId = "";
  var unclassifiedOption = uncategorizedOptionValue();
  var panelFilterCount = (filterStatus ? 1 : 0) + (filterCategoryId ? 1 : 0) + (filterMaxMinutes ? 1 : 0);
  var showingResults = homeShowAll || !!(searchQuery || filterFavorites || filterCategoryId || filterStatus || filterMaxMinutes);
  var total = data.recipes.length;
  var html = '<header class="mast home-mast"><div class="home-title-group"><h1 class="home-title"><small class="eyebrow">Air Fryer</small>Mes recettes</h1><p class="home-total">'+total+' recette'+(total===1?'':'s')+' dans ton carnet</p></div>' +
    '<details id="add-menu"><summary aria-label="Options du carnet">⋯</summary><div class="home-actions">' +
    '<button id="open-settings" type="button">'+symbol("gear")+' Réglages</button><button id="btn-new" type="button">Créer une recette</button>' +
    '<button id="btn-import-recipe" type="button">Importer une recette</button></div></details></header>' +
    '<input type="file" id="file-import-recipe" accept=".json,application/json" class="hidden">' +
    noticeHtml() + cookingSessionBannerHtml();
  if (state.error && state.status !== "ok")
    html += '<div class="notice err">' + esc(state.error) + "</div>";
  html += '<label class="hidden" for="search">Rechercher</label>' +
    '<div class="home-search-wrap"><input type="text" id="search" class="home-search" placeholder="Rechercher une recette" value="' + esc(searchQuery) + '">' +
    (searchQuery ? '<button type="button" class="search-clear" id="search-clear" aria-label="Effacer la recherche"><span aria-hidden="true">×</span></button>' : '') + '</div>' +
    '<div class="home-filter-row"><div class="home-segment" role="group" aria-label="Sélection des recettes">' +
    '<button class="btn' + (showingResults && !filterFavorites ? ' selected' : '') + '" id="' + (showingResults ? 'filter-all' : 'home-all') + '" type="button" aria-pressed="' + (showingResults && !filterFavorites) + '">Toutes</button>' +
    '<button class="btn' + (filterFavorites ? ' selected' : '') + '" id="' + (showingResults ? 'filter-fav' : 'home-favorites') + '" type="button" aria-pressed="' + filterFavorites + '">'+symbol("heart")+' Favoris</button></div>' +
    '<button class="btn filters-toggle" id="filter-toggle" type="button" aria-expanded="'+filtersPanelOpen+'" aria-controls="filters-panel">'+symbol("filters")+' Filtres'+(panelFilterCount?' ('+panelFilterCount+')':'')+' <span id="filters-chevron">'+(filtersPanelOpen?'▴':'▾')+'</span></button></div>' +
    '<div class="filters-panel' + (filtersPanelOpen ? "" : " hidden") +
    '" id="filters-panel">' +
    '<label class="filters-label" for="filter-category">Catégorie</label>' +
    '<select id="filter-category" aria-label="Catégorie">' +
    '<option value="">Toutes les catégories</option>' +
    data.categories.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (filterCategoryId === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>";
    }).join("") + '<option value="' + esc(unclassifiedOption) + '"' +
    (filterCategoryId === UNCATEGORIZED_FILTER ? " selected" : "") + '>Sans catégorie</option></select>' +
    '<label class="filters-label" for="filter-status">Statut</label>' +
    '<select id="filter-status" aria-label="Statut">' +
    '<option value="">Tous les statuts</option>' +
    Object.keys(STATUS_LABELS).map(function (k) {
      return '<option value="' + k + '"' + (filterStatus === k ? " selected" : "") + ">" + STATUS_LABELS[k] + "</option>";
    }).join("") +
    '<option value="sans-statut"' + (filterStatus === "sans-statut" ? " selected" : "") + '>Sans statut</option></select>' +
    '<label class="filters-label" for="filter-duration">Durée totale maximale</label>' +
    '<select id="filter-duration" aria-label="Durée totale maximale">' +
    [0,15,30,45,60].map(function(n){return '<option value="'+n+'"'+(filterMaxMinutes===n?' selected':'')+'>'+(n?n+' min maximum':'Sans limite')+'</option>';}).join("")+
    '</select>'+
    ((searchQuery || filterFavorites || panelFilterCount) ? '<button class="btn filter-reset" id="filter-reset" type="button">Réinitialiser les filtres</button>' : '')+
    "</div>";
  var list = visibleRecipes();
  if (!showingResults) {
    var eligible = data.recipes.filter(function(r){return !filterMaxMinutes || (validMinutes(r.estimatedTotalMinutes) && r.estimatedTotalMinutes <= filterMaxMinutes);});
    var unclassifiedCount = eligible.filter(function(r){return recipeHasCategory(r, UNCATEGORIZED_FILTER);}).length;
    html += '<h2>De quoi as-tu envie ?</h2><div class="category-grid">'+data.categories.filter(function(c){return data.recipes.some(function(r){return (r.categoryIds||[]).indexOf(c.id)>=0;});}).map(function(c){
      var count=eligible.filter(function(r){return (r.categoryIds||[]).indexOf(c.id)>=0;}).length;
      return homeCategoryCard(c.id,c.name,count);
    }).join("") + (unclassifiedCount ?
      homeCategoryCard(unclassifiedOption,"Sans catégorie",unclassifiedCount) : '') + '</div>';
    list=[];
  } else {
    html += '<div class="result-heading"><button type="button" class="back" id="home-overview">‹ Catégories</button><h2>'+esc(filterCategoryId?categoryName(filterCategoryId)+(filterFavorites?' · Favoris':''):filterFavorites?'Mes favoris':searchQuery?'Résultats':'Toutes mes recettes')+'</h2><p class="hint">'+list.length+' recette'+(list.length===1?'':'s')+'</p></div>';
    if(filterMaxMinutes && data.recipes.some(function(r){return !validMinutes(r.estimatedTotalMinutes);})) html+='<p class="hint">Les recettes sans durée renseignée sont exclues par ce filtre.</p>';
  }
  if (!data.recipes.length)
    html += '<div class="card">Aucune recette pour le moment.<br>Crée ta première recette avec le bouton ci-dessus.</div>';
  else if (showingResults && !list.length)
    html += '<div class="card">Aucune recette ne correspond à cette recherche.<br>Essaie un autre mot ou réinitialise les filtres.</div>';
  list.forEach(function (r) {
    html += '<div class="recipe-swipe-row"><button type="button" class="swipe-trash" data-swipe-trash="'+esc(r.id)+'" aria-label="Placer '+esc(r.title)+' dans la corbeille" aria-hidden="true" tabindex="-1" disabled>'+symbol("bin")+'<span>Supprimer</span></button><article class="card recipe-card">' +
      '<div class="recipe-card-top"><button class="recipe-open title" type="button" data-open="' + esc(r.id) + '">' + esc(r.title) + '</button>' +
      '<button class="heart" type="button" data-heart="' + esc(r.id) + '" aria-pressed="'+!!r.favorite+'" aria-label="' + (r.favorite?"Retirer des favoris":"Ajouter aux favoris") + '">' + (r.favorite ? "♥" : "♡") + "</button></div>";
    html += '<div class="quick">' + durationHtml(r).replace("Durée totale · Environ ",symbol("clock")+"≈ ") +
      (r.status ? '<span>'+esc(STATUS_LABELS[r.status])+'</span>' : '') +
      (r.rating ? '<strong>★ '+esc(String(r.rating))+'/5</strong>' : '') +
      (r.servings ? '<span>'+r.servings+' personne(s)</span>' : '') + '</div>';
    html += '<div class="recipe-card-footer"><button type="button" class="btn result-shop" data-shop-open="'+esc(r.id)+'">Liste de courses</button></div></article></div>';
  });
  app.innerHTML = html;
  app.querySelectorAll(".recipe-swipe-row").forEach(bindRecipeSwipe);
  bindUnsavedBanner();
  bindCookingSessionBanner(renderHome);
  bindGesture(document.getElementById("open-settings"), "click", function(){renderSettings();});
  function resetOverview(){homeShowAll=false;searchQuery="";filterFavorites=false;filterCategoryId="";filterStatus="";filterMaxMinutes=0;filtersPanelOpen=false;renderHome();window.scrollTo(0,0);}
  bindGesture(document.getElementById("home-overview"),"click",resetOverview);
  bindGesture(document.getElementById("home-all"),"click",function(){homeShowAll=true;renderHome();});
  bindGesture(document.getElementById("home-favorites"),"click",function(){filterFavorites=true;renderHome();});
  app.querySelectorAll("[data-home-category]").forEach(function(el){bindGesture(el,"click",function(){var selected=el.getAttribute("data-home-category");filterCategoryId=selected===unclassifiedOption?UNCATEGORIZED_FILTER:selected;renderHome();window.scrollTo(0,0);});});
  bindGesture(document.getElementById("filter-duration"), "change", function(e){filterMaxMinutes=Number(e.target.value)||0;renderHome();});
  var search = document.getElementById("search");
  bindGesture(search, "input", function () {
    searchQuery = search.value;
    var pos = search.selectionStart;
    renderHome();
    var again = document.getElementById("search");
    again.focus();
    try { again.setSelectionRange(pos, pos); } catch (e) { /* champ texte simple */ }
  });
  bindGesture(document.getElementById("search-clear"), "click", function () {
    searchQuery = "";
    renderHome();
    var again = document.getElementById("search");
    if (again) again.focus();
  });
  var filterToggle = document.getElementById("filter-toggle");
  bindGesture(filterToggle, "click", function () {
    /* P14 : ouvrir/fermer en place, sans réaffichage ni changement de
       filtre, position de défilement conservée. */
    filtersPanelOpen = !filtersPanelOpen;
    var panel = document.getElementById("filters-panel");
    if (filtersPanelOpen) panel.classList.remove("hidden");
    else panel.classList.add("hidden");
    filterToggle.setAttribute("aria-expanded", filtersPanelOpen ? "true" : "false");
    document.getElementById("filters-chevron").textContent =
      filtersPanelOpen ? "▴" : "▾";
  });
  bindGesture(document.getElementById("filter-all"), "click", function () { filterFavorites = false; homeShowAll=true; renderHome(); });
  bindGesture(document.getElementById("filter-fav"), "click", function () { filterFavorites = true; renderHome(); });
  bindGesture(document.getElementById("filter-category"), "change", function (e) {
    filterCategoryId = e.target.value === unclassifiedOption ? UNCATEGORIZED_FILTER : e.target.value; renderHome();
  });
  bindGesture(document.getElementById("filter-status"), "change", function (e) {
    filterStatus = e.target.value; renderHome();
  });
  var reset = document.getElementById("filter-reset");
  if (reset) bindGesture(reset, "click", function () {
    searchQuery = ""; filterFavorites = false; filterCategoryId = ""; filterStatus = ""; filterMaxMinutes=0; homeShowAll=false;
    filtersPanelOpen = false; renderHome();
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-open]"), function (el) {
    bindGesture(el, "click", function () { renderRecipe(el.getAttribute("data-open")); });
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-heart]"), function (el) {
    bindGesture(el, "click", function (e) {
      e.stopPropagation();
      if (blockUntilOriginalNotebookReread()) return;
      if (blockIfNotebookStale()) return;
      toggleFavorite(el.getAttribute("data-heart"));
      renderHome();
    });
  });
  app.querySelectorAll("[data-shop-open]").forEach(function(el){bindGesture(el,"click",function(e){e.stopPropagation();renderShoppingList(el.getAttribute("data-shop-open"));});});
  bindGesture(document.getElementById("btn-new"), "click", function () { renderEditHub(null); });
  var recipeFileInput = document.getElementById("file-import-recipe");
  bindGesture(document.getElementById("btn-import-recipe"), "click", function () {
    /* W60-03 : sans relecture réussie du carnet original, pas d’import ;
       si la relecture vient de réussir, réafficher le vrai carnet avant
       d’ouvrir le sélecteur. */
    var wasReadable = notebookReadable;
    if (!ensureImportNotebookReadable()) return;
    if (blockIfNotebookStale()) return;
    if (!wasReadable) {
      renderHome();
      document.getElementById("file-import-recipe").click();
      return;
    }
    recipeFileInput.click();
  });
  bindGesture(recipeFileInput, "change", function () {
    if (recipeFileInput.files && recipeFileInput.files[0]) importRecipeJson(recipeFileInput.files[0]);
    recipeFileInput.value = "";
  });
}

/* ---------- Fiche recette ---------- */
function ingredientsSection(items, checkable, hideChecks, compact) {
  if (!items.length) return "";
  var html = compact ? "" : "<h2>Ingrédients</h2>" + '<div class="card">';
  var inList = false;
  items.forEach(function (line, index) {
    var group = ingredientGroupName(line);
    if (group) {
      if (inList) { html += "</ul>"; inList = false; }
      html += '<h3 class="ingredient-group">' + esc(group) + "</h3>";
    } else if (checkable) {
      /* B04 : grande case tactile, session seulement, recette intacte.
         La fiche imprimable et la prévisualisation restent sans cases. */
      if (inList) { html += "</ul>"; inList = false; }
      /* W110-01 : session incompatible, aucune coche affichée —
         elle ne doit pas être attribuée à un autre ingrédient. */
      var checked = !hideChecks && !!(cookingSession &&
        cookingSession.checkedIngredients[index]);
      html += '<button class="ingredient-check' + (checked ? " done" : "") +
        '" type="button" data-ingredient-index="' + index +
        '" aria-pressed="' + (checked ? "true" : "false") +
        '" aria-label="' + (checked ? "Décocher : " : "Cocher : ") +
        esc(line) + '"><span class="check-box" aria-hidden="true">' +
        (checked ? "✓" : "") + '</span><span class="check-text">' +
        esc(line) + "</span></button>";
    } else {
      if (!inList) { html += '<ul class="plain">'; inList = true; }
      html += "<li>" + esc(line) + "</li>";
    }
  });
  if (inList) html += "</ul>";
  return compact ? html : html + "</div>";
}
function listSection(title, items) {
  if (!items.length) return "";
  var html = "<h2>" + title + '</h2><div class="card"><ul class="plain">';
  items.forEach(function (p) { html += "<li>" + esc(p) + "</li>"; });
  return html + "</ul></div>";
}
/* Contenu de la fiche, sans boutons ni navigation : partagé par
   l’écran recette et par la fiche imprimable autonome (W70-01). */
function recipeContentHtml(r, checkableIngredients, ratingHtml) {
  var html = "<h1>" + esc(r.title) + "</h1>";
  html += durationHtml(r);
  if (r.subtitle) html += '<p class="subtitle">' + esc(r.subtitle) + "</p>";
  if (recipeCategoryNames(r).length || r.status || r.cookingProgram) {
    html += '<div class="chips">';
    recipeCategoryNames(r).forEach(function (name) {
      html += '<span class="chip beige">' + esc(name) + "</span>";
    });
    if (r.status) html += '<span class="chip vert">' + esc(STATUS_LABELS[r.status]) + "</span>";
    if (r.cookingProgram)
      html += '<span class="chip bleu">Programmation : ' +
        esc(PROGRAM_LABELS[r.cookingProgram] || r.cookingProgram) + "</span>";
    html += "</div>";
  }
  if (ratingHtml) html += '<button class="cooking-mode-btn no-print" id="btn-cooking-mode" type="button">Mode cuisine</button><button class="btn shopping-cta no-print" id="btn-shopping-list" type="button">Liste de courses</button>' + ratingHtml;
  var perPerson = pricePerPerson(r);
  var hasTotalCost = typeof r.totalCost === "number" && isFinite(r.totalCost) && r.totalCost >= 0;
  if (r.servings || hasTotalCost) {
    html += '<section class="tile vert price-tile"><div class="tile-title">Prix de revient</div>';
    if (r.servings)
      html += '<div class="price-people">Pour ' + r.servings +
        (r.servings === 1 ? " personne" : " personnes") + "</div>";
    if (hasTotalCost)
      html += '<div class="price-grid">' +
        '<div class="price-cell"><div class="price-label">Coût total</div>' +
        '<div class="price-amount">' + formatEuro(r.totalCost) + "</div></div>" +
        (perPerson !== null ? '<div class="price-cell"><div class="price-label">Par personne</div>' +
        '<div class="price-amount">' + formatEuro(perPerson) + "</div></div>" : "") + "</div>" +
        '<div class="price-note">Coût estimé</div>';
    html += "</section>";
  }
  html += ingredientsSection(r.ingredients, checkableIngredients,
    cookingSessionIncompatible(cookingSession, r));
  html += listSection("Préparation", r.preparation);

  if (r.tiles.length) {
    html += "<h2>Réglages de cuisson</h2>";
    r.tiles.forEach(function (t) {
      html += '<section class="tile ' + esc(t.kind) + '">' +
        '<div class="tile-title">' + esc(t.title) + "</div>";
      if (t.mode) html += '<div class="mode">' + esc(t.mode) + "</div>";
      if (t.temp) html += '<div class="temp">' + esc(t.temp) + "<small> °C</small></div>";
      if ((t.coreTemp || "").trim())
        html += '<div class="core-temp">À cœur' +
          ((t.coreFood || "").trim() ? " : " + esc(t.coreFood.trim()) : "") +
          " ≥ " + esc(t.coreTemp.trim()) + " °C</div>";
      if (t.lines.length) {
        html += "<ul>";
        t.lines.forEach(function (l) {
          html += "<li><span>" + esc(l.label) + '</span><span class="dur">' + esc(l.value) + "</span></li>";
        });
        html += "</ul>";
      }
      html += "</section>";
    });
  }

  if (r.timeline.length) {
    html += "<h2>Chronologie</h2>";
    r.timeline.forEach(function (s) {
      html += '<section class="step-card"><div class="when">' + esc(timeLabel(s.time)) + "</div>";
      if (s.title) html += '<div class="step-title">' + esc(s.title) + "</div>";
      html += '<div class="instructions">';
      html += instructionHtml(s.text);
      html += "</div></section>";
    });
  }

  html += listSection("Points de vigilance", r.vigilance);
  html += listSection("Observations", r.observations);
  if (r.lastTried || r.nextAdjustments) {
    html += "<h2>Suivi personnel</h2>" + '<div class="card">';
    if (r.lastTried)
      html += '<div class="kv"><span>Dernier essai</span><span class="v">' +
        esc(r.lastTried.split("-").reverse().join("/")) + "</span></div>";
    if (r.nextAdjustments)
      html += '<div class="kv"><span>Ajustements pour la prochaine fois</span><span class="v">' +
        esc(r.nextAdjustments) + "</span></div>";
    html += "</div>";
  }
  return html;
}
function ratingSectionHtml(r) {
  var html = '<section class="card rating-card no-print" aria-label="Notation personnelle">' +
    '<div class="rating-label">Ta note</div>' +
    '<div class="rating-stars" role="group" aria-label="Noter cette recette de 1 à 5 étoiles">';
  for (var i = 1; i <= 5; i++) {
    var active = r.rating && i <= r.rating;
    html += '<button class="rating-star' + (active ? " active" : "") +
      '" type="button" data-rating="' + i + '" aria-pressed="' +
      (r.rating === i ? "true" : "false") + '" aria-label="' +
      (r.rating === i
        ? "Retirer la note de " + i + " sur 5"
        : "Noter " + i + " sur 5") + '">' + (active ? "★" : "☆") + "</button>";
  }
  html += '</div><div class="rating-status" id="rating-status">' +
    (r.rating
      ? r.rating + " sur 5 — touche la même étoile pour retirer la note."
      : "Pas encore notée. Touche une étoile pour noter.") +
    "</div></section>";
  return html;
}
function renderRecipe(id) {
  if (blockWhileImportUncertain()) return;
  var r = findRecipe(id);
  if (!r) { renderHome(); return; }
  ensureCookingSession(r.id, r.title);
  ensureShoppingSession(r.id);
  cookingSession.inCookingMode = false;
  releaseCookingWakeLock();
  collectCurrentSection = null;
  renderNav();
  var html = '<div class="top-row no-print">' +
    '<button class="back" id="btn-back">‹ Recettes</button>' +
    '<span class="top-actions">' +
    '<details id="recipe-options"><summary aria-label="Actions de la recette">⋯</summary><div class="recipe-menu">' +
    '<button class="btn" id="btn-edit">Modifier la recette</button>' +
    '<button class="btn" id="btn-export-recipe">Exporter la recette</button>' +
    '<button class="btn" id="btn-print">Imprimer / PDF</button>' +
    '<button class="btn" id="btn-duplicate">Dupliquer</button>' +
    '<button class="btn" id="btn-heart">' + (r.favorite ? "Retirer des favoris" : "Ajouter aux favoris") + '</button>' +
    '<button class="btn danger" id="btn-trash">Placer dans la corbeille</button></div></details></span></div>' +
    noticeHtml() + cookingSessionBannerHtml() +
    '<div class="eyebrow">Fiche recette</div>' + recipeContentHtml(r, false, ratingSectionHtml(r));
  html +=     "<footer>MES RECETTES AIR FRYER</footer>";
  app.innerHTML = html;
  window.scrollTo(0, 0);
  bindUnsavedBanner();
  bindCookingSessionBanner(function () { renderRecipe(r.id); });
  bindGesture(document.getElementById("btn-back"), "click", renderHome);
  bindGesture(document.getElementById("btn-cooking-mode"), "click", function () {
    enterCookingMode(r.id);
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-rating]"),
    function (el) {
      bindGesture(el, "click", function () {
        var value = Number(el.getAttribute("data-rating"));
        var next = r.rating === value ? null : value;
        var saved = setRecipeRating(r.id, next);
        if (!el.isConnected) return;
        r = findRecipe(r.id) || r;
        /* W80-01 : mise à jour des étoiles en place, sans re-rendu de la
           fiche — la position de défilement est conservée. */
        Array.prototype.forEach.call(app.querySelectorAll("[data-rating]"),
          function (star) {
            var starValue = Number(star.getAttribute("data-rating"));
            var active = r.rating && starValue <= r.rating;
            if (active) star.classList.add("active");
            else star.classList.remove("active");
            star.textContent = active ? "★" : "☆";
            star.setAttribute("aria-pressed",
              r.rating === starValue ? "true" : "false");
            star.setAttribute("aria-label", r.rating === starValue
              ? "Retirer la note de " + starValue + " sur 5"
              : "Noter " + starValue + " sur 5");
          });
        var status = document.getElementById("rating-status");
        if (status)
          status.textContent = saved
            ? (r.rating
              ? r.rating + " sur 5 — touche la même étoile pour retirer la note."
              : "Note retirée. Pas encore notée.")
            : (notice ? notice.text : "Note non enregistrée sur cet appareil.");
      });
    });
  Array.prototype.forEach.call(app.querySelectorAll("[data-ingredient-index]"),
    function (el) {
      bindGesture(el, "click", function () {
        /* V1.1.3 M02 : cocher pour la session exige le vrai
           carnet, jamais la recette d’exemple provisoire. */
        if (blockUntilOriginalNotebookReread()) return;
        if (cookingSession.active &&
            blockCookingActionIfStale(r.id))
          return;
        /* W110-01 : session incompatible, ne rien cocher avant la
           décision explicite affichée dans la bannière. */
        if (cookingSessionIncompatible(cookingSession, r)) {
          renderRecipe(r.id);
          return;
        }
        var index = el.getAttribute("data-ingredient-index");
        if (cookingSession.checkedIngredients[index])
          delete cookingSession.checkedIngredients[index];
        else cookingSession.checkedIngredients[index] = true;
        /* T07 : coche conservée si la session est active.
           W110-04 : avertissement immédiat en place si la
           conservation échoue, sans réafficher la fiche. */
        if (cookingSession.active) {
          persistCookingSession();
          /* V1.1.3 C01 : session changée ailleurs, afficher la
             carte de relecture plutôt que la seule coche. */
          if (cookingSessionBlocked) {
            renderRecipe(r.id);
            return;
          }
          updateSessionPersistWarning();
        }
        /* W80-01 : mise à jour de la seule case, sans re-rendu de la
           fiche — la position de défilement est conservée. */
        var checked = !!cookingSession.checkedIngredients[index];
        if (checked) el.classList.add("done");
        else el.classList.remove("done");
        el.setAttribute("aria-pressed", checked ? "true" : "false");
        var box = el.querySelector(".check-box");
        if (box) box.textContent = checked ? "✓" : "";
        var text = el.querySelector(".check-text");
        el.setAttribute("aria-label",
          (checked ? "Décocher : " : "Cocher : ") +
          (text ? text.textContent : ""));
      });
    });
  bindGesture(document.getElementById("btn-actions-top"), "click", function () {
    var actions = document.getElementById("recipe-actions");
    if (actions && actions.scrollIntoView)
      actions.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  bindGesture(document.getElementById("btn-shopping-list"), "click", function () {
    renderShoppingList(r.id);
  });
  bindGesture(document.getElementById("btn-edit"), "click", function () { renderEditHub(r.id); });
  bindGesture(document.getElementById("btn-export-recipe"), "click", function () {
    exportRecipeJson(r.id);
  });
  bindGesture(document.getElementById("btn-print"), "click", function () {
    printRecipe(r.id);
  });
  bindGesture(document.getElementById("btn-heart"), "click", function () {
    if (blockUntilOriginalNotebookReread()) return;
    if (blockIfNotebookStale()) return;
    toggleFavorite(r.id); renderRecipe(r.id);
  });
  bindGesture(document.getElementById("btn-duplicate"), "click", function () {
    if (duplicateDraft(r.id)) renderEditHub(draft.id);
  });
  bindGesture(document.getElementById("btn-trash"), "click", function () {
    return confirmTrashRecipe(r);
  });
}

/* ---------- Liste de courses — familles de rayons, partage local ----------
   Classement indicatif sans modifier les ingrédients ni leurs quantités.
   L'index original identifie chaque case, y compris les doublons. */
var SHOPPING_FAMILIES = ["Fruits et légumes", "Viandes et volailles",
  "Poissons et fruits de mer", "Produits frais et œufs", "Boulangerie",
  "Épicerie", "Surgelés", "Boissons", "Autres / À classer"];
function shoppingFamily(line) {
  var t = String(line || "").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/æ/g, "ae");
  // Les unités de mesure ne sont pas des ingrédients (« cuillère à café »).
  t = t.replace(/\b(?:cuilleres?|c\.)\s*(?:a|à)\s*(?:cafe|soupe)\b/g, " ");
  // Les formes congelées priment ; beurre demi-sel reste un produit frais.
  if (/\b(congeles?|congelees?|surgeles?|surgelees?)\b/.test(t)) return 6;
  if (/\bbeurre\s+demi[ -]sel\b/.test(t)) return 3;
  if (/\b(en poudre|en conserve|en boite|deshydrates?|seches?|huile|huiles|vinaigre|moutarde|paprika|epices?|herbes de provence|sel|poivre|farine|sucre|miel|riz|pates|semoule|quinoa|sauce|bouillon|levure|chapelure|cafe|chocolat|cacao|lentilles?|pois chiches|confiture|flocons|amandes?|noisettes?)\b/.test(t)) return 5;
  if (/\b(oeufs?|lait|creme|beurre|fromages?|cheddar|emmental|mozzarella|parmesan|yaourts?|ricotta|feta|skyr|mascarpone)\b/.test(t)) return 3;
  if (/\b(poulets?|pilons?|dinde|porc|boeufs?|veau|agneau|canard|viandes?|steaks?|rots?|rotis?|jambon|lardons?|bacon|saucisses?|poitrine fumee|filet mignon|merguez)\b/.test(t)) return 1;
  if (/\b(cabillaud|saumon|thon|truite|poissons?|colin|merlu|dorade|crevettes?|moules?|calamars?|sardines?|lieu noir|fruits de mer|maquereaux?)\b/.test(t)) return 2;
  if (/\b(vin|biere|cidre|jus d.orange|jus de fruits|eau minerale|boisson)\b/.test(t)) return 7;
  if (/\b(pains?|baguettes?|brioche|croissants?|pitas?|wraps?)\b/.test(t)) return 4;
  if (/\b(courgettes?|tomates?|oignons?|echalotes?|ail|carottes?|pommes?|poires?|oranges?|citrons?|bananes?|avocats?|salades?|laitues?|poireaux?|choux?|champignons?|aubergines?|poivrons?|brocolis?|epinards?|concombres?|radis|haricots verts|persil|ciboulette|basilic|coriandre|herbes aromatiques|fruits?|legumes?)\b/.test(t)) return 0;
  return 8;
}
function shoppingItems(r) {
  return (r.ingredients || []).map(function (line, index) {
    return { index: index, line: line, group: ingredientGroupName(line),
      family: shoppingFamily(line) };
  }).filter(function (item) { return !item.group && String(item.line).trim(); })
    .sort(function(a,b){return a.family-b.family || a.index-b.index;});
}
function shoppingRemainingItems(r, checked) {
  return shoppingItems(r).filter(function(item){return !checked || !checked[item.index];});
}
function shoppingRemainingText(r, checked) {
  var items = shoppingRemainingItems(r, checked);
  if (!items.length) return "";
  var lines = ["Liste de courses — " + r.title];
  if (r.servings) lines.push(r.servings + (r.servings === 1 ? " personne" : " personnes"));
  var lastFamily = -1;
  items.forEach(function (item) {
    if (item.family !== lastFamily) {
      lines.push("", SHOPPING_FAMILIES[item.family]);
      lastFamily = item.family;
    }
    lines.push(item.line);
  });
  return lines.join("\n");
}
// L'URL est locale à Raccourcis, pas une requête vers un serveur.
// La note accompagne chaque rappel ; les rayons sont gérés par Apple.
function shoppingRemindersURL(r, checked) {
  var items = shoppingRemainingItems(r, checked);
  if (!items.length) return "";
  var payload = {recette:r.title, articles:items.map(function(item){return item.line;})};
  return "shortcuts://run-shortcut?name=Courses%20Air%20Fryer&input=text&text=" +
    encodeURIComponent(JSON.stringify(payload));
}
function copyShoppingRemaining(r) {
  var session = ensureShoppingSession(r.id);
  var text = shoppingRemainingText(r, session.checked);
  var status = document.getElementById("shopping-copy-status");
  var fallback = document.getElementById("shopping-copy-fallback");
  if (!text) {
    /* W90-02 : aucun texte de secours périmé quand tout est coché. */
    if (fallback) { fallback.classList.add("hidden"); fallback.value = ""; }
    if (status) status.textContent =
      "Tout est coché : aucun achat restant à copier.";
    return Promise.resolve(false);
  }
  /* W90-02 : si les coches changent pendant la copie asynchrone, le
     résultat (succès ou secours) ne doit pas réafficher un texte
     devenu obsolète. */
  function stillCurrent() {
    return shoppingRemainingText(r, session.checked) === text;
  }
  function staleCopy() {
    if (fallback) { fallback.classList.add("hidden"); fallback.value = ""; }
    if (status) status.textContent = shoppingRemainingText(r, session.checked)
      ? "Liste modifiée : les achats restants ont changé, copie-les à nouveau."
      : "Tout est coché : aucun achat restant à copier.";
    return false;
  }
  function showFallback() {
    if (!stillCurrent()) return staleCopy();
    if (fallback) {
      fallback.classList.remove("hidden");
      fallback.value = text;
      if (fallback.focus) fallback.focus();
      if (fallback.select) fallback.select();
    }
    if (status) status.textContent =
      "Copie automatique indisponible : la liste ci-dessous est " +
      "sélectionnée, copie-la avec le menu de ton appareil.";
    return false;
  }
  try {
    if (typeof navigator !== "undefined" && navigator.clipboard &&
        typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).then(function () {
        if (!stillCurrent()) return staleCopy();
        if (fallback) { fallback.classList.add("hidden"); fallback.value = ""; }
        if (status) status.textContent =
          "Liste des achats restants copiée.";
        return true;
      }).catch(function () { return showFallback(); });
    }
  } catch (e) { /* repli ci-dessous */ }
  return Promise.resolve(showFallback());
}
function renderShoppingList(id) {
  if (blockWhileImportUncertain()) return;
  var r = findRecipe(id);
  if (!r) { renderHome(); return; }
  ensureShoppingSession(r.id);
  collectCurrentSection = null;
  renderNav();
  var items = shoppingItems(r);
  var remaining = items.filter(function (item) {
    return !shoppingSession.checked[item.index];
  }).length;
  var html = '<div class="top-row no-print">' +
    '<button class="back" id="btn-shopping-back" type="button">‹ Fiche</button></div>' +
    noticeHtml() + "<h1>Liste de courses</h1>" +
    '<p class="subtitle">' + esc(r.title) + "</p>";
  if (!items.length) {
    html += '<div class="card"><p style="margin:0">Aucun ingrédient ' +
      "dans cette recette : la liste de courses est vide.</p></div>";
  } else {
    html += (r.servings ? '<p class="shopping-portions">' + esc(String(r.servings)) +
      (r.servings === 1 ? " personne" : " personnes") + '</p>' : '') +
      '<p class="hint">Coche uniquement ce que tu as déjà à la maison. Les ingrédients non cochés seront envoyés vers ta liste d’achats.</p><p class="shopping-remaining" id="shopping-remaining">' +
      remaining + (remaining === 1 ? " achat restant" : " achats restants") +
      " sur " + items.length + ".</p>" +
      '<div class="card shopping-families">';
    var currentFamily = -1;
    items.forEach(function (item) {
      var line = item.line, index = item.index;
      if (item.family !== currentFamily) {
        html += '<h3 class="ingredient-group shopping-family">' + esc(SHOPPING_FAMILIES[item.family]) + "</h3>";
        currentFamily = item.family;
      }
      var checked = !!shoppingSession.checked[index];
      html += '<button class="ingredient-check' + (checked ? " done" : "") +
        '" type="button" data-shopping-index="' + index +
        '" aria-pressed="' + (checked ? "true" : "false") +
        '" aria-label="' + (checked ? "Décocher : " : "Cocher : ") +
        esc(line) + '"><span class="check-box" aria-hidden="true">' +
        (checked ? "✓" : "") + '</span><span class="check-text">' +
        esc(line) + "</span></button>";
    });
    html += "</div>" +
      '<details class="shopping-share no-print" id="shopping-share">' +
      '<summary class="btn primary" id="btn-shopping-menu">Partager mes courses</summary>' +
      '<div class="card shopping-destinations">' +
      '<button class="btn" id="btn-shopping-reminders" type="button">Rappels Apple</button>' +
      '<button class="btn" id="btn-shopping-copy" type="button">Notes / autres apps</button>' +
      '<button class="btn" id="btn-shopping-fallback-copy" type="button">Copier la liste</button>' +
      '<details class="shopping-setup"><summary>Cocher les achats dans Notes</summary>' +
      '<p>Le partage vers Notes transmet du texte. Pour créer de vraies cases à cocher, copie la liste dans une note, sélectionne les lignes d’achats rayon par rayon, puis utilise le bouton Liste de tâches de Notes.</p>' +
      '<p>Dans Réglages de l’iPhone &gt; Apps &gt; Notes &gt; Trier les éléments cochés, choisis Automatiquement : ils descendent en bas de leur liste. Pour une liste déjà prête à cocher, préfère Rappels.</p></details>' +
      '<details class="shopping-setup"><summary>Configurer Rappels (une seule fois)</summary>' +
      '<p>La liste « Courses Air Fryer » permet de cocher chaque achat séparément dans Rappels.</p>' +
      '<ol><li>Dans Rappels, crée une liste « Courses Air Fryer », de type Courses si proposé.</li>' +
      '<li>Dans Raccourcis, crée un raccourci nommé exactement « Courses Air Fryer ».</li>' +
      '<li>Ajoute « Obtenir le dictionnaire à partir de l’entrée » (entrée du raccourci).</li>' +
      '<li>Ajoute deux actions « Obtenir la valeur du dictionnaire », avec ce même dictionnaire : une pour la clé recette, une pour la clé articles.</li>' +
      '<li>Ajoute « Répéter avec chaque élément » de la valeur articles.</li>' +
      '<li>Dans la répétition, ajoute « Ajouter un nouveau rappel » : titre = élément répété, liste = Courses Air Fryer, notes = valeur recette (dans les options de l’action).</li></ol>' +
      '<p>Au premier envoi, autorise l’accès à Rappels si demandé. Chaque envoi ajoute de nouveaux rappels : évite de relancer inutilement.</p>' +
      '</details></div></details>' +
      '<p class="shopping-copy-status" id="shopping-copy-status" ' +
      'aria-live="polite"></p>' +
      '<textarea class="hidden" id="shopping-copy-fallback" readonly ' +
      'aria-label="Liste des achats restants à copier"></textarea>' +
      '<p class="hint">Rayons indicatifs. Les coches de cette liste sont temporaires ; elles ne modifient pas la recette.</p>';
  }
  html += "<footer>MES RECETTES AIR FRYER</footer>";
  app.innerHTML = html;
  window.scrollTo(0, 0);
  bindUnsavedBanner();
  bindGesture(document.getElementById("btn-shopping-back"), "click",
    function () { renderRecipe(r.id); });
  Array.prototype.forEach.call(app.querySelectorAll("[data-shopping-index]"),
    function (el) {
      bindGesture(el, "click", function () {
        var index = el.getAttribute("data-shopping-index");
        if (shoppingSession.checked[index])
          delete shoppingSession.checked[index];
        else shoppingSession.checked[index] = true;
        /* W80-01 : mise à jour de la seule case, position conservée. */
        var checked = !!shoppingSession.checked[index];
        if (checked) el.classList.add("done");
        else el.classList.remove("done");
        el.setAttribute("aria-pressed", checked ? "true" : "false");
        var box = el.querySelector(".check-box");
        if (box) box.textContent = checked ? "✓" : "";
        var text = el.querySelector(".check-text");
        el.setAttribute("aria-label",
          (checked ? "Décocher : " : "Cocher : ") +
          (text ? text.textContent : ""));
        var left = shoppingItems(r).filter(function (item) {
          return !shoppingSession.checked[item.index];
        }).length;
        var remainingEl = document.getElementById("shopping-remaining");
        if (remainingEl)
          remainingEl.textContent = left +
            (left === 1 ? " achat restant" : " achats restants") +
            " sur " + shoppingItems(r).length + ".";
        /* W90-02 : le texte de secours ne doit jamais rester
           obsolète après modification des coches, tout coché
           compris : le masquer et l’effacer, statut cohérent. */
        var fallbackEl = document.getElementById("shopping-copy-fallback");
        var statusEl = document.getElementById("shopping-copy-status");
        var fallbackWasShown = fallbackEl &&
          !fallbackEl.classList.contains("hidden");
        if (fallbackEl) {
          fallbackEl.classList.add("hidden");
          fallbackEl.value = "";
        }
        if (statusEl && (fallbackWasShown || statusEl.textContent))
          statusEl.textContent = left === 0
            ? "Tout est coché : aucun achat restant à copier."
            : "Liste modifiée : les achats restants ont changé, copie-les à nouveau.";
      });
    });
  var copyBtn = document.getElementById("btn-shopping-copy");
  if (copyBtn) bindGesture(copyBtn, "click", function () {
    var text = shoppingRemainingText(r, ensureShoppingSession(r.id).checked);
    if (!text) { copyShoppingRemaining(r); return; }
    if (typeof navigator.share === "function") {
      try {
        navigator.share({title:"Liste de courses — "+r.title,text:text}).catch(function(err){
          if(err && err.name==="AbortError") return;
          var status=document.getElementById("shopping-copy-status");
          if(status) status.textContent="Partage indisponible. Utilise Copier.";
        });
      } catch(e) { copyShoppingRemaining(r); }
    } else copyShoppingRemaining(r);
  });
  bindGesture(document.getElementById("btn-shopping-fallback-copy"),"click",function(){copyShoppingRemaining(r);});
  var lastRemindersSend = 0;
  bindGesture(document.getElementById("btn-shopping-reminders"),"click",function(){
    var url = shoppingRemindersURL(r, ensureShoppingSession(r.id).checked);
    var status = document.getElementById("shopping-copy-status");
    if (!url) {
      if(status) status.textContent = "Tout est coché : aucun achat restant à transmettre.";
      return;
    }
    if (Date.now() - lastRemindersSend < 1500) return;
    lastRemindersSend = Date.now();
    if (status) status.textContent = "Vérifie les achats dans Rappels. Si le raccourci est absent, configure-le une fois.";
    try { window.location.href = url; }
    catch (e) { if(status) status.textContent = "Ouverture de Raccourcis indisponible sur cet appareil."; }
  });
}

/* ---------- Mode cuisine : V1.4.0 ---------- 
   Préparation puis chronologie existante. Navigation libre,
   confirmation manuelle décochable, repères prévus, aucun
   chronomètre général, session conservée et fin explicite. */
function exitCookingMode(id) {
  /* Sortie du mode : retour fiche, session active conservée,
     maintien de l’écran libéré. */
  if (cookingSession) {
    cookingSession.inCookingMode = false;
    releaseCookingWakeLock();
  }
  renderRecipe(id);
}
// Une seule source pour la fiche et le mode cuisine. Le texte reste libre.
function instructionHtml(text) {
  return String(text || "").split("\n").filter(function(line){return line.trim();})
    .map(function(line){return "<p>" + esc(line) + "</p>";}).join("");
}

// Ne jamais substituer les paramètres de l’exemple à ceux d’une fiche personnalisée.
function guideTemplate(r,step) {
  if (!step) return 0;
  var model=SEED.recipes[0], i=step.localIndex;
  function same(a,b) { return JSON.stringify(a)===JSON.stringify(b); }
  if(step.phase==="preparation") {
    if(step.text!==model.preparation[i]) return 0;
    if(i===0 && !same(r.ingredients.slice(0,5),model.ingredients.slice(0,5))) return 0;
    return i+1;
  }
  function matches(j) {
    var a=r.timeline[j], b=model.timeline[j];
    return a && b && a.time===b.time && a.title===b.title && a.text===b.text;
  }
  // Les réglages affichés peuvent dépendre d'une cuisson lancée plus tôt.
  function settings(t) {
    return t && [t.title,t.mode,t.temp,t.coreTemp,t.coreFood,
      (t.lines||[]).map(function(l){return [l.label,l.value];})];
  }
  if(!matches(i) || r.cookingProgram || !same(r.ingredients,model.ingredients) ||
     !same(r.preparation,model.preparation) || r.tiles.length!==model.tiles.length) return 0;
  // Pour les paliers, vérifier le départ du poulet et les réglages intermédiaires.
  if(i>=1 && i<=4 && !matches(0)) return 0;
  if(i===3 && (!matches(1) || !matches(2))) return 0;
  var devices=[[0,2],[1],[1],[0],[0,1],[0,2],[0,1,2]][i];
  return devices.every(function(k){return same(settings(r.tiles[k]),settings(model.tiles[k]));}) ? i+4 : 0;
}
function personalAction(step,phase) {
  var title=(step.title||"").trim(), body=step.text.trim();
  if(title.toLowerCase()===phase.toLowerCase() && body) title="";
  var removeHeading=!!title;
  if(!title) {
    var rice=/^Rincer le riz(?=\s|[.]|$)/i.exec(body);
    if(rice) { title=rice[0]; removeHeading=true; }
    else if(/^(Tiroir\s+[12]|Poêle)\s*[:·]/i.test(body)) title="Suivre les consignes";
    else {
      title=body.split(/\n/)[0].replace(/([.!?]) +[A-ZÀ-ÖØ-Þ].*$/,"$1");
      body=body.slice(title.length).trim();
    }
  }
  // Omettre seulement une phrase initiale identique au titre dans la vue guidée.
  // Une précision sur le même geste (outil, quantité…) reste intégralement visible.
  if(removeHeading) {
    var heading=title.replace(/\.$/,"").trim();
    if(heading && body.startsWith(heading)) {
      var rest=body.slice(heading.length);
      if(!rest || /^(?:[ \t]*\r?\n|\.(?:\s|$))/.test(rest))
        body=rest.replace(/^\./,"").trim();
    }
  }
  return {title:title,body:body.replace(/([.!?]) +(?=[A-ZÀ-ÖØ-Þ])/g,"$1\n")};
}
function guidePhoto(file) {
  return '<img alt="" class="guide-photo" src="guide/'+file+'.webp" onerror="this.hidden=true">';
}
function pairAction(photo,device,food,value,action,detail,color) {
  return '<div class="guide-pair"><div class="guide-row '+color+'">'+guidePhoto(photo)+
    '<div><b>'+device+'</b><strong>'+food+'</strong><em>'+value+'</em></div></div><b>'+action+'</b><div>'+detail+'</div></div>';
}
function illustratedAction(n,g) {
  if(n===4 || n===8) {
    var parallel='<div class="simul">En parallèle</div>';
    return n===4 ?
      pairAction("d0","Tiroir 1 · AIR FRY","Pilons de poulet","200 °C · ≈ 25 min","Dépose les 2 pilons marinés.","Lance la cuisson.","brown")+parallel+
      pairAction("d1","Poêle · Feu moyen","Champignons","20 à 30 min","Fais revenir les champignons surgelés.","Cuis séparément chaque espèce identifiée avec certitude, selon ses exigences.","green") :
      pairAction("d2","Tiroir 1 · Sonde","Pilons de poulet","74 °C minimum","Sonde chaque pilon à cœur, loin de l’os.","Sous 74 °C, prolonge et sonde à nouveau.<br>Réserve les courgettes si elles sont cuites.","brown")+parallel+
      pairAction("d3","Tiroir 2 · Éteint","Riz","5 min de repos","Laisse le riz cuit à couvert.","","blue");
  }
  var item=n===1 ? [
    ["Verse 1 cuillère à soupe d’huile d’olive dans un bol."],
    ["Ajoute à l’huile et mélange.",'<div class="spices">Paprika <b>1 c. à café</b>Ail en poudre <b>½ c. à café</b></div>',"Herbes de Provence, sel et poivre selon ton goût."],
    ["Enrobe les 2 pilons de marinade, puis couvre le bol.","30 min au réfrigérateur"]
  ][g] : {
    2:["Rince le riz à l’eau froide, puis égoutte-le.","","Dépose-le dans un bol résistant à 240 °C. Garde l’eau de cuisson à part pour le moment."],
    3:["Coupe les courgettes en deux dans la longueur, puis en demi-rondelles de 1,5 à 2 cm.","","Ajoute un filet d’huile d’olive, du sel et du poivre. Réserve."],
    5:["Préchauffe le tiroir 2 à vide.","<small>Tiroir 2 · AIR FRY</small>240 °C · 5 min","Pendant ce temps, fais bouillir ta quantité habituelle d’eau pour le riz."],
    6:["Verse l’eau bouillante sur le riz. Couvre le bol et place-le dans le tiroir 2 préchauffé.","<small>Tiroir 2 · AIR FRY</small>240 °C · 16 min","Si ton appareil autorise l’aluminium, fixe-le bien au bol, loin de la résistance."],
    7:["Retourne les 2 pilons et ajoute les courgettes assaisonnées.","<small>Tiroir 1 · AIR FRY</small>200 °C","Il reste 12 min de cuisson. Garde le réglage en cours."],
    9:["Réunis les pilons, les courgettes et les champignons dans le tiroir 1.","<small>Tiroir 1 · AIR FRY</small>180 °C · 3 à 5 min","Le poulet et les champignons doivent déjà être entièrement cuits. Ajoute ail et persil si tu veux."],
    10:["Sors le bol avec des maniques. Découvre le riz en prenant garde à la vapeur.","","Sers-le avec les 2 pilons, les courgettes et les champignons bien cuits."]
  }[n];
  return '<div class="guide-single" style="--diam:'+([0,g===1?222:275,298,276,0,243,220,257,0,262,290][n])+'px">'+
    guidePhoto(n===1?g+1:"s"+n)+'<strong>'+item[0]+'</strong>'+
    (item[1]?'<div class="setting '+(n===5||n===6?"blue":n===1?"green":"brown")+'">'+item[1]+'</div>':'')+
    (item[2]?'<div>'+item[2]+'</div>':'')+'</div>';
}
function guideView(r,steps,index,g) {
  var n=index+1, step=steps[index], prep=step.phase==="preparation";
  var template=guideTemplate(r,step), illustrated=!!template;
  var phase=prep?"Préparation":template===10?"Service":"Cuisson";
  var personal=illustrated?null:personalAction(step,phase);
  var title=illustrated?["Préparer la marinade","Rincer le riz","Couper les courgettes","Lancer les deux cuissons","Préchauffer le tiroir 2","Mettre le riz à cuire","Retourner les pilons","Contrôler la cuisson","Réunir les ingrédients","Servir le plat"][template-1]:personal.title;
  var when=illustrated?(template===1?"Geste "+(g+1)+" sur 3":template<4?"Pendant les 30 min de marinade":template===4?"Après les 30 min de marinade":template<9?"Après "+parseInt(step.time,10)+" min de cuisson du poulet":template===9?"Finition":"À table"):timeLabel(step.time||"");
  if((template===2 || template===3) && r.preparation[0]!==SEED.recipes[0].preparation[0]) when="";
  if(!illustrated && !step.time) when="";
  return '<section class="guide'+(illustrated?"":" guide-personal")+'"><header><b>'+esc(r.title)+'</b><button id="guide-open" aria-haspopup="dialog">☰  Étapes</button></header>'+
    '<div class="guide-meta"><b>'+phase+'</b>Étape '+n+' sur '+steps.length+'</div><div class="guide-track"><div style="width:'+(100*n/steps.length)+'%"></div></div>'+
    (personal && title.length>48 ? '<h1 class="guide-long-title">' : '<h1>')+esc(title)+'</h1><div class="guide-time">'+esc(when)+'</div><div class="guide-content">'+
    (illustrated?illustratedAction(template,g):'<div class="guide-copy">'+guidedInstructions(personal.body,true)+'</div>')+'</div></section>'+
    '<div class="guide-bottom"><button id="btn-cooking-prev" '+(!index&&(!illustrated||!g)?"disabled":"")+'>Précédent</button>'+
    (n===steps.length && !(template===1 && g<2)?'<button id="btn-cooking-finish">Terminer</button>':'<button id="btn-cooking-next">Suivant</button>')+'</div>';
}
function renderCookingMode(id, sessionResult) {
  if (blockWhileImportUncertain()) return;
  /* V1.1.3 M02 : jamais de cuisine sur la recette d’exemple. */
  if (blockUntilOriginalNotebookReread()) return;
  if (blockIfNotebookStale(sessionResult)) return;
  if (!data) { renderRecovery(); return; }
  /* V1.1.3 C01 : session changée ailleurs, décision sur la
     fiche après relecture, pas de progression sur l’ancienne. */
  if (cookingSessionBlocked) { renderRecipe(id); return; }
  var r = findRecipe(id);
  if (!r) { renderHome(); return; }
  if (activeCookingSession && activeCookingSession.recipeId !== id) {
    /* Jamais d’écrasement silencieux : retour à la fiche, où la
       bannière propose de reprendre ou terminer la session. */
    notice = { type: "err", text: "Une session de cuisine est déjà " +
      "en cours sur une autre recette : elle est conservée. " +
      "Reprends-la ou termine-la avant d’en commencer une autre." };
    renderRecipe(id);
    return;
  }
  if (cookingSessionBlocked && !activeCookingSession) {
    /* W110-03 : pas d’activation tant que la session enregistrée
       n’a pas été relue ; décision sur la fiche. */
    renderRecipe(id);
    return;
  }
  if (activeCookingSession &&
      cookingSessionIncompatible(activeCookingSession, r)) {
    /* W110-01 : décision explicite sur la fiche avant reprise. */
    renderRecipe(id);
    return;
  }
  var session = ensureCookingSession(r.id, r.title);
  if (!session.active) activateCookingSession(session, r.title, r);
  session.inCookingMode = true;
  collectCurrentSection = null;
  renderNav();
  var steps = guidedSteps(r);
  var index = guidedIndex(session, steps);
  var doneCount = steps.filter(function (st) {
    return guideDone(session, st);
  }).length;
  var wakeOn = session.wakeLockState === "on" ||
    session.wakeLockState === "pending";
  var wakeLabel = wakeOn
    ? "Garder l’écran allumé : oui"
    : "Garder l’écran allumé : non";
  var illustrated = guideTemplate(r,steps[0]) === 1;
  var alerts = noticeHtml()+cookingSessionBlockedHtml()+cookingSessionPersistWarningHtml();
  var html = '<div class="top-row no-print"><button class="back" id="btn-cooking-quit" type="button">‹ Quitter</button>'+
    (steps.length ? '<button id="guide-close" class="back">Fermer ×</button>' : 'Mode cuisine')+'</div>';
  if (!steps.length) html += alerts;
  var hasIngredients = r.ingredients.some(function (line) { return line.trim(); });
  var notes = listSection("Points de vigilance", r.vigilance) +
    listSection("Observations", r.observations);
  var refs = [];
  if (hasIngredients) {
    var portions = r.servings ? '<p>' + esc(String(r.servings)) +
      (r.servings === 1 ? " personne" : " personnes") + '</p>' : "";
    refs.push(["ingredients", "Ingrédients", portions + ingredientsSection(r.ingredients, false, false, true)]);
  }
  if (r.tiles.length || r.cookingProgram) {
    var settings = '<p class="hint">Ces réglages sont indépendants des consignes de chaque étape.</p>';
    if (r.cookingProgram) settings += '<p>' + esc(PROGRAM_LABELS[r.cookingProgram] || r.cookingProgram) + '</p>';
    r.tiles.forEach(function (t) {
      settings += '<h2>' + esc(t.title) + (t.mode ? " · " + esc(t.mode) : "") +
        (t.temp ? " · " + esc(t.temp) + " °C" : "") + '</h2>';
      (t.lines || []).forEach(function (line) {
        settings += '<p>' + esc(line.label) + ' : <strong>' + esc(line.value) + '</strong></p>';
      });
      if (t.coreTemp) settings += '<p>' + esc(t.coreFood || "À cœur") + ' : <strong>' + esc(t.coreTemp) + ' °C</strong></p>';
    });
    refs.push(["settings", "Réglages", settings]);
  }
  if (notes) refs.push(["notes", "Notes", notes]);
  if (refs.length) {
    html += '<div class="cook-refs"><div class="cook-links">' + refs.map(function (item) {
      return '<button type="button" aria-expanded="false" aria-controls="ref-' +
        item[0] + '">' + item[1] + '</button>';
    }).join("") + '</div>' + refs.map(function (item) {
      return '<div hidden class="cook-panel" id="ref-' + item[0] + '">' + item[2] + '</div>';
    }).join("") + '</div>';
  }
  if (steps.length) {
    var step=steps[index], done=guideDone(session,step);
    var doneControl = '<button class="cooking-done-btn' + (done ? " done" : "") +
      '" id="btn-cooking-done" type="button" aria-pressed="' +
      (done ? "true" : "false") + '">' +
      (done ? "✓ Étape terminée" : illustrated && !index ? "Confirmer toute la marinade" : (index < steps.length - 1 ? "✓ Confirmer et continuer" : "Confirmer la dernière étape")) +
      "</button>";
    var doneHint = (done
        ? '<p class="hint cooking-done-hint">Confirmée par toi. ' +
          "Touche à nouveau pour annuler la confirmation.</p>"
        : "");
    html += '<details><summary>Consigne originale</summary><div class="instructions">'+guidedInstructions(step.text)+'</div></details>';
    html += doneControl + doneHint;
    if (step.phase === "preparation" && steps.some(function (st) { return st.phase === "cuisson"; }))
      html += '<button class="btn cooking-skip-prep" id="btn-cooking-skip-prep" type="button">Préparation déjà réalisée → Cuisson</button>';
    if (index >= steps.length - 1)
      html += '<p class="subtitle cooking-end">Dernière étape. ' +
        "Quand tu as fini, termine la session ci-dessous ou touche " +
        "« Quitter » pour revenir à la fiche sans la terminer.</p>";
    /* T04 : chronologie complète, accès libre à chaque étape,
       sans validation imposée des précédentes. */
    html += '<div class="card cooking-timeline no-print">' +
      '<button class="btn cooking-timeline-toggle" ' +
      'id="btn-cooking-timeline" type="button" aria-expanded="false" ' +
      'aria-controls="cooking-timeline-panel">Toutes les étapes · ' + doneCount + '/' + steps.length + ' confirmées</button>' +
      '<div class="cooking-timeline-panel hidden" ' +
      'id="cooking-timeline-panel">';
    steps.forEach(function (st, i) {
      html += '<button class="cooking-timeline-step' +
        (i === index ? " current" : "") +
        (guideDone(session, st) ? " done" : "") +
        '" type="button" data-cooking-step="' + i + '"' +
        (i === index ? ' aria-current="step"' : "") + '>' +
        '<span class="cooking-timeline-when">' + esc(st.phase === "preparation" ? "Prépa" : (timeLabel(st.time) || "Cuisson")) + "</span>" +
        '<span class="cooking-timeline-title">' +
        esc(st.title || st.text) + "</span>" +
        '<span class="cooking-timeline-state">' +
        (guideDone(session, st) ? "✓" : "") + "</span></button>";
    });
    html += "</div></div>";
  } else {
    html += '<div class="card cooking-empty"><p style="margin:0">' +
      "Aucune consigne renseignée pour cette recette : il n’y a pas d’étape à " +
      "suivre pas à pas. Reviens à la fiche avec « Quitter » pour consulter la recette.</p></div>";
  }
  /* T08 : fin et remise à zéro explicites, confirmées. */
  html += '<div class="card cooking-session-end no-print">' +
    '<button class="btn danger cooking-end-btn" ' +
    'id="btn-cooking-end-session" type="button">' +
    "Terminer la session</button>" +
    '<p class="hint">Remet coches et progression à zéro. ' +
    "Quitter le mode cuisine, naviguer ou fermer l’application " +
    "conserve au contraire la session pour la reprendre.</p></div>";
  html += '<div class="card cooking-wake no-print">' +
    '<button class="btn cooking-wake-btn" id="btn-cooking-wake" type="button" ' +
    'aria-pressed="' + (wakeOn ? "true" : "false") +
    '">' + wakeLabel + "</button>";
  if (session.wakeLockState === "unavailable")
    html += '<p class="hint">Maintien de l’écran indisponible sur cet ' +
      "appareil ou ce navigateur : le mode cuisine reste pleinement " +
      "utilisable, l’écran peut simplement s’éteindre tout seul.</p>";
  else if (session.wakeLockState === "refused")
    html += '<p class="hint">Le maintien de l’écran a été refusé par ' +
      "l’appareil : le mode cuisine reste pleinement utilisable, " +
      "tu peux réessayer le bouton.</p>";
  else
    html += '<p class="hint">Optionnel, uniquement pendant le mode ' +
      "cuisine : l’écran reste allumé jusqu’à la sortie du mode.</p>";
  html += "</div>";
  if(steps.length) html=alerts+guideView(r,steps,index,session.gesture||0)+
    '<dialog id="guide-menu" aria-label="Étapes et options">'+html+'</dialog>';
  app.innerHTML = html;
  var menu=document.getElementById("guide-menu");
  bindGesture(document.getElementById("guide-open"),"click",function(){
    menu.showModal();
    var toggle=document.getElementById("btn-cooking-timeline");
    document.getElementById("cooking-timeline-panel").classList.remove("hidden");
    toggle.setAttribute("aria-expanded","true");
  });
  bindGesture(document.getElementById("guide-close"),"click",function(){menu.close();});
  window.scrollTo(0, 0);
  bindUnsavedBanner();
  var links = document.querySelectorAll(".cook-links button");
  links.forEach(function (button) {
    button.addEventListener("click", function () {
      var opening = button.getAttribute("aria-expanded") !== "true";
      links.forEach(function (other) {
        var visible = opening && other === button;
        other.setAttribute("aria-expanded", String(visible));
        document.getElementById(other.getAttribute("aria-controls")).hidden = !visible;
      });
    });
  });
  bindGesture(document.getElementById("btn-cooking-quit"), "click",
    function () { exitCookingMode(r.id); });
  bindGesture(document.getElementById("btn-cooking-skip-prep"), "click",
    function () {
      if (blockCookingActionIfStale(r.id)) return;
      var firstCooking = steps.findIndex(function (st) { return st.phase === "cuisson"; });
      if (firstCooking < 0) return;
      setGuidedIndex(session, steps, firstCooking);
      renderCookingMode(r.id, persistCookingSession());
    });
  bindCookingSessionAlerts(function () { renderRecipe(r.id); },
    function (verified) { renderCookingMode(r.id, verified); });
  function finishGuide() {
      /* W110-02 : échec d’effacement, rester en mode cuisine avec
         l’erreur affichée et la session toujours active ; annuler
         ne change rien à l’écran. */
      confirmEndCookingSession(function (ended) {
        if (ended) renderRecipe(r.id); else renderCookingMode(r.id);
      });
    }
  bindGesture(document.getElementById("btn-cooking-end-session"), "click",finishGuide);
  bindGesture(document.getElementById("btn-cooking-finish"), "click",finishGuide);
  var doneBtn = document.getElementById("btn-cooking-done");
  if (doneBtn) bindGesture(doneBtn, "click", function () {
    if (blockCookingActionIfStale(r.id)) return;
    /* P16 : confirmer explicitement et avancer d’une seule étape.
       Annuler une confirmation reste sur l’étape ; la dernière
       étape ne termine jamais la session. Une seule écriture vérifiée
       sous le verrou existant, pour la coche et la position ensemble. */
    var checks = guideChecks(session, steps[index]);
    var localIndex = steps[index].localIndex;
    if (checks[localIndex]) {
      delete checks[localIndex];
    } else {
      checks[localIndex] = true;
      if (index < steps.length - 1) setGuidedIndex(session, steps, index + 1);
    }
    renderCookingMode(r.id, persistCookingSession());
  });
  var prevBtn = document.getElementById("btn-cooking-prev");
  if (prevBtn) bindGesture(prevBtn, "click", function () {
    if (blockCookingActionIfStale(r.id)) return;
    if (illustrated && !index && session.gesture) session.gesture--;
    else if (index > 0) {
      setGuidedIndex(session, steps, index - 1);
      if(illustrated && index===1) session.gesture=2;
    }
    renderCookingMode(r.id, persistCookingSession());
  });
  var nextBtn = document.getElementById("btn-cooking-next");
  if (nextBtn) bindGesture(nextBtn, "click", function () {
    if (blockCookingActionIfStale(r.id)) return;
    /* T04 : avancer sans confirmer l’étape courante est libre. */
    if (illustrated && !index && session.gesture < 2) session.gesture++;
    else if (index < steps.length - 1) setGuidedIndex(session, steps, index + 1);
    renderCookingMode(r.id, persistCookingSession());
  });
  var timelineToggle = document.getElementById("btn-cooking-timeline");
  if (timelineToggle) bindGesture(timelineToggle, "click", function () {
    var panel = document.getElementById("cooking-timeline-panel");
    var open = panel.classList.contains("hidden");
    if (open) panel.classList.remove("hidden");
    else panel.classList.add("hidden");
    timelineToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  Array.prototype.forEach.call(
    app.querySelectorAll("[data-cooking-step]"), function (el) {
      bindGesture(el, "click", function () {
        if (blockCookingActionIfStale(r.id)) return;
        setGuidedIndex(session, steps, Number(el.getAttribute("data-cooking-step")));
        renderCookingMode(r.id, persistCookingSession());
      });
    });
  bindGesture(document.getElementById("btn-cooking-wake"), "click",
    function () {
      if (session.wakeLockWanted &&
          (session.wakeLockState === "on" ||
           session.wakeLockState === "pending")) {
        /* W80-02 : désactivation possible même pendant une demande
           en cours ; le verrou éventuel sera libéré à l’octroi. */
        session.wakeLockWanted = false;
        releaseCookingWakeLock();
        renderCookingMode(r.id);
        return;
      }
      session.wakeLockWanted = true;
      var wakeRequest = requestCookingWakeLock();
      renderCookingMode(r.id);
      wakeRequest.then(function () {
        if (cookingSession && cookingSession.inCookingMode &&
            cookingSession.recipeId === r.id) renderCookingMode(r.id);
      });
    });
}

/* ---------- Réglages (W03, W07, W12) ---------- */
/* V1.1.4 C02 : distinguer la sauvegarde de sécurité absente,
   valide (validation complète du carnet, comme une restauration),
   invalide, brute préservée et temporairement inaccessible.
   Une copie invalide ou inaccessible n’est jamais présentée
   comme valide, et une copie inaccessible n’est jamais écrasée :
   restauration et réinitialisation sont interrompues tant que
   son véritable état n’est pas constaté. */
function parseSafetyValue(rawValue) {
  if (rawValue === null || rawValue === undefined)
    return { status: "absent" };
  var parsed;
  try { parsed = JSON.parse(rawValue); }
  catch (e) {
    return { status: "invalid", rawValue: rawValue,
      error: "contenu illisible (JSON invalide)" };
  }
  if (parsed && typeof parsed.raw === "string") {
    try {
      var recovered = JSON.parse(parsed.raw);
      if (validateData(recovered).ok)
        return { status: "valid", savedAt: parsed.savedAt || "",
          count: recovered.recipes.length, data: recovered, rawValue: rawValue };
    } catch (e) {}
    return { status: "raw", savedAt: parsed.savedAt || "",
      count: null, raw: parsed.raw, rawValue: rawValue };
  }
  if (parsed && parsed.data && typeof parsed.data === "object") {
    var check = validateData(parsed.data);
    if (check.ok)
      return { status: "valid", savedAt: parsed.savedAt || "",
        count: parsed.data.recipes.length, data: parsed.data,
        rawValue: rawValue };
    return { status: "invalid", savedAt: parsed.savedAt || "",
      count: Array.isArray(parsed.data.recipes)
        ? parsed.data.recipes.length : null,
      rawValue: rawValue, error: check.error };
  }
  return { status: "invalid", rawValue: rawValue,
    error: "contenu de sauvegarde inconnu" };
}
/* État des copies issues de la même valeur atomique. */
function safetyBackupState(bundle) {
  bundle = bundle || readNotebookBundle();
  if (!bundle.ok) return { status: "unreadable", error: bundle.error };
  var primary = parseSafetyValue(bundle.value.backups[0]);
  if (bundle.value.backups[1]) primary.previous = parseSafetyValue(bundle.value.backups[1]);
  return primary;
}
function safetyBackupInfo() {
  var state = safetyBackupState();
  return state.status === "valid" ? state : null;
}
function safetyReplacementWarning(state, replacement) {
  return " Jusqu’à deux versions précédentes distinctes sont conservées dans le même enregistrement. " +
    "La copie du carnet remplacé est prioritaire, puis une copie directement restaurable si elle existe. " +
    "Une autre copie peut sortir de cet historique après réussite. Exporte les copies à conserver avant de continuer.";
}
function rawSafetyHtml(bundle) {
  bundle = bundle || readNotebookBundle();
  if (!bundle.ok || !bundle.value.raw.length) return "";
  return '<p class="hint">Données brutes ou anciennes copies invalides conservées séparément des sauvegardes valides.</p>' +
    bundle.value.raw.map(function (raw, i) {
      return '<div class="toolbar"><button class="btn" type="button" data-raw-safety="' + i +
        '">Exporter les données brutes (' + (i + 1) + ')</button></div>';
    }).join("");
}
/* Le fichier récupéré doit être celui que l’utilisateur a choisi à l’écran.
   Comparer les copies seules : une modification du carnet sans changement
   de sauvegarde ne doit pas rendre ce choix caduc. */
function checkedDisplayedSafety(snapshot, rerender) {
  var live = readNotebookBundle();
  if (snapshot.ok && live.ok &&
      JSON.stringify([snapshot.value.backups, snapshot.value.raw]) ===
        JSON.stringify([live.value.backups, live.value.raw])) return live;
  notice = { type: "err", text: "Les sauvegardes affichées ont changé ou ne peuvent plus être relues. Aucun fichier exporté ni restauration lancée. Vérifie les informations actualisées puis refais ton choix." };
  rerender();
  return null;
}
function bindRawSafetyExport(snapshot, rerender) {
  Array.prototype.forEach.call(app.querySelectorAll("[data-raw-safety]"), function (btn) {
    bindGesture(btn, "click", function () {
      var bundle = checkedDisplayedSafety(snapshot, rerender);
      var raw = bundle && bundle.value.raw[Number(btn.getAttribute("data-raw-safety"))];
      if (!raw) return;
      var parsed = parseSafetyValue(raw);
      downloadText(parsed.status === "raw" ? parsed.raw : raw,
        "mes-recettes-air-fryer-donnees-brutes-preservees.json");
    });
  });
}

function safetyPreviousHtml(safety, idPrefix) {
  var previous = safety && safety.previous;
  if (!previous || previous.status === "absent") return "";
  if (previous.status === "valid") {
    var previousError = safetyCookingError(previous);
    return '<div class="kv"><span>Copie de sécurité précédente</span>' +
      '<span class="v">' + previous.count + " recette(s)" +
      (typeof previous.savedAt === "string" && previous.savedAt
        ? ", " + esc(previous.savedAt.slice(0, 10)) : "") +
      "</span></div>" +
      '<p class="hint">' + (previousError
        ? "Copie exportable, non restaurable telle quelle : " + esc(previousError) +
          " Corrige une copie du fichier JSON avant de la restaurer."
        : "Copie directement restaurable.") + "</p>" +
      '<div class="toolbar">' +
      (previousError ? "" : '<button class="btn" id="' + idPrefix + 'safety-prev-restore">' +
      "Récupérer la copie précédente</button>") +
      '<button class="btn" id="' + idPrefix + 'safety-prev-export">' +
      "Exporter la copie précédente</button></div>";
  }
  if (previous.status === "raw")
    return '<div class="kv"><span>Copie de sécurité précédente</span>' +
      '<span class="v">données brutes préservées</span></div>' +
      '<div class="toolbar">' +
      '<button class="btn" id="' + idPrefix + 'safety-prev-export">' +
      "Exporter les données brutes précédentes</button></div>";
  return '<div class="kv"><span>Copie de sécurité précédente</span>' +
    '<span class="v">copie invalide</span></div>' +
    '<div class="toolbar">' +
    '<button class="btn" id="' + idPrefix + 'safety-prev-export">' +
    "Exporter la copie précédente invalide (données brutes)" +
    "</button></div>";
}
function bindSafetyPrevious(idPrefix, rerender, snapshot) {
  var exportBtn =
    document.getElementById(idPrefix + "safety-prev-export");
  if (exportBtn) bindGesture(exportBtn, "click", function () {
    var live = checkedDisplayedSafety(snapshot, rerender);
    if (!live) return;
    var previous = safetyBackupState(live).previous;
    if (previous) exportSafetyState(previous);
  });
  var restoreBtn =
    document.getElementById(idPrefix + "safety-prev-restore");
  if (restoreBtn) bindGesture(restoreBtn, "click", function () {
    var live = checkedDisplayedSafety(snapshot, rerender);
    if (!live) return;
    var previous = safetyBackupState(live).previous;
    if (previous && previous.status === "valid" && !safetyCookingError(previous))
      restoreData(previous.data, "la copie de sécurité précédente");
    else {
      notice = { type: "err", text: "Cette copie précédente n’est " +
        "pas une sauvegarde valide : elle ne peut pas être " +
        "récupérée. Exporte son contenu brut si tu veux tenter " +
        "une récupération." };
      rerender();
    }
  });
}
function exportSafetyState(state) {
  if (state.status === "valid")
    return exportJson(state.data,
      "mes-recettes-air-fryer-sauvegarde-securite");
  if (state.status === "raw") {
    downloadText(state.raw,
      "mes-recettes-air-fryer-donnees-brutes-preservees.json");
    return true;
  }
  if (state.status === "invalid") {
    downloadText(state.rawValue,
      "mes-recettes-air-fryer-copie-securite-invalide.json");
    return true;
  }
  return false;
}
function storageInfoText() {
  if (notebookWriteUncertain || notebookFreshness() !== "ok") return "à relire — état non vérifié";
  var got = storageGet(STORAGE_KEY);
  if (!got.ok) return "inaccessible";
  if (got.value === null) return "aucune donnée";
  var kb = Math.max(1, Math.round(got.value.length / 1024));
  return data.recipes.length + " recette(s), environ " + kb + " Ko sur cet appareil";
}
function renderSettings() {
  if (blockWhileImportUncertain()) return;
  leaveCookingView();
  endShoppingSession();
  collectCurrentSection = null;
  currentTab = "reglages";
  renderNav();
  var safetySnapshot = readNotebookBundle();
  var safety = safetyBackupState(safetySnapshot);
  var html = '<button class="back" id="settings-back">‹ Recettes</button><div class="eyebrow">Air Fryer</div><h1>Réglages</h1>' + noticeHtml() +
    '<h2>Mon carnet</h2><p class="hint">'+esc(storageInfoText())+'</p><div class="card preferences">' +
    '<div class="toolbar">' +
    '<button class="btn" id="btn-export">'+symbol("up")+'Exporter la sauvegarde JSON</button>' +
    '<button class="btn" id="btn-import">'+symbol("down")+'Restaurer une sauvegarde</button>' +
    '<input type="file" id="file-import" accept=".json,application/json" class="hidden">' +
    "</div>" +
    '</div><p class="hint">Une restauration remplace les recettes actuelles. Pense à les exporter.</p><h2>Copie de sécurité</h2><div class="card preferences">';
  if (safety.status === "valid") {
    var safetyError = safetyCookingError(safety);
    html += '<div class="kv"><span>Sauvegarde de sécurité</span><span class="v">' +
      safety.count + " recette(s)" +
      (typeof safety.savedAt === "string" && safety.savedAt ? ", " + esc(safety.savedAt.slice(0, 10)) : "") + "</span></div>" +
      '<p class="hint">' + (safetyError
        ? "Copie exportable, non restaurable telle quelle : " + esc(safetyError) +
          " Corrige une copie du fichier JSON avant de la restaurer."
        : "Copie directement restaurable, créée avant le remplacement du carnet.") + "</p>" +
      '<div class="toolbar">' +
      (safetyError ? "" : '<button class="btn" id="btn-safety-restore">'+symbol("down")+'Récupérer cette copie</button>') +
      '<button class="btn" id="btn-safety-export">'+symbol("up")+'Exporter cette copie</button>' +
      "</div>";
  } else if (safety.status === "raw") {
    html += '<div class="kv"><span>Sauvegarde de sécurité</span><span class="v">données brutes préservées</span></div>' +
      '<p class="hint">Ces données brutes ne sont pas un carnet valide : exporte-les pour tenter une récupération, elles ne peuvent pas être restaurées telles quelles.</p>' +
      '<div class="toolbar">' +
      '<button class="btn" id="btn-safety-export">Exporter les données brutes préservées</button>' +
      "</div>";
  } else if (safety.status === "invalid") {
    html += '<div class="kv"><span>Sauvegarde de sécurité</span><span class="v">copie invalide</span></div>' +
      '<p class="hint">La copie présente dans l’emplacement de sécurité est invalide (' +
      esc(safety.error) + ") : ce n’est pas une sauvegarde de sécurité valide, elle ne peut pas être récupérée. Son contenu brut reste exportable.</p>" +
      '<div class="toolbar">' +
      '<button class="btn" id="btn-safety-export">Exporter la copie invalide (données brutes)</button>' +
      "</div>";
  } else if (safety.status === "unreadable") {
    html += '<div class="kv"><span>Sauvegarde de sécurité</span><span class="v">temporairement inaccessible</span></div>' +
      '<p class="hint">Son véritable état n’est pas constaté : restauration et réinitialisation sont interrompues tant qu’elle ne peut pas être relue, pour ne pas écraser une éventuelle copie valide. Réessaie quand le stockage redevient accessible.</p>';
  } else {
    html += '<div class="kv"><span>Sauvegarde de sécurité</span><span class="v">aucune pour le moment</span></div>';
  }
  html += safetyPreviousHtml(safety, "btn-");
  html += rawSafetyHtml(safetySnapshot);
  html += "</div>" +
    '<h2>Organisation</h2><div class="card org"><details><summary>'+symbol("tag")+'Catégories <span>'+data.categories.length+'</span></summary>' +
    '<div class="card">' +
    data.categories.map(function (c) {
      var count = data.recipes.filter(function (r) { return (r.categoryIds || []).indexOf(c.id) >= 0; }).length;
      return '<div class="category-row"><span class="category-main">' +
        '<span class="category-name">' + esc(c.name) + "</span>" +
        '<span class="category-count">' + count + (count === 1 ? " recette" : " recettes") + "</span></span>" +
        '<span class="category-actions">' +
        '<button class="icon-btn" type="button" data-cat-rename="' + esc(c.id) +
        '" aria-label="Renommer la catégorie ' + esc(c.name) + '" title="Renommer">✎</button>' +
        '<button class="icon-btn danger" type="button" data-cat-remove="' + esc(c.id) +
        '" aria-label="Retirer la catégorie ' + esc(c.name) + '" title="Retirer">🗑</button>' +
        "</span></div>";
    }).join("") +
    '<div class="line-row"><span class="grow"><input type="text" id="new-category" placeholder="Nouvelle catégorie"></span>' +
    '<button class="small-btn" id="btn-cat-add">Créer</button></div>' +
    '<p class="hint">Retirer une catégorie ne supprime aucune recette ni ses autres catégories.</p>' +
    "</div>" +
    '</details><details><summary>'+symbol("bin")+'Corbeille <span>'+data.trash.length+'</span></summary>' +
    '<div class="card">' +
    (data.trash.length
      ? data.trash.map(function (e) {
          return '<div class="kv"><span>' + esc(e.recipe.title) +
            '<br><span class="hint">Supprimée le ' + esc(e.deletedAt.slice(0, 10)) + "</span></span>" +
            '<span><button class="small-btn" data-trash-restore="' + esc(e.recipe.id) + '">Restaurer</button> ' +
            '<button class="small-btn danger" data-trash-delete="' + esc(e.recipe.id) + '">Supprimer définitivement</button></span></div>';
        }).join("") +
        '<div class="toolbar"><button class="btn danger" id="btn-trash-empty">Vider la corbeille</button></div>'
      : '<p style="margin:0">La corbeille est vide.</p>') +
    "</div>" +
    '</details></div><h2>Application</h2>' +
    '<div class="card">' +
    '<div class="kv"><span>Version</span><span class="v">MES RECETTES AIR FRYER — ' + APP_VERSION + "</span></div>" +
    '<div class="kv"><span>Hors connexion</span><span class="v" id="offline-status" role="status">Vérification en cours…</span></div>' +
    '<div class="kv"><span>Stockage</span><span class="v">local, sur cet appareil</span></div>' +
    "</div>" +
    "<footer>MES RECETTES AIR FRYER</footer>";
  app.innerHTML = html;
  window.scrollTo(0, 0);
  bindUnsavedBanner();
  bindGesture(document.getElementById("settings-back"),"click",function(){
    currentTab = "recettes";
    if(draft) renderEditHub(draft.id); else renderHome();
    window.scrollTo(0,0);
  });
  bindGesture(document.getElementById("btn-export"), "click", function () {
    /* Résiduel W90-01 : jamais de sauvegarde provisoire ou incomplète
       présentée comme fiable ; relecture et adoption du véritable
       carnet d’abord, export non rejoué automatiquement. */
    if (blockUntilOriginalNotebookReread()) return;
    if (!exportJson(data, "mes-recettes-air-fryer-sauvegarde")) return;
    notice = { type: "ok", text: "Sauvegarde JSON exportée (" + data.recipes.length + " recette(s))." };
    renderSettings();
  });
  var fileInput = document.getElementById("file-import");
  bindGesture(document.getElementById("btn-import"), "click", function () { fileInput.click(); });
  bindGesture(fileInput, "change", function () {
    if (fileInput.files && fileInput.files[0]) importJson(fileInput.files[0]);
    fileInput.value = "";
  });
  function categoryNameTaken(name, exceptId) {
    return data.categories.some(function (c) {
      return c.id !== exceptId && c.name.trim().toLowerCase() === name.trim().toLowerCase();
    });
  }
  bindGesture(document.getElementById("btn-cat-add"), "click", function () {
    if (blockUntilOriginalNotebookReread()) return;
    if (blockIfNotebookStale()) return;
    var name = document.getElementById("new-category").value.trim();
    if (!name) { writeRefused("Le nom de la catégorie ne peut pas être vide."); return; }
    if (categoryNameTaken(name, null)) { writeRefused("Cette catégorie existe déjà."); return; }
    var added = addCategory(name);
    if (!added.ok) writeRefused("Catégorie non enregistrée. Réessaie après relecture du carnet.");
    renderSettings();
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-cat-rename]"), function (btn) {
    bindGesture(btn, "click", function () {
      if (blockUntilOriginalNotebookReread()) return;
      if (blockIfNotebookStale()) return;
      var cat = data.categories.filter(function (c) { return c.id === btn.getAttribute("data-cat-rename"); })[0];
      var name = window.prompt("Nouveau nom de la catégorie", cat.name);
      if (name === null) return;
      name = name.trim();
      if (!name) { writeRefused("Le nom de la catégorie ne peut pas être vide."); return; }
      if (categoryNameTaken(name, cat.id)) { writeRefused("Cette catégorie existe déjà."); return; }
      return withWriteLock(function () {
        if (blockIfNotebookStale()) return;
        renameCategory(cat.id, name);
        renderSettings();
      });
    });
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-cat-remove]"), function (btn) {
    bindGesture(btn, "click", function () {
      if (blockUntilOriginalNotebookReread()) return;
      if (blockIfNotebookStale()) return;
      var id = btn.getAttribute("data-cat-remove");
      var cat = data.categories.filter(function (c) { return c.id === id; })[0];
      if (!window.confirm("Retirer la catégorie « " + cat.name + " » ? Elle sera retirée des recettes associées, sans supprimer aucune recette ni leurs autres catégories."))
        return;
      return withWriteLock(function () {
        if (blockIfNotebookStale()) return;
        removeCategory(id);
        renderSettings();
      });
    });
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-trash-restore]"), function (btn) {
    bindGesture(btn, "click", function () {
      if (blockUntilOriginalNotebookReread()) return;
      if (blockIfNotebookStale()) return;
      var id = btn.getAttribute("data-trash-restore");
      var entry = data.trash.filter(function (e) { return e.recipe.id === id; })[0];
      if (data.recipes.some(function (r) { return r.id === id; })) {
        writeRefused("Une recette active porte déjà cet identifiant : restauration impossible sans collision.");
        return;
      }
      restoreFromTrash(id);
      renderSettings();
    });
  });
  Array.prototype.forEach.call(app.querySelectorAll("[data-trash-delete]"), function (btn) {
    bindGesture(btn, "click", function () {
      if (blockUntilOriginalNotebookReread()) return;
      if (blockIfNotebookStale()) return;
      var id = btn.getAttribute("data-trash-delete");
      var entry = data.trash.filter(function (e) { return e.recipe.id === id; })[0];
      if (!window.confirm("Supprimer définitivement « " + entry.recipe.title + " » ? Cette action est irréversible."))
        return;
      return withWriteLock(function () {
        if (blockIfNotebookStale()) return;
        deleteFromTrash(id);
        renderSettings();
      });
    });
  });
  var emptyBtn = document.getElementById("btn-trash-empty");
  if (emptyBtn) bindGesture(emptyBtn, "click", function () {
    if (blockUntilOriginalNotebookReread()) return;
    if (blockIfNotebookStale()) return;
    if (!window.confirm("Vider la corbeille ? Toutes les recettes qu’elle contient seront supprimées définitivement."))
      return;
    return withWriteLock(function () {
      if (blockIfNotebookStale()) return;
      var candidate = clone(data);
      candidate.trash = [];
      persistOrWarn("Corbeille vidée.", candidate);
      renderSettings();
    });
  });
  var safetyExportBtn = document.getElementById("btn-safety-export");
  if (safetyExportBtn)
    bindGesture(safetyExportBtn, "click", function () {
      /* État relu au moment du geste, jamais périmé. */
      var live = checkedDisplayedSafety(safetySnapshot, renderSettings);
      if (live) exportSafetyState(safetyBackupState(live));
    });
  var safetyRestoreBtn = document.getElementById("btn-safety-restore");
  if (safetyRestoreBtn)
    bindGesture(safetyRestoreBtn, "click", function () {
      var live = checkedDisplayedSafety(safetySnapshot, renderSettings);
      if (!live) return;
      var current = safetyBackupState(live);
      if (current.status === "valid" && !safetyCookingError(current))
        restoreData(current.data, "la sauvegarde de sécurité");
      else {
        notice = { type: "err", text: current.status === "unreadable"
          ? "Récupération interrompue : la sauvegarde de sécurité " +
            "est temporairement inaccessible, son véritable état " +
            "n’est pas constaté. Rien n’a été modifié ; réessaie " +
            "quand le stockage redevient accessible."
          : "Cette copie n’est pas une sauvegarde de sécurité " +
            "valide : elle ne peut pas être récupérée. Exporte son " +
            "contenu brut si tu veux tenter une récupération." };
        renderSettings();
      }
    });
  bindSafetyPrevious("btn-", renderSettings, safetySnapshot);
  bindRawSafetyExport(safetySnapshot, renderSettings);
  // M3 : contrôle frais à chaque affichage des Réglages, sans toucher à la saisie.
  refreshSwStatus();
}

/* ---------- Export / restauration JSON (W03, W04) ---------- */
function downloadText(text, filename, type) {
  var blob = new Blob([text], { type: type || "application/json" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
}
function exportJson(source, baseName) {
  /* Résiduel W90-01, filet central : l’export du carnet COURANT
     (source === data) exige la relecture et l’adoption du véritable
     carnet. L’export d’une véritable sauvegarde de sécurité passe
     une autre source, déjà préservée telle quelle : il reste
     disponible et inchangé, y compris depuis l’état provisoire. */
  /* V1.1.4 M04 : pendant l’incertitude d’un import, l’export du
     carnet courant omettrait la recette peut-être déjà écrite :
     bloqué, prévisualisation conservée, aucun fichier produit.
     L’export d’une véritable sauvegarde de sécurité (autre
     source) reste disponible. */
  if (source === data && importWriteUncertain()) {
    blockWhileImportUncertain();
    return false;
  }
  if (source === data && blockUntilOriginalNotebookReread())
    return false;
  /* V1.1.3 C01/M04 : jamais d’export du carnet courant périmé ou
     incertain présenté comme fiable ; relecture et adoption
     d’abord, export non rejoué. La véritable sauvegarde de
     sécurité (autre source) reste exportable telle quelle. */
  if (source === data && blockIfNotebookStale())
    return false;
  if (source === data && lastKnownNotebookRaw === null)
    return writeRefused("Aucun carnet enregistré à exporter pour le moment.");
  var migrated = migrateData(clone(source));
  var payload = JSON.stringify(
    { format: FORMAT, version: FORMAT_VERSION, exportedAt: new Date().toISOString(),
      categories: migrated.categories, trash: migrated.trash, recipes: migrated.recipes },
    null, 2
  );
  downloadText(payload, baseName + "-" + new Date().toISOString().slice(0, 10) + ".json");
  return true;
}

/* ---------- F04 : export individuel JSON (V0.7.0) ----------
   Même enveloppe et mêmes champs que le modèle officiel, donc
   réimportable tel quel par l’import individuel existant.
   Catégories par intitulé uniquement, jamais d’identifiants (W60-01) ;
   aucun identifiant de recette ni de tuile dans le fichier : la
   réimportation attribue un nouvel identifiant et force le statut
   « À tester », comme pour tout import. L’export ne modifie jamais le
   carnet : aucune écriture, aucun statut ni date touchés. */
function recipeExportPayload(r) {
  return {
    format: RECIPE_FORMAT,
    version: RECIPE_FORMAT_VERSION,
    recipe: {
      title: r.title,
      subtitle: r.subtitle || "",
      estimatedTotalMinutes: r.estimatedTotalMinutes == null ? undefined : r.estimatedTotalMinutes,
      categories: recipeCategoryNames(r),
      cookingProgram: r.cookingProgram || null,
      favorite: r.favorite === true,
      rating: (r.rating === undefined ? null : r.rating),
      ingredients: (r.ingredients || []).slice(),
      preparation: (r.preparation || []).slice(),
      tiles: (r.tiles || []).map(function (t) {
        return {
          kind: t.kind,
          title: t.title,
          mode: t.mode || "",
          temp: t.temp || "",
          coreFood: t.coreFood || "",
          coreTemp: t.coreTemp || "",
          lines: (t.lines || []).map(function (l) {
            return { label: l.label || "", value: l.value || "" };
          })
        };
      }),
      timeline: (r.timeline || []).map(function (step) {
        return { time: step.time || "", title: step.title || "", text: step.text || "" };
      }),
      vigilance: (r.vigilance || []).slice(),
      observations: (r.observations || []).slice(),
      servings: r.servings === undefined ? null : r.servings,
      status: r.status || null,
      lastTried: r.lastTried || null,
      nextAdjustments: r.nextAdjustments || "",
      totalCost: r.totalCost === undefined ? null : r.totalCost
    }
  };
}
function recipeExportFilename(r) {
  var slug = normalizeText(r.title || "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60)
    .replace(/-+$/g, "");
  return (slug || "recette") + ".json";
}
function exportRecipeJson(id) {
  if (blockWhileImportUncertain()) return false;
  /* Résiduel W90-01 : jamais d’export d’une recette provisoire ;
     relecture et adoption du vrai carnet d’abord, sans rejeu. */
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  if (lastKnownNotebookRaw === null && !unsavedChanges)
    return writeRefused("Aucun carnet enregistré à exporter pour le moment.");
  var r = findRecipe(id);
  if (!r) return false;
  var text = JSON.stringify(recipeExportPayload(r), null, 2) + "\n";
  var filename = recipeExportFilename(r);
  /* iPhone : le partage natif propose « Enregistrer dans Fichiers »
     (iCloud compris). À défaut, téléchargement classique du fichier. */
  try {
    if (typeof navigator !== "undefined" && navigator.share &&
        typeof File !== "undefined") {
      var file = new File([text], filename, { type: "application/json" });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        var shared = navigator.share({ files: [file], title: r.title });
        if (shared && shared.catch)
          shared.catch(function (e) {
            if (!e || e.name !== "AbortError") downloadText(text, filename);
          });
        return true;
      }
    }
  } catch (e) { /* partage indisponible : repli sur le téléchargement */ }
  downloadText(text, filename);
  return true;
}
/* ---------- F02 / W70-01 : impression et PDF (V0.7.1) ----------
   Dans Safari et sur ordinateur, window.print() ouvre l’aperçu natif
   (impression et enregistrement PDF), avec la feuille de style
   d’impression de index.html. Dans la PWA installée sur l’écran
   d’accueil iPhone (mode standalone), window.print() peut rester sans
   aucun effet ni erreur selon la version d’iOS (régression WebKit
   documentée) : le bouton semblait mort. Dans ce mode, on partage donc
   une fiche imprimable autonome (document HTML, présentation validée,
   sans boutons ni navigation) via le partage natif : « Imprimer » ou
   « Enregistrer dans Fichiers » depuis la feuille de partage, puis
   impression/PDF depuis Fichiers. Le contenu voyage dans le fichier,
   donc aucune dépendance au stockage séparé de Safari. Le carnet
   n’est jamais modifié. */
var PRINTABLE_CSS =
  ":root{--bg:#fdf9f3;--card:#fff;--ink:#2f2a26;--muted:#8a7f74;" +
  "--beige:#f6e7d3;--beige-ink:#7a5a33;--bleu:#ddeaf6;--bleu-ink:#33597a;" +
  "--vert:#dff0e2;--vert-ink:#33684a;--rose:#fbe3e0;--rose-ink:#8a4438;" +
  "--accent:#007aff;--radius:24px}" +
  "*{box-sizing:border-box}html,body{margin:0;padding:0}" +
  "body{font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Roboto,Helvetica,Arial,sans-serif;" +
  "background:var(--bg);color:var(--ink);line-height:1.5}" +
  "main{max-width:640px;margin:0 auto;padding:20px 18px 40px}" +
  "h1{font-size:30px;line-height:1.15;margin:10px 0 4px;letter-spacing:-.02em}" +
  "h2{font-size:21px;margin:34px 0 14px;letter-spacing:-.01em}" +
  ".subtitle{color:var(--muted);font-size:16px;margin:0 0 8px}" +
  ".card{background:var(--card);border-radius:var(--radius);padding:20px;margin:14px 0}" +
  ".chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}" +
  ".chip{border-radius:999px;padding:5px 12px;font-size:14px;font-weight:600}" +
  ".chip.beige{background:var(--beige);color:var(--beige-ink)}" +
  ".chip.bleu{background:var(--bleu);color:var(--bleu-ink)}" +
  ".chip.vert{background:var(--vert);color:var(--vert-ink)}" +
  ".chip.rose{background:var(--rose);color:var(--rose-ink)}" +
  ".tile{border-radius:28px;padding:22px;margin:16px 0}" +
  ".tile.beige{background:var(--beige)}.tile.bleu{background:var(--bleu)}" +
  ".tile.vert{background:var(--vert)}.tile.rose{background:var(--rose)}" +
  ".tile .tile-title{font-size:15px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;opacity:.75}" +
  ".tile .mode{font-size:17px;font-weight:600;margin-top:2px}" +
  ".tile .temp{font-size:64px;font-weight:800;line-height:1.05;letter-spacing:-.03em;margin:8px 0 4px}" +
  ".tile .temp small{font-size:30px;font-weight:700}" +
  ".tile .core-temp{display:inline-block;margin-top:6px;padding:6px 14px;border-radius:999px;" +
  "background:rgba(255,255,255,.65);font-size:17px;font-weight:700}" +
  ".tile ul{list-style:none;margin:12px 0 0;padding:0}" +
  ".tile li{display:flex;justify-content:space-between;gap:14px;padding:9px 0;" +
  "border-top:1px solid rgba(0,0,0,.07);font-size:17px}" +
  ".tile li .dur{font-weight:800;white-space:nowrap}" +
  ".step-card{background:var(--card);border-radius:28px;padding:26px 24px;margin:18px 0}" +
  ".step-card .when{font-size:44px;font-weight:800;letter-spacing:-.02em;line-height:1.1;color:var(--accent)}" +
  ".step-card .step-title{font-size:21px;font-weight:700;margin-top:8px}" +
  ".step-card .instructions{font-size:18px;margin-top:12px}" +
  ".step-card .instructions p{margin:10px 0}" +
  "ul.plain{margin:0;padding-left:22px}ul.plain li{margin:8px 0;font-size:17px}" +
  ".ingredient-group{font-size:17px;margin:18px 0 6px;color:var(--beige-ink)}" +
  ".ingredient-group:first-child{margin-top:0}" +
  ".kv{display:flex;justify-content:space-between;gap:16px;padding:10px 0;" +
  "border-top:1px solid #f0e7d8;font-size:16px}.kv:first-child{border-top:0}" +
  ".kv .v{font-weight:700;text-align:right}" +
  ".price-people{font-size:18px;font-weight:700;margin-top:6px}" +
  ".price-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:16px}" +
  ".price-cell{min-width:0;background:rgba(255,255,255,.55);border-radius:18px;padding:14px}" +
  ".price-label{font-size:14px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;opacity:.75}" +
  ".price-amount{font-size:34px;font-weight:800;line-height:1.15;letter-spacing:-.02em;margin-top:4px;white-space:nowrap}" +
  ".price-note{font-size:14px;font-weight:600;margin-top:12px;opacity:.8}" +
  "footer{color:var(--muted);font-size:14px;text-align:center;margin-top:40px}" +
  "@page{margin:14mm}" +
  "@media print{html,body{background:#fff}main{max-width:none;margin:0;padding:0}" +
  "h1{font-size:26px;margin-top:0}" +
  "h2{font-size:19px;margin:24px 0 10px;break-after:avoid;page-break-after:avoid}" +
  "h3{break-after:avoid;page-break-after:avoid}" +
  ".card,.step-card{border:1px solid #eadfcf}" +
  ".tile,.step-card,.price-tile{break-inside:avoid;page-break-inside:avoid}" +
  ".tile,.chip,.core-temp,.price-cell,.step-card .when" +
  "{-webkit-print-color-adjust:exact;print-color-adjust:exact}" +
  ".tile .temp{font-size:48px}.tile .temp small{font-size:24px}" +
  ".step-card{padding:18px 20px;margin:14px 0}.step-card .when{font-size:32px}" +
  ".step-card .instructions{font-size:16px}.price-amount{font-size:28px}" +
  "ul.plain li{font-size:15px}.subtitle{font-size:15px}footer{display:none}}";
function printableRecipeHtml(r) {
  return "<!DOCTYPE html>\n<html lang=\"fr\">\n<head>\n<meta charset=\"utf-8\">\n" +
    "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
    "<title>" + esc(r.title) + "</title>\n<style>" + PRINTABLE_CSS + "</style>\n" +
    "</head>\n<body>\n<main>\n" + recipeContentHtml(r) +
    "\n<footer>MES RECETTES AIR FRYER</footer>\n" +
    "</main>\n</body>\n</html>\n";
}
function recipePrintFilename(r) {
  return recipeExportFilename(r).replace(/\.json$/, "") + "-fiche.html";
}
function isStandaloneApp() {
  try {
    if (typeof navigator !== "undefined" && navigator.standalone) return true;
    return !!(window.matchMedia &&
      window.matchMedia("(display-mode: standalone)").matches);
  } catch (e) { return false; }
}
function sharePrintableRecipe(r) {
  var text = printableRecipeHtml(r);
  var filename = recipePrintFilename(r);
  try {
    if (typeof navigator !== "undefined" && navigator.share &&
        typeof File !== "undefined") {
      var file = new File([text], filename, { type: "text/html" });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        var shared = navigator.share({ files: [file], title: r.title });
        if (shared && shared.catch)
          shared.catch(function (e) {
            if (!e || e.name !== "AbortError")
              downloadText(text, filename, "text/html");
          });
        return true;
      }
    }
  } catch (e) { /* partage indisponible : repli sur le téléchargement */ }
  downloadText(text, filename, "text/html");
  notice = { type: "ok", text: "Fiche imprimable préparée (" + filename + "). " +
    "Ouvre-la depuis Fichiers, puis Partager → Imprimer pour imprimer " +
    "ou enregistrer en PDF." };
  renderRecipe(r.id);
  return true;
}
function printRecipe(id) {
  if (blockWhileImportUncertain()) return false;
  /* Résiduel W90-01 : la fiche imprimable partagée (et l’aperçu
     d’impression) partent d’une recette du carnet courant ; même
     exigence de relecture et d’adoption, sans rejeu automatique.
     L’impression elle-même n’est pas rouverte au-delà de ce point. */
  if (blockUntilOriginalNotebookReread()) return false;
  if (blockIfNotebookStale()) return false;
  var r = findRecipe(id);
  if (!r) return false;
  if (isStandaloneApp()) return sharePrintableRecipe(r);
  try {
    window.print();
    return true;
  } catch (e) {
    return sharePrintableRecipe(r);
  }
}

/* Restauration : validation complète, confirmation explicite avec les nombres,
   sauvegarde de sécurité du carnet actuel, abandon si elle échoue (W03). */
function restoreData(incomingRaw, sourceLabel) {
  if (blockWhileImportUncertain()) return false;
  /* W90-01 : jamais de restauration (ni d’écriture de la sauvegarde
     de sécurité) depuis les données provisoires. Un carnet corrompu
     relu garde son parcours de récupération explicite. */
  if (blockUntilOriginalNotebookReread()) return false;
  /* V1.1.3 C01/M04 : jamais de restauration depuis une vue
     périmée ou un état incertain ; relecture et adoption d’abord. */
  if (blockIfNotebookStale()) return false;
  /* W90-01 : migration non sécurisée, la restauration écraserait la
     sauvegarde de sécurité avant que saveData ne bloque ; exiger
     d’abord la migration sécurisée. */
  if (migrationBlocked) {
    notice = { type: "err", text: "Restauration bloquée : la migration " +
      "sécurisée de ton carnet original n’est pas terminée. Relance-la " +
      "d’abord ; rien n’a été modifié, sauvegarde de sécurité comprise." };
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
    return false;
  }
  if (incomingRaw && typeof incomingRaw === "object" && !Array.isArray(incomingRaw) &&
      (incomingRaw.format === RECIPE_FORMAT ||
       (incomingRaw.format === undefined && typeof incomingRaw.title === "string" &&
        incomingRaw.recipes === undefined))) {
    notice = { type: "err", text: "Restauration refusée : ce fichier contient une seule recette, " +
      "pas une sauvegarde complète du carnet. Utilise le bouton « Importer une recette » sur l’écran Recettes. " +
      "Ton carnet actuel est inchangé." };
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
    return false;
  }
  /* V1.1.5 C02 : l’ancien fichier temporaire de la copie de
     sécurité, enveloppe {savedAt, data} ou {savedAt, raw}, est
     directement restaurable tel quel quand le carnet qu’il
     contient est valide ; sinon refus strict inchangé. */
  if (incomingRaw && typeof incomingRaw === "object" &&
      !Array.isArray(incomingRaw) && incomingRaw.format === undefined) {
    if (incomingRaw.data && typeof incomingRaw.data === "object" &&
        validateData(incomingRaw.data).ok)
      incomingRaw = incomingRaw.data;
    else if (typeof incomingRaw.raw === "string") {
      try {
        var unwrappedRaw = JSON.parse(incomingRaw.raw);
        if (validateData(unwrappedRaw).ok)
          incomingRaw = unwrappedRaw;
      } catch (e) { /* refus strict ci-dessous, inchangé */ }
    }
  }
  var check = validateData(incomingRaw);
  if (!check.ok) {
    notice = { type: "err", text: "Restauration refusée : " + check.error + " Ton carnet actuel est inchangé." };
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
    return false;
  }
  var incoming = migrateData(clone(incomingRaw));
  // Même contrôle que dans l'éditeur et l'import individuel, sans modifier les données.
  var incomingError = notebookCookingError(incoming);
  if (incomingError) {
    notice = { type: "err", text: "Restauration refusée : " + incomingError +
      " Ton carnet actuel et ses sauvegardes sont inchangés." };
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
    return false;
  }
  var currentCount = state.status === "corrupt" ? null : data.recipes.length;
  var message = "Restaurer " + sourceLabel + " (" + incoming.recipes.length + " recette(s)) ?" +
    (currentCount === null
      ? " Elle remplacera les données illisibles actuelles."
      : " Elle remplacera ton carnet actuel (" + currentCount + " recette(s)). " +
        (notebookCookingError(data)
          ? "Le carnet actuel contient des réglages de cuisson incompatibles : sa copie sera exportable mais non restaurable telle quelle. Exporte ton carnet avant de continuer si tu veux en garder un exemplaire indépendant."
          : "Une sauvegarde de sécurité du carnet actuel sera conservée et directement restaurable dans les Réglages."));
  /* V1.1.4 C02 : copie temporairement inaccessible, état non
     constaté : interrompre avant confirmation, ne jamais écraser
     une éventuelle copie valide à l’aveugle. Sinon l’effet sur la
     précédente copie, valide, brute ou invalide, est annoncé
     avant confirmation, jamais écrasée en silence. */
  var previousSafety = safetyBackupState();
  if (previousSafety.status === "unreadable") {
    notice = { type: "err", text: "Restauration interrompue : la " +
      "sauvegarde de sécurité est temporairement inaccessible, " +
      "son véritable état n’est pas constaté. Rien n’a été " +
      "modifié ; réessaie quand le stockage redevient accessible." };
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
    return false;
  }
  message += safetyReplacementWarning(previousSafety,
    currentCount === null
      ? "la préservation des données illisibles actuelles"
      : "celle du carnet actuel");
  /* V1.1.3 M01 : une saisie réelle en cours dans l’éditeur est
     annoncée avant remplacement ; annuler la laisse intacte. */
  if (draft && draftDirty)
    message += " Une saisie en cours dans l’éditeur sera " +
      "abandonnée si tu confirmes, pour ouvrir ensuite l’éditeur " +
      "sur la fiche restaurée.";
  if (!window.confirm(message)) {
    notice = { type: "ok", text: "Restauration annulée, rien n’a changé." };
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
    return false;
  }
  return withWriteLock(function () {
  if (blockIfNotebookStale()) return false;
  if (safetyBackupState().status === "unreadable") {
    notice = { type: "err", text: "Restauration interrompue : la " +
      "sauvegarde de sécurité est devenue temporairement " +
      "inaccessible, son véritable état n’est pas constaté. " +
      "Rien n’a été modifié ; réessaie quand le stockage " +
      "redevient accessible." };
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
    return false;
  }
  var res = saveData(incoming, { preserve: true });
  if (!res.ok) {
    if (res.phase === "verify") {
      /* V1.1.3 M04 : écriture faite, relecture échouée, jamais
         annoncée comme un échec certain. La copie de sécurité
         du carnet précédent est conservée telle quelle, et
         écritures/exports du carnet courant restent bloqués
         jusqu’à relecture et adoption de l’état réel. */
      pendingImport = null;
      notice = { type: "err", text: "Restauration incertaine : " +
        "l’écriture a eu lieu mais sa relecture a échoué (" +
        res.error.message + "). Le carnet restauré est peut-être " +
        "déjà en place ; je ne peux pas annoncer un échec. " +
        "Écritures et exports du carnet courant sont bloqués " +
        "jusqu’à une relecture constatant l’état réel ; le carnet " +
        "et les copies sont enregistrés ensemble. Relis leur état réel " +
        "dans les Réglages avant de décider." };
    } else {
      var safetyNote = " Les sauvegardes de sécurité existantes n’ont pas été modifiées.";
      notice = { type: "err", text: res.phase === "conflict"
        ? "Restauration arrêtée : le carnet a changé dans une " +
          "autre vue, rien n’a été écrasé." + safetyNote
        : "Restauration échouée pendant l’enregistrement (" +
          res.error.message + "). Ton carnet actuel est inchangé." +
          safetyNote };
    }
    /* W12-02 : rester sur l’écran de récupération si le carnet était corrompu,
       ne jamais afficher les Réglages avec des données indisponibles. */
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
    return false;
  }
  data = incoming;
  state = { status: "ok", data: data, raw: null, error: null };
  notebookReadable = true;
  /* V1.1.3 M01 : l’ancien brouillon ne doit jamais remplacer la
     fiche restaurée ; l’éditeur repartira de la fiche réelle. */
  draft = null; draftIsNew = false; draftDirty = false;
    draftObsolete = false;
  pendingImport = null;
  collectCurrentSection = null;
  notice = { type: "ok", text: "Sauvegarde restaurée : " + incoming.recipes.length +
    " recette(s). Les copies de sécurité disponibles sont consultables dans les Réglages." };
  currentTab = "recettes";
  renderHome();
  return true;
  }, captureWriteGesture());
}

function importJson(file) {
  if (blockWhileImportUncertain()) return;
  var stillCurrent = captureWriteGesture();
  var reader = new FileReader();
  reader.onload = function () {
    if (!stillCurrent()) return writeRefused("Restauration annulée : l’écran a changé pendant la lecture. Sélectionne à nouveau le fichier.");
    var parsed;
    try { parsed = JSON.parse(String(reader.result)); }
    catch (e) {
      notice = { type: "err", text: "Fichier refusé : ce n’est pas un JSON valide. Ton carnet actuel est inchangé." };
      if (state.status === "corrupt") renderRecovery(); else renderSettings();
      return;
    }
    restoreData(parsed, "cette sauvegarde");
  };
  reader.onerror = function () {
    notice = { type: "err", text: "Impossible de lire ce fichier. Ton carnet actuel est inchangé." };
    if (state.status === "corrupt") renderRecovery(); else renderSettings();
  };
  reader.readAsText(file);
}


/* ---------- Import individuel d’une recette JSON (V0.6.0) ----------
   Fichier d’UNE recette, enveloppe explicite distincte de la sauvegarde
   complète : { format: "mes-recettes-air-fryer-recette", version: 1,
   recipe: { … } }. Un objet recette nu (sans enveloppe) est aussi toléré.
   Catégories par intitulé exact uniquement, jamais créées ; les
   identifiants de catégories fournis par le fichier sont ignorés et
   signalés (W60-01) ; statut forcé « À tester » ;
   nouvel identifiant toujours attribué ; doublon potentiel signalé dans la
   prévisualisation, jamais d’écrasement. Champs inconnus : ignorés, signalés
   dans la prévisualisation, jamais conservés. Aucune information inventée :
   les champs absents restent vides comme dans l’éditeur, les textes et
   quantités libres sont conservés tels quels. Validation par le validateur
   strict du format 6 et les contrôles C10 existants, avant toute écriture ;
   l’écriture précède le remplacement en mémoire. Un échec d’écriture laisse
   le carnet inchangé ; un échec de relecture après écriture est un état
   incertain, résolu par relecture avant tout réessai ou annulation, sans
   doublon (W60-02). Import bloqué tant que le carnet original n’a pas été
   relu avec succès (W60-03). Aucun appel réseau : hors connexion garanti. */
var pendingImport = null;
/* W60-03 : l’import exige un carnet original lu avec succès. Si la lecture
   au démarrage a échoué (stockage inaccessible, carnet corrompu), tenter
   une relecture maintenant : réussie, le vrai carnet est adopté et
   l’import peut partir de lui ; échouée, l’import reste bloqué et rien
   n’est écrasé depuis un carnet vide ou partiel en mémoire. */
function ensureImportNotebookReadable() {
  if (notebookReadable) return true;
  var fresh = loadState();
  if (fresh.status === "ok" || fresh.status === "first") {
    state = fresh;
    data = fresh.data;
    notebookReadable = true;
    return true;
  }
  state = fresh;
  if (fresh.status === "corrupt") data = null;
  notebookReadable = false;
  notice = { type: "err", text: "Import bloqué : ton carnet original n’a pas pu être relu " +
    "avec succès sur cet appareil. Une relecture réussie du carnet original est exigée " +
    "avant d’autoriser l’import, pour ne rien écraser. Réessaie quand le stockage " +
    "redevient accessible, ou passe par l’écran de récupération." };
  if (state.status === "corrupt") renderRecovery(); else renderHome();
  return false;
}
/* W60-02 : relire le carnet réellement stocké pour constater l’état après
   une écriture dont la relecture de vérification a échoué. N’accepte qu’un
   carnet valide au format courant ; tout le reste reste incertain. */
function rereadStoredNotebook() {
  var bundle = readNotebookBundle();
  if (!bundle.ok || bundle.value.active === null) return { ok: false };
  var got = {value: bundle.value.active};
  var parsed;
  try { parsed = JSON.parse(got.value); }
  catch (e) { return { ok: false }; }
  if (!validateData(parsed).ok || parsed.version !== FORMAT_VERSION)
    return { ok: false };
  lastKnownBundleRaw = bundle.fingerprint;
  return { ok: true, data: parsed, raw: got.value };
}
function importTextValue(v) {
  if (typeof v === "string") return v;
  if (typeof v === "number" && isFinite(v)) return String(v);
  return null;
}
function prepareRecipeImport(parsed) {
  function fail(msg) { return { ok: false, error: msg }; }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
    return fail("Ce fichier ne contient pas une recette valide. Ton carnet actuel est inchangé.");
  if (parsed.format === FORMAT || Array.isArray(parsed.recipes))
    return fail("Ce fichier est une sauvegarde complète du carnet, pas une recette individuelle. " +
      "Pour le restaurer, utilise « Restaurer une sauvegarde » dans les Réglages. Ton carnet actuel est inchangé.");
  var ignored = [];
  var source;
  if (parsed.format !== undefined || parsed.recipe !== undefined) {
    if (parsed.format !== RECIPE_FORMAT)
      return fail("Format de fichier inconnu pour une recette individuelle : " +
        JSON.stringify(parsed.format) + ". Ton carnet actuel est inchangé.");
    if (parsed.version !== RECIPE_FORMAT_VERSION)
      return fail("Version de recette incompatible : " + JSON.stringify(parsed.version) +
        " (version acceptée : 1). Ton carnet actuel est inchangé.");
    Object.keys(parsed).forEach(function (k) {
      if (["format", "version", "recipe"].indexOf(k) < 0) ignored.push(k);
    });
    source = parsed.recipe;
  } else {
    source = parsed;
  }
  if (!source || typeof source !== "object" || Array.isArray(source))
    return fail("La recette est absente ou invalide dans ce fichier. Ton carnet actuel est inchangé.");
  var RECIPE_KEYS = ["id", "title", "subtitle", "ingredients", "preparation", "tiles",
    "timeline", "vigilance", "observations", "categories", "categoryIds", "categoryId", "favorite",
    "servings", "status", "lastTried", "nextAdjustments", "totalCost", "cookingProgram", "rating", "estimatedTotalMinutes"];
  Object.keys(source).forEach(function (k) {
    if (RECIPE_KEYS.indexOf(k) < 0) ignored.push(k);
  });
  try {
    function textField(obj, key, label) {
      if (obj[key] === undefined || obj[key] === null) return "";
      var v = importTextValue(obj[key]);
      if (v === null) throw new Error("le champ « " + label + " » doit être un texte.");
      return v;
    }
    function listField(key, label) {
      if (source[key] === undefined || source[key] === null) return [];
      if (!isStringArray(source[key]))
        throw new Error("« " + label + " » doit être une liste de textes.");
      return source[key].slice();
    }
    if (typeof source.title !== "string" || !source.title.trim())
      throw new Error("le titre de la recette est obligatoire.");
    var warnings = [];
    /* Catégories par intitulé exact, sans création automatique */
    var categoryIds = [];
    var unknownCategories = [];
    function matchCategory(name) {
      var cat = data.categories.filter(function (c) { return c.name === name; })[0];
      if (cat) { if (categoryIds.indexOf(cat.id) < 0) categoryIds.push(cat.id); }
      else if (unknownCategories.indexOf(name) < 0) unknownCategories.push(name);
    }
    if (source.categories !== undefined && source.categories !== null) {
      if (!isStringArray(source.categories))
        throw new Error("« categories » doit être une liste d’intitulés de catégories.");
      source.categories.forEach(function (name) {
        var trimmed = name.trim();
        if (trimmed) matchCategory(trimmed);
      });
    }
    /* W60-01 : association exclusivement par intitulé exact. Les
       identifiants de catégories fournis par un fichier externe sont
       ignorés et signalés : ils pourraient désigner une autre catégorie
       de ce carnet, ou une catégorie inexistante. */
    var externalCategoryIds =
      (source.categoryIds !== undefined && source.categoryIds !== null &&
        !(Array.isArray(source.categoryIds) && source.categoryIds.length === 0)) ||
      (source.categoryId !== undefined && source.categoryId !== null &&
        source.categoryId !== "");
    if (externalCategoryIds)
      warnings.push("Identifiant(s) de catégorie fourni(s) par le fichier ignoré(s) : " +
        "les catégories sont associées uniquement par leur intitulé exact " +
        "(champ « categories »).");
    if (unknownCategories.length)
      warnings.push("Catégorie(s) inconnue(s), ignorée(s) sans création : " +
        unknownCategories.join(", ") + ". Tu pourras classer la recette après l’import.");
    /* Statut et programmation : énumérations ou libellés français tolérés */
    function enumField(value, labels, label) {
      if (value === undefined || value === null || value === "") return null;
      if (typeof value !== "string") throw new Error("le champ « " + label + " » est invalide.");
      if (labels[value]) return value;
      var keys = Object.keys(labels);
      for (var i = 0; i < keys.length; i++)
        if (labels[keys[i]] === value.trim()) return keys[i];
      throw new Error("valeur inconnue pour « " + label + " » : « " + value + " ».");
    }
    var fileStatus = enumField(source.status, STATUS_LABELS, "status");
    if (fileStatus && fileStatus !== "a-tester")
      warnings.push("Le statut du fichier (« " + STATUS_LABELS[fileStatus] +
        " ») n’est pas repris : la recette importée sera « À tester ».");
    var servings = parseServingsInput(
      source.servings === undefined ? null : source.servings);
    if (!servings.ok)
      throw new Error("le nombre de personnes doit être un entier entre 1 et 100, ou absent.");
    var cost = parseCostInput(source.totalCost === undefined ? null : source.totalCost);
    if (!cost.ok)
      throw new Error("le coût total estimé doit être un montant positif, ou absent.");
    if (source.lastTried !== undefined && source.lastTried !== null &&
        !isValidDateString(source.lastTried))
      throw new Error("la date du dernier essai doit être au format AAAA-MM-JJ, ou absente.");
    if (source.favorite !== undefined && typeof source.favorite !== "boolean")
      throw new Error("le champ « favorite » doit être vrai ou faux.");
    if (source.rating !== undefined && source.rating !== null &&
        (!Number.isInteger(source.rating) ||
         source.rating < 1 || source.rating > 5))
      throw new Error("la note personnelle (« rating ») doit être un entier entre 1 et 5, ou absente.");
    /* Tuiles de cuisson */
    var tiles = [];
    if (source.tiles !== undefined && source.tiles !== null) {
      if (!Array.isArray(source.tiles))
        throw new Error("« tiles » doit être une liste de tuiles de cuisson.");
      source.tiles.forEach(function (t, ti) {
        if (!t || typeof t !== "object" || Array.isArray(t))
          throw new Error("tuile n°" + (ti + 1) + " invalide.");
        Object.keys(t).forEach(function (k) {
          if (["id", "kind", "title", "mode", "temp", "coreFood", "coreTemp", "lines"].indexOf(k) < 0)
            ignored.push("tiles." + k);
        });
        if (typeof t.title !== "string" || !t.title.trim())
          throw new Error("le titre de la tuile n°" + (ti + 1) + " est obligatoire.");
        var kind = t.kind === undefined || t.kind === null || t.kind === "" ? "beige" : t.kind;
        if (TILE_KINDS.indexOf(kind) < 0)
          throw new Error("couleur de tuile inconnue « " + kind + " » (beige, bleu, vert ou rose).");
        var lines = [];
        if (t.lines !== undefined && t.lines !== null) {
          if (!Array.isArray(t.lines))
            throw new Error("les cuissons de la tuile « " + t.title + " » doivent être une liste.");
          t.lines.forEach(function (l) {
            if (!l || typeof l !== "object" || Array.isArray(l))
              throw new Error("ligne de cuisson invalide dans la tuile « " + t.title + " ».");
            Object.keys(l).forEach(function (k) {
              if (["label", "value"].indexOf(k) < 0) ignored.push("lines." + k);
            });
            var label = textField(l, "label", "label");
            var value = textField(l, "value", "value");
            if (label || value) lines.push({ label: label, value: value });
          });
        }
        tiles.push({
          id: uid(tiles.map(function (x) { return x.id; })),
          kind: kind, title: t.title,
          mode: textField(t, "mode", "mode"),
          temp: textField(t, "temp", "temp"),
          coreFood: textField(t, "coreFood", "coreFood"),
          coreTemp: textField(t, "coreTemp", "coreTemp"),
          lines: lines
        });
      });
    }
    /* Chronologie */
    var timeline = [];
    if (source.timeline !== undefined && source.timeline !== null) {
      if (!Array.isArray(source.timeline))
        throw new Error("« timeline » doit être une liste d’étapes.");
      source.timeline.forEach(function (s) {
        if (!s || typeof s !== "object" || Array.isArray(s))
          throw new Error("étape de chronologie invalide.");
        Object.keys(s).forEach(function (k) {
          if (["time", "title", "text"].indexOf(k) < 0) ignored.push("timeline." + k);
        });
        timeline.push({
          time: textField(s, "time", "time"),
          title: textField(s, "title", "title"),
          text: textField(s, "text", "text")
        });
      });
    }
    var existingIds = data.recipes.concat(data.trash.map(function (e) { return e.recipe; }))
      .map(function (x) { return x.id; });
    var recipe = {
      id: uid(existingIds),
      title: source.title,
      subtitle: textField(source, "subtitle", "subtitle"),
      ingredients: listField("ingredients", "ingrédients"),
      preparation: listField("preparation", "préparation"),
      tiles: tiles,
      timeline: timeline,
      vigilance: listField("vigilance", "points de vigilance"),
      observations: listField("observations", "observations"),
      categoryIds: categoryIds,
      favorite: source.favorite === true,
      servings: servings.value,
      status: "a-tester",
      lastTried: source.lastTried || null,
      nextAdjustments: textField(source, "nextAdjustments", "nextAdjustments"),
      totalCost: cost.value,
      cookingProgram: enumField(source.cookingProgram, PROGRAM_LABELS, "cookingProgram"),
      rating: (source.rating === undefined ? null : source.rating)
    };
    if (source.estimatedTotalMinutes != null) recipe.estimatedTotalMinutes = source.estimatedTotalMinutes;
    if (source.id !== undefined)
      warnings.push("L’identifiant du fichier n’est pas repris : un nouvel identifiant unique sera attribué.");
    var duplicate = data.recipes.concat(data.trash.map(function (e) { return e.recipe; }))
      .some(function (r) {
        return normalizeText(r.title.trim()) === normalizeText(recipe.title.trim());
      });
    if (duplicate)
      warnings.push("Doublon potentiel : une recette portant le même titre existe déjà dans ton carnet " +
        "(ou sa corbeille). L’import ajoutera une recette distincte, sans écraser l’existante.");
    if (ignored.length)
      warnings.push("Champ(s) inconnu(s) ignoré(s), non conservé(s) : " +
        ignored.filter(function (v, i, a) { return a.indexOf(v) === i; }).join(", ") + ".");
    /* Contrôles existants, avant toute écriture : C10 puis validateur strict */
    var controls = cookingControlsError(recipe.tiles);
    if (controls)
      return fail("Recette refusée : " + controls.message +
        " Corrige le fichier puis réessaie. Ton carnet actuel est inchangé.");
    var candidate = clone(data);
    candidate.recipes.push(recipe);
    var check = validateData(candidate);
    if (!check.ok)
      return fail("Recette refusée : " + check.error + " Ton carnet actuel est inchangé.");
    return { ok: true, recipe: recipe, warnings: warnings,
      unknownCategories: unknownCategories, duplicate: duplicate };
  } catch (e) {
    return fail("Recette refusée : " + e.message + " Ton carnet actuel est inchangé.");
  }
}
function renderImportPreview() {
  if (!pendingImport) { renderHome(); return; }
  collectCurrentSection = null;
  currentTab = "recettes";
  renderNav();
  var r = pendingImport.recipe;
  var html = '<button class="back" id="btn-import-cancel-top">‹ Annuler l’import</button>' +
    "<h1>Importer une recette</h1>" +
    '<p class="subtitle">' + (pendingImport.writeUncertain
      ? "Enregistrement incertain — l’écriture a eu lieu mais sa relecture a échoué. " +
        "Relis le carnet pour constater l’état réel avant de réessayer ou d’annuler."
      : "Prévisualisation — rien n’est encore enregistré. " +
        "Aucune recette existante ne sera modifiée.") + "</p>" + noticeHtml() +
    '<div class="card"><div class="title" style="font-size:20px;font-weight:700">' +
    esc(r.title) + "</div>";
  if (r.subtitle) html += '<div class="meta" style="color:var(--muted);margin-top:6px">' + esc(r.subtitle) + "</div>";
  html += '<div class="chips"><span class="chip vert">À tester</span>';
  recipeCategoryNames(r).forEach(function (name) {
    html += '<span class="chip beige">' + esc(name) + "</span>";
  });
  html += durationHtml(r);
  if (r.rating) html += '<span class="chip beige">Note : ' +
    ratingStarsText(r.rating) + " " + r.rating + "/5</span>";
  if (r.servings) html += '<span class="chip beige">' + r.servings + " personne(s)</span>";
  if (r.totalCost !== null)
    html += '<span class="chip beige">Coût estimé : ' + formatEuro(r.totalCost) + "</span>";
  if (r.cookingProgram)
    html += '<span class="chip bleu">Programmation : ' + esc(PROGRAM_LABELS[r.cookingProgram]) + "</span>";
  html += "</div>" +
    '<div class="kv"><span>Ingrédients</span><span class="v">' + r.ingredients.length + " ligne(s)</span></div>" +
    '<div class="kv"><span>Préparation</span><span class="v">' + r.preparation.length + " ligne(s)</span></div>" +
    '<div class="kv"><span>Chronologie</span><span class="v">' + r.timeline.length + " étape(s)</span></div>" +
    '<div class="kv"><span>Vigilance / observations</span><span class="v">' +
    r.vigilance.length + " / " + r.observations.length + "</span></div></div>";
  if (r.tiles.length) {
    html += "<h2>Réglages de cuisson</h2>";
    r.tiles.forEach(function (t) {
      html += '<section class="tile ' + esc(t.kind) + '">' +
        '<div class="tile-title">' + esc(t.title) + "</div>";
      if (t.mode) html += '<div class="mode">' + esc(t.mode) + "</div>";
      if (t.temp) html += '<div class="temp">' + esc(t.temp) + "<small> °C</small></div>";
      if ((t.coreTemp || "").trim())
        html += '<div class="core-temp">À cœur' +
          ((t.coreFood || "").trim() ? " : " + esc(t.coreFood.trim()) : "") +
          " ≥ " + esc(t.coreTemp.trim()) + " °C</div>";
      if (t.lines.length) {
        html += "<ul>";
        t.lines.forEach(function (l) {
          html += "<li><span>" + esc(l.label) + '</span><span class="dur">' + esc(l.value) + "</span></li>";
        });
        html += "</ul>";
      }
      html += "</section>";
    });
  }
  if (pendingImport.warnings.length) {
    html += '<div class="notice err"><strong>Points à signaler</strong><ul class="plain">' +
      pendingImport.warnings.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") +
      "</ul></div>";
  }
  html += '<div class="toolbar">' +
    '<button class="btn primary" id="btn-import-confirm" type="button">' +
    (pendingImport.writeUncertain ? "Relire le carnet et vérifier" : "Confirmer l’import") +
    '</button>' +
    '<button class="btn" id="btn-import-cancel" type="button">' +
    (pendingImport.writeUncertain ? "Annuler après relecture" : "Annuler") +
    '</button></div>' +
    "<footer>MES RECETTES AIR FRYER</footer>";
  app.innerHTML = html;
  window.scrollTo(0, 0);
  bindUnsavedBanner();
  bindGesture(document.getElementById("btn-import-cancel"), "click", cancelRecipeImport);
  bindGesture(document.getElementById("btn-import-cancel-top"), "click", cancelRecipeImport);
  bindGesture(document.getElementById("btn-import-confirm"), "click", confirmRecipeImport);
}
function cancelRecipeImport() {
  if (!pendingImport) { renderHome(); return false; }
  /* W60-02 : après une écriture à relecture échouée, annuler exige
     d’abord de constater l’état réel par relecture. */
  if (pendingImport.writeUncertain) {
    var attempted = pendingImport.writeUncertain.recipe;
    var reread = rereadStoredNotebook();
    if (!reread.ok) {
      notice = { type: "err", text: "Annulation impossible pour le moment : la relecture " +
        "du carnet échoue toujours, l’état réel reste incertain et la recette est " +
        "peut-être déjà enregistrée. La prévisualisation est conservée ; réessaie " +
        "la relecture quand le stockage redevient accessible." };
      renderImportPreview();
      return false;
    }
    data = reread.data;
    lastKnownNotebookRaw = reread.raw;
    state = { status: "ok", data: data, raw: null, error: null };
    notebookReadable = true;
    pendingImport = null;
    if (data.recipes.some(function (r) { return r.id === attempted.id; })) {
      notice = { type: "err", text: "Annulation impossible : la relecture du carnet montre " +
        "que la recette est déjà enregistrée. Elle est conservée, sans doublon ; " +
        "tu peux la supprimer depuis sa fiche si tu ne la veux pas." };
      renderRecipe(attempted.id);
      return false;
    }
    notice = { type: "ok", text: data.trash.some(function (e) { return e.recipe.id === attempted.id; })
      ? "La recette importée est dans la corbeille du carnet relu. Elle y reste, sans nouvel import."
      : "Import annulé : la recette tentée est absente du carnet actuel. Aucun nouvel import n’a été effectué." };
    renderHome();
    return true;
  }
  pendingImport = null;
  notice = { type: "ok", text: "Import annulé, rien n’a changé." };
  renderHome();
  return true;
}
function confirmRecipeImport() {
  if (!pendingImport) return false;
  /* W60-03 : défense en profondeur — une prévisualisation préparée sans
     carnet original relu ne doit jamais être confirmée telle quelle. */
  if (!notebookReadable && !pendingImport.writeUncertain) {
    var wasPending = pendingImport;
    pendingImport = null;
    if (ensureImportNotebookReadable()) {
      notice = { type: "err", text: "Import interrompu : ton carnet original vient " +
        "d’être relu avec succès. Resélectionne le fichier « " +
        wasPending.recipe.title + " » pour une prévisualisation à jour." };
      renderHome();
    }
    return false;
  }
  /* V1.1.3 C01/M04 : confirmer depuis un carnet périmé ou
     incertain est arrêté et relu, prévisualisation conservée. */
  if (!pendingImport.writeUncertain && blockIfNotebookStale())
    return false;
  var recipe;
  if (pendingImport.writeUncertain) {
    /* M04 : ce bouton vérifie seulement. Une absence n’autorise
       jamais une réimportation ; elle exige une nouvelle confirmation. */
    recipe = clone(pendingImport.writeUncertain.recipe);
    var reread = rereadStoredNotebook();
    if (!reread.ok) {
      notice = { type: "err", text: "Réessai impossible pour le moment : la relecture " +
        "du carnet échoue toujours, l’état réel reste incertain et la recette est " +
        "peut-être déjà enregistrée. Aucune nouvelle écriture n’a été tentée ; " +
        "réessaie la relecture quand le stockage redevient accessible." };
      renderImportPreview();
      return false;
    }
    data = reread.data;
    lastKnownNotebookRaw = reread.raw;
    state = { status: "ok", data: data, raw: null, error: null };
    notebookReadable = true;
    if (data.recipes.some(function (r) { return r.id === recipe.id; })) {
      pendingImport = null;
      unsavedChanges = false;
      notice = { type: "ok", text: "Recette déjà enregistrée : la relecture du carnet " +
        "la retrouve par son identifiant. Aucun nouvel import n’a été effectué." };
      renderRecipe(recipe.id);
      return true;
    }
    if (data.trash.some(function (e) { return e.recipe.id === recipe.id; })) {
      pendingImport = null;
      unsavedChanges = false;
      notice = { type: "ok", text: "La recette importée est dans la corbeille du carnet relu. Elle y reste ; aucun nouvel import n’a été effectué." };
      renderHome();
      return false;
    }
    pendingImport.writeUncertain = null;
    unsavedChanges = false;
    var duplicate = data.recipes.concat(data.trash.map(function (e) { return e.recipe; }))
      .some(function (r) {
        return normalizeText(r.title.trim()) === normalizeText(pendingImport.recipe.title.trim());
      });
    pendingImport.duplicate = duplicate;
    pendingImport.warnings = pendingImport.warnings.filter(function (w) {
      return w.indexOf("Doublon potentiel :") !== 0;
    });
    if (duplicate) pendingImport.warnings.push("Doublon potentiel : une recette portant le même titre existe déjà dans ton carnet (ou sa corbeille). Un nouvel import ajoutera une recette distincte.");
    notice = { type: "err", text: "La recette tentée est absente du carnet actuel relu. Aucun nouvel import n’a été effectué. Confirme explicitement un nouvel import ou annule." };
    renderImportPreview();
    return false;
  } else {
    recipe = clone(pendingImport.recipe);
    var existingIds = data.recipes.concat(data.trash.map(function (e) { return e.recipe; }))
      .map(function (x) { return x.id; });
    recipe.id = uid(existingIds);
  }
  var controls = cookingControlsError(recipe.tiles);
  var candidate = clone(data);
  candidate.recipes.push(recipe);
  var check = validateData(candidate);
  if (controls || !check.ok) {
    notice = { type: "err", text: "Import refusé : " +
      (controls ? controls.message : check.error) + " Ton carnet actuel est inchangé." };
    renderImportPreview();
    return false;
  }
  /* Écriture vérifiée AVANT remplacement en mémoire. */
  var saved = saveData(candidate, { importWrite: true });
  if (!saved.ok && saved.phase !== "verify") {
    /* Véritable échec d’écriture : rien n’a été écrit. */
    notice = { type: "err", text: saved.phase === "conflict" ||
        saved.phase === "unreadable"
      ? "Import arrêté : le véritable état du carnet n’a pas pu " +
        "être relu et vérifié, rien n’a été écrasé. Annule ou " +
        "confirme à nouveau pour relire le carnet réel avant " +
        "d’importer."
      : "Import impossible : l’enregistrement a échoué (" +
      saved.error.message + "). Ton carnet actuel est inchangé ; tu peux réessayer ou annuler." };
    renderImportPreview();
    return false;
  }
  if (!saved.ok) {
    /* W60-02 : écriture faite, relecture de vérification échouée ou
       différente. Constater l’état réel par une nouvelle relecture avant
       d’annoncer quoi que ce soit. */
    pendingImport.writeUncertain = { recipe: recipe };
    var constat = rereadStoredNotebook();
    if (constat.ok && constat.data.recipes.some(function (r) { return r.id === recipe.id; })) {
      data = constat.data;
      lastKnownNotebookRaw = constat.raw;
      pendingImport = null;
      unsavedChanges = false;
      notice = { type: "ok", text: "Recette importée avec le statut « À tester » : " +
        "la relecture du carnet confirme l’enregistrement. Tes recettes existantes sont inchangées." };
      renderRecipe(recipe.id);
      return true;
    }
    if (constat.ok) {
      data = constat.data;
      lastKnownNotebookRaw = constat.raw;
      pendingImport.writeUncertain = null;
      notice = { type: "err", text: "Import non enregistré : la relecture du carnet " +
        "confirme que la recette est absente, ton carnet actuel est inchangé. " +
        "Tu peux réessayer ou annuler." };
      renderImportPreview();
      return false;
    }
    notice = { type: "err", text: "Enregistrement incertain : l’écriture a eu lieu mais " +
      "sa relecture a échoué (" + saved.error.message + "). La recette est peut-être " +
      "déjà enregistrée ; je ne peux pas annoncer que ton carnet est inchangé. " +
      "Relis le carnet pour constater l’état réel avant de réessayer ou d’annuler." };
    renderImportPreview();
    return false;
  }
  data = candidate;
  unsavedChanges = false;
  pendingImport = null;
  notice = { type: "ok", text: "Recette importée avec le statut « À tester ». " +
    "Tes recettes existantes sont inchangées." };
  renderRecipe(recipe.id);
  return true;
}
function importRecipeJson(file) {
  /* W60-02 résiduel : un deuxième import ne doit ni remplacer la
     prévisualisation incertaine ni partir de l’ancien carnet en mémoire. */
  if (blockWhileImportUncertain()) return;
  if (!ensureImportNotebookReadable()) return;
  if (blockIfNotebookStale()) return;
  var stillCurrent = captureWriteGesture();
  var reader = new FileReader();
  reader.onload = function () {
    if (!stillCurrent()) return writeRefused("Import annulé : l’écran a changé pendant la lecture. Sélectionne à nouveau le fichier.");
    var parsed;
    try { parsed = JSON.parse(String(reader.result)); }
    catch (e) {
      notice = { type: "err", text: "Fichier refusé : ce n’est pas un JSON valide. Ton carnet actuel est inchangé." };
      renderHome();
      return;
    }
    var prepared = prepareRecipeImport(parsed);
    if (!prepared.ok) {
      notice = { type: "err", text: prepared.error };
      renderHome();
      return;
    }
    pendingImport = prepared;
    renderImportPreview();
  };
  reader.onerror = function () {
    notice = { type: "err", text: "Impossible de lire ce fichier. Ton carnet actuel est inchangé." };
    renderHome();
  };
  reader.readAsText(file);
}

/* ---------- Modification par rubriques indépendantes (W09, W11) ----------
   Un brouillon unique en mémoire : naviguer entre rubriques ne perd rien.
   « Enregistrer » écrit le brouillon ; « Annuler » l’abandonne après confirmation. */
var collectCurrentSection = null; /* W12-01 : collecte des champs de la rubrique affichée */
var draft = null;       /* recette en cours d’édition */
var draftIsNew = false;
var draftDirty = false;
var draftBaseline = null; /* contenu immuable de la recette à l’ouverture */

var SECTIONS = [
  { key: "infos", name: "Informations générales" },
  { key: "ingredients", name: "Ingrédients" },
  { key: "preparation", name: "Préparation" },
  { key: "tiles", name: "Réglages de cuisson" },
  { key: "timeline", name: "Chronologie" },
  { key: "vigilance", name: "Points de vigilance" },
  { key: "observations", name: "Observations" }
];
function sectionSummary(key) {
  if (key === "infos") return draft.title || "Sans titre";
  if (key === "tiles")
    return draft.tiles.length
      ? draft.tiles.length + (draft.tiles.length === 1 ? " tuile" : " tuiles")
      : "Aucune tuile";
  if (key === "timeline")
    return draft.timeline.length
      ? draft.timeline.length + (draft.timeline.length === 1 ? " étape" : " étapes")
      : "Aucune étape";
  var list = draft[key];
  return list.length ? list.length + (list.length === 1 ? " ligne" : " lignes") : "Vide";
}

function draftObsoleteHtml() {
  if (!draft) return "";
  if (!draftObsolete) {
    /* V1.1.4 C01/M04 : avertissement durable tant que le véritable
       état du carnet n’est pas relu et vérifié (lecture refusée,
       changement ailleurs, écriture incertaine). */
    if (!notebookWriteUncertain && notebookFreshness() === "ok")
      return "";
    return '<div class="notice err" role="alert">' +
      "<strong>Carnet non relu — enregistrement bloqué.</strong> " +
      "Le véritable état du carnet n’a pas pu être relu et " +
      "vérifié, ou il a changé dans une autre vue. Ta saisie " +
      "est conservée ; rien ne sera écrit ni exporté à " +
      "l’aveugle. Réessaie Enregistrer quand le stockage " +
      "redevient accessible : le carnet réel sera relu et " +
      "adopté avant tout geste.</div>";
  }
  var current = findRecipe(draft.id);
  return '<div class="notice err" role="alert">' +
    "<strong>Brouillon obsolète — enregistrement bloqué.</strong> " +
    "Cette fiche a été modifiée ou restaurée depuis l’ouverture " +
    "de ton brouillon. Ta saisie ci-dessous est conservée et " +
    "reste consultable, mais elle ne peut plus être enregistrée, " +
    "même en réappuyant sur Enregistrer : elle écraserait la " +
    "fiche actualisée. Note ce que tu veux garder, puis choisis " +
    "explicitement de repartir de la recette actualisée" +
    (current ? "." : " ; cette recette n’est plus dans le " +
      "carnet actuel, repartir abandonnera ce brouillon.") +
    '<div class="toolbar">' +
    '<button class="btn primary" id="btn-draft-restart" ' +
    'type="button">Repartir de la recette actualisée</button>' +
    "</div></div>";
}
function renderEditHub(id) {
  if (blockWhileImportUncertain()) return;
  /* W90-01 : pas d’édition depuis les données provisoires. */
  if (blockUntilOriginalNotebookReread()) return;
  leaveCookingView();
  endShoppingSession();
  collectCurrentSection = null;
  /* V1.1.4 C01 : un brouillon obsolète n’est jamais remplacé en
     silence par l’ouverture d’un autre éditeur. */
  if (draft && draftBecameObsolete(data)) draftObsolete = true;
  if (draftObsolete && draft) id = draft.id;
  var existing = id ? findRecipe(id) : null;
  if (draft && !draftObsolete && draftDirty &&
      ((existing && existing.id !== draft.id) || (!id && !draftIsNew))) {
    if (!window.confirm("Abandonner la saisie en cours pour ouvrir un autre éditeur ?")) {
      id = draft.id;
      existing = findRecipe(id);
    }
  }
  /* V1.1.5 C01 : brouillon obsolète conservé tel quel, même si
     sa fiche a été mise en corbeille ou a disparu du carnet
     réel ; jamais remplacé en silence par une fiche vide. */
  if (!(draftObsolete && draft) &&
      (!draft || (existing && draft.id !== existing.id) ||
       (!existing && !draftIsNew))) {
    draft = existing ? clone(existing) : {
      id: uid(data.recipes.concat(data.trash.map(function (e) { return e.recipe; })).map(function (r) { return r.id; })),
      title: "", subtitle: "", ingredients: [], preparation: [],
      tiles: [
        { id: uid(), kind: "beige", title: "Tiroir 1", mode: "AIR FRY", temp: "", coreFood: "", coreTemp: "", lines: [] },
        { id: uid(), kind: "bleu", title: "Tiroir 2", mode: "AIR FRY", temp: "", coreFood: "", coreTemp: "", lines: [] }
      ],
      timeline: [], vigilance: [], observations: [],
      categoryIds: [], favorite: false, servings: null, status: null,
      lastTried: null, nextAdjustments: "", totalCost: null, cookingProgram: null,
      rating: null
    };
    draftIsNew = !existing;
    draftBaseline = existing ? JSON.stringify(existing) : null;
    draftDirty = false;
    draftObsolete = false;
  }
  renderNav();
  var html = '<div class="edit-fixed no-print"><button class="back" id="btn-cancel">Annuler</button><button class="btn primary" id="btn-save">Enregistrer</button></div>' +
    "<h1>" + (draftIsNew ? "Nouvelle recette" : "Modifier la recette") + "</h1>" + noticeHtml() +
    draftObsoleteHtml() +
    '<p class="subtitle">Choisis une rubrique : tes modifications des autres rubriques sont conservées.</p>';
  SECTIONS.forEach(function (s) {
    html += '<button class="section-row" data-section="' + s.key + '">' +
      '<span class="grow"><span class="name">' + s.name + '</span>' +
      '<span class="summary">' + esc(sectionSummary(s.key)) + "</span></span>" +
      '<span class="chevron">›</span></button>';
  });
  html += "<footer>MES RECETTES AIR FRYER</footer>";
  app.innerHTML = html;
  window.scrollTo(0, 0);
  Array.prototype.forEach.call(app.querySelectorAll("[data-section]"), function (el) {
    bindGesture(el, "click", function () { renderEditSection(el.getAttribute("data-section")); });
  });
  var restartBtn = document.getElementById("btn-draft-restart");
  if (restartBtn) bindGesture(restartBtn, "click", function () {
    if (blockUntilOriginalNotebookReread() || blockIfNotebookStale()) return;
    /* V1.1.4 C01 : décision explicite, aucune fusion automatique.
       Le brouillon obsolète est abandonné, l’éditeur repart de la
       fiche réelle relue ; recette absente, retour à l’accueil. */
    if (!window.confirm("Repartir de la recette actualisée ? " +
        "Le brouillon obsolète affiché sera abandonné sans être " +
        "enregistré, et l’éditeur repartira de la fiche réelle."))
      return;
    // Après le dialogue modal, reprendre dans le verrou natif (sans file).
    // Ne jamais réutiliser la lecture antérieure au dialogue.
    return withWriteLock(function () {
      if (blockIfNotebookStale()) {
        if (draft && state.status !== "corrupt") {
          notice = { type: "err", text: "Le carnet a changé ou n’a pas pu être vérifié pendant la confirmation. Ton brouillon est conservé. Repars de la fiche seulement après une nouvelle confirmation." };
          renderEditHub(draft.id);
        }
        return;
      }
      var current = findRecipe(draft.id);
      draft = null; draftIsNew = false; draftDirty = false;
      draftObsolete = false;
      if (current) {
        notice = { type: "ok", text: "Brouillon obsolète abandonné : " +
          "l’éditeur repart de la recette actualisée." };
        renderEditHub(current.id);
      } else {
        notice = { type: "ok", text: "Brouillon obsolète abandonné : " +
          "cette recette n’est plus dans le carnet actuel." };
        renderHome();
      }
    }, captureWriteGesture(restartBtn));
  });
  function cancel() {
    if ((draftDirty || draftObsolete) &&
        !window.confirm("Abandonner les modifications en cours ?")) return;
    var backId = draftIsNew ? null : draft.id;
    draft = null; draftIsNew = false; draftDirty = false;
    draftObsolete = false;
    if (backId) renderRecipe(backId); else renderHome();
  }
  bindGesture(document.getElementById("btn-cancel"), "click", cancel);
  bindGesture(document.getElementById("btn-cancel2"), "click", cancel);
  bindGesture(document.getElementById("btn-save"), "click", function () {
    var result = saveDraft();
    if (!result.ok && result.error === "carnet-non-relu") return;
    if (!result.ok && result.error === "carnet-a-relire") {
      /* V1.1.4 C01/M04 : carnet relu et adopté, saisie conservée ;
         rouvrir l’éditeur sur elle, avec l’avertissement durable
         si le brouillon est devenu obsolète. V1.1.5 C01 : conflit
         signalé visiblement dans l’éditeur, jamais un succès
         annoncé sans conservation. */
      if (draft && !draftObsolete)
        notice = { type: "err", text: "Enregistrement arrêté : le " +
          "carnet a changé dans une autre vue, rien n’a été " +
          "écrasé. Ta saisie est conservée ci-dessous ; appuie à " +
          "nouveau sur Enregistrer pour l’ajouter au carnet réel." };
      if (draft) renderEditHub(draft.id);
      return;
    }
    if (!result.ok && result.error === "brouillon-obsolete") {
      /* Deuxième, troisième appui : même blocage visible. */
      renderEditHub(draft.id);
      return;
    }
    if (!result.ok && result.error === "titre-manquant") {
      writeRefused("Le titre de la recette est obligatoire (rubrique Informations générales).");
      renderEditSection("infos");
      return;
    }
    if (!result.ok && result.error === "total-minutes-invalide") {
      writeRefused("Indique la durée totale en minutes entières supérieures à zéro, ou laisse le champ vide.");
      renderEditSection("infos");
      return;
    }
    if (!result.ok && result.error === "personnes-invalides") {
      writeRefused("Le nombre de personnes doit être un nombre entier entre 1 et 100, ou rester vide. Ta saisie est conservée.");
      renderEditSection("infos");
      return;
    }
    if (!result.ok && result.error === "cout-invalide") {
      writeRefused("Le coût total estimé doit être un montant positif (par exemple 9 ou 9,50), ou rester vide. Ta saisie est conservée.");
      renderEditSection("infos");
      return;
    }
    if (!result.ok && result.error === "date-invalide") {
      writeRefused("La date du dernier essai est invalide. Ta saisie est conservée.");
      renderEditSection("infos");
      return;
    }
    if (!result.ok && (result.error === "temperature-invalide" ||
        result.error === "temperature-coeur-invalide" || result.error === "duree-invalide")) {
      writeRefused(result.message);
      renderEditSection("tiles");
      return;
    }
    if (!result.ok && result.error === "tuile-sans-titre") {
      writeRefused("Une tuile de cuisson contient des réglages mais n’a pas de titre. " +
        "Complète son titre dans la rubrique Réglages de cuisson, ou retire-la explicitement. Rien n’a été supprimé.");
      renderEditSection("tiles");
      return;
    }
    if (!result.ok && result.error !== "ecriture") {
      writeRefused("Recette non enregistrée : " + result.error);
      return;
    }
    if (!result.ok) { renderEditHub(draft.id); return; }
    var savedId = result.id;
    draft = null; draftIsNew = false; draftDirty = false;
    draftObsolete = false;
    renderRecipe(savedId);
  });
}

function listToText(list) { return list.join("\n"); }
function textToList(text) {
  return text.split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
}
var KIND_LABELS = { beige: "Beige pastel", bleu: "Bleu pastel", vert: "Vert pastel", rose: "Rose pastel" };
var COOKING_MODES = ["AIR FRY", "ROAST", "MAX CRISP", "BAKE", "REHEAT", "DEHYDRATE"];

function sectionShell(title, bodyHtml) {
  renderNav();
  app.innerHTML = '<button class="back" id="btn-hub">‹ Rubriques</button>' +
    "<h1>" + esc(title) + "</h1>" + draftObsoleteHtml() + bodyHtml +
    '<div class="toolbar"><button class="btn primary" id="btn-done">Valider la rubrique</button></div>' +
    "<footer>MES RECETTES AIR FRYER</footer>";
  window.scrollTo(0, 0);
  var restartBtn = document.getElementById("btn-draft-restart");
  if (restartBtn) bindGesture(restartBtn, "click", function () {
    if (collectCurrentSection) collectCurrentSection();
    renderEditHub(draft.id);
  });
}

function renderEditSection(key) {
  if (blockWhileImportUncertain()) return;
  var section = SECTIONS.filter(function (s) { return s.key === key; })[0];
  if (key === "infos") {
    var categoryChips = data.categories.map(function (c) {
      var selected = (draft.categoryIds || []).indexOf(c.id) >= 0;
      return '<button type="button" class="cat-chip' + (selected ? " selected" : "") +
        '" data-cat-toggle="' + esc(c.id) + '" aria-pressed="' + selected + '">' +
        esc(c.name) + (selected ? ' <span aria-hidden="true">×</span>' : "") + "</button>";
    }).join("");
    sectionShell(section.name,
      '<label>Titre</label><input type="text" id="f-title" value="' + esc(draft.title) + '" placeholder="Nom de la recette">' +
      '<label>Sous-titre (facultatif)</label><input type="text" id="f-subtitle" value="' + esc(draft.subtitle) + '">' +
      '<label for="f-duration">Durée totale estimée (facultatif)</label>' +
      '<input type="text" inputmode="numeric" id="f-duration" aria-describedby="duration-hint" value="' +
      esc(draft.estimatedTotalMinutes == null ? "" : String(draft.estimatedTotalMinutes)) + '" placeholder="En minutes">' +
      '<div class="hint" id="duration-hint">Du début de la préparation au service, repos compris. Pour 1 h 10, saisis 70.</div>' +
      '<label>Catégories (facultatif, plusieurs possibles)</label>' +
      '<div class="cat-chips">' + categoryChips + "</div>" +
      '<div class="hint">Touche une catégorie pour l’ajouter ; touche son pavé avec la croix pour la retirer. Retirer une catégorie ne supprime ni la recette ni ses autres catégories.</div>' +
      '<div class="row"><div><label>Nombre de personnes (facultatif)</label>' +
      '<input type="text" inputmode="numeric" id="f-servings" value="' +
        esc(draft.servings === null || draft.servings === undefined ? "" : draft.servings) +
        '" placeholder="2"></div>' +
      '<div><label>Coût total estimé € (facultatif)</label>' +
      '<input type="text" inputmode="decimal" id="f-total-cost" value="' +
        esc(draft.totalCost === null || draft.totalCost === undefined ? "" :
          String(draft.totalCost).replace(".", ",")) +
        '" placeholder="9,00"></div></div>' +
      '<div class="hint">Le prix par personne est calculé automatiquement si les deux champs sont renseignés. Aucun recalcul des quantités.</div>' +
      '<label>Statut (facultatif)</label><select id="f-status">' +
      '<option value="">Sans statut</option>' +
      Object.keys(STATUS_LABELS).map(function (k) {
        return '<option value="' + k + '"' + (draft.status === k ? " selected" : "") + ">" +
          STATUS_LABELS[k] + "</option>";
      }).join("") + "</select>" +
      '<label>Programmation des cuissons (facultatif)</label><select id="f-cooking-program">' +
      '<option value="">Non précisée</option>' +
      Object.keys(PROGRAM_LABELS).map(function (k) {
        return '<option value="' + k + '"' + (draft.cookingProgram === k ? " selected" : "") + ">" +
          PROGRAM_LABELS[k] + "</option>";
      }).join("") + "</select>" +
      '<div class="hint">Information seulement : aucun calcul de synchronisation, aucun réglage modifié automatiquement.</div>' +
      '<label>Date du dernier essai (facultatif)</label>' +
      '<input type="date" id="f-last-tried" value="' + esc(draft.lastTried || "") + '">' +
      '<label>Ajustements pour la prochaine fois (facultatif)</label>' +
      '<textarea id="f-next-adjustments" placeholder="Ex. : 2 minutes de moins, plus de paprika…">' +
        esc(draft.nextAdjustments || "") + "</textarea>");
    bindGesture(document.getElementById("btn-hub"), "click", function () { collectInfos(); renderEditHub(draft.id); });
    bindGesture(document.getElementById("btn-done"), "click", function () { collectInfos(); renderEditHub(draft.id); });
    Array.prototype.forEach.call(app.querySelectorAll("[data-cat-toggle]"), function (btn) {
      bindGesture(btn, "click", function () {
        collectInfos();
        var id = btn.getAttribute("data-cat-toggle");
        var idx = draft.categoryIds.indexOf(id);
        if (idx >= 0) draft.categoryIds.splice(idx, 1);
        else draft.categoryIds.push(id);
        draftDirty = true;
        renderEditSection("infos");
      });
    });
    collectCurrentSection = collectInfos;
    function collectInfos() {
      var before = JSON.stringify([draft.title, draft.subtitle, String(draft.estimatedTotalMinutes ?? ""), draft.categoryIds,
        draft.servings, draft.totalCost, draft.status, draft.cookingProgram, draft.lastTried, draft.nextAdjustments]);
      draft.title = document.getElementById("f-title").value;
      draft.subtitle = document.getElementById("f-subtitle").value;
      draft.estimatedTotalMinutes = document.getElementById("f-duration").value.trim();
      draft.servings = document.getElementById("f-servings").value.trim();
      draft.totalCost = document.getElementById("f-total-cost").value.trim();
      draft.status = document.getElementById("f-status").value || null;
      draft.cookingProgram = document.getElementById("f-cooking-program").value || null;
      draft.lastTried = document.getElementById("f-last-tried").value || null;
      draft.nextAdjustments = document.getElementById("f-next-adjustments").value.trim();
      var after = JSON.stringify([draft.title, draft.subtitle, String(draft.estimatedTotalMinutes ?? ""), draft.categoryIds,
        draft.servings, draft.totalCost, draft.status, draft.cookingProgram, draft.lastTried, draft.nextAdjustments]);
      if (before !== after) draftDirty = true;
    }
    return;
  }
  if (key === "tiles") { renderEditTiles(section); return; }
  if (key === "timeline") { renderEditTimeline(section); return; }
  /* Rubriques en liste de lignes : ingrédients, préparation, vigilance, observations */
  var placeholders = {
    ingredients: "2 pilons de poulet.",
    preparation: "Marinade de 30 minutes au réfrigérateur, idéalement.",
    vigilance: "Poulet : 74 °C minimum à cœur.",
    observations: "Note libre, quantité « au feeling »…"
  };
  sectionShell(section.name,
    '<label>Une ligne par élément</label>' +
    '<textarea id="f-list" style="min-height:220px" placeholder="' + esc(placeholders[key] || "") + '">' +
    esc(listToText(draft[key])) + "</textarea>" +
    (key === "ingredients"
      ? '<div class="hint">Groupes facultatifs : écris une ligne « ## Marinade », « ## Riz » ou « ## Légumes » avant les ingrédients concernés ; elle s’affichera en sous-titre. Les quantités libres sont conservées telles quelles.</div>'
      : '<div class="hint">Les quantités libres sont conservées telles quelles, par exemple « au feeling ».</div>'));
  collectCurrentSection = collectList;
  function collectList() {
    var list = textToList(document.getElementById("f-list").value);
    if (JSON.stringify(list) !== JSON.stringify(draft[key])) draftDirty = true;
    draft[key] = list;
  }
  bindGesture(document.getElementById("btn-hub"), "click", function () { collectList(); renderEditHub(draft.id); });
  bindGesture(document.getElementById("btn-done"), "click", function () { collectList(); renderEditHub(draft.id); });
}

/* Tuiles de cuisson : champs distincts, aucune syntaxe technique */
function tileEditorHtml(t) {
  var options = Object.keys(KIND_LABELS).map(function (k) {
    return '<option value="' + k + '"' + (t.kind === k ? " selected" : "") + ">" + KIND_LABELS[k] + "</option>";
  }).join("");
  var knownMode = COOKING_MODES.indexOf(t.mode) >= 0;
  var modeOptions = COOKING_MODES.map(function (mode) {
    return '<option value="' + esc(mode) + '"' + (t.mode === mode ? " selected" : "") + ">" +
      esc(mode) + "</option>";
  }).join("") +
    '<option value="__autre__"' + (knownMode ? "" : " selected") + ">Autre</option>";
  var lines = t.lines.map(function (l) {
    return '<div class="line-row"><span class="grow"><input type="text" class="f-line-label" value="' + esc(l.label) + '" placeholder="Aliment"></span>' +
      '<span class="grow"><input type="text" class="f-line-value" value="' + esc(l.value) + '" placeholder="Durée"></span>' +
      '<button class="small-btn danger f-line-remove" type="button">Retirer</button></div>';
  }).join("");
  return '<div class="edit-tile">' +
    '<div class="row"><div><label>Titre de la tuile</label>' +
    '<input type="text" class="f-tile-title" value="' + esc(t.title) + '" placeholder="Tiroir 1"></div>' +
    '<div><label>Couleur</label><select class="f-tile-kind">' + options + "</select></div></div>" +
    '<div class="row"><div><label>Mode de cuisson</label>' +
    '<select class="f-tile-mode-select" aria-label="Mode de cuisson">' + modeOptions + "</select></div>" +
    '<div><label>Température (°C)</label>' +
    '<input type="text" inputmode="numeric" class="f-tile-temp" value="' + esc(t.temp) + '" placeholder="200"></div></div>' +
    '<div class="row"><div><label>Aliment à cœur (facultatif)</label>' +
    '<input type="text" class="f-tile-core-food" value="' + esc(t.coreFood || "") + '" placeholder="Poulet"></div>' +
    '<div><label>Température à cœur min. (°C, facultatif)</label>' +
    '<input type="text" inputmode="numeric" class="f-tile-core-temp" value="' + esc(t.coreTemp || "") + '" placeholder="74"></div></div>' +
    '<div class="f-tile-mode-custom-wrap' + (knownMode ? " hidden" : "") + '">' +
    '<label>Mode personnalisé</label>' +
    '<input type="text" class="f-tile-mode-custom" value="' + esc(knownMode ? "" : t.mode) +
    '" placeholder="Ex. : Feu moyen"></div>' +
    "<label>Cuissons</label>" + lines +
    '<div class="toolbar"><button class="small-btn f-line-add" type="button">+ Ajouter une cuisson</button>' +
    '<button class="small-btn danger f-tile-remove" type="button">Retirer cette tuile</button></div>' +
    "</div>";
}
function collectTiles(keepEmptyLines) {
  var tiles = [];
  Array.prototype.forEach.call(app.querySelectorAll(".edit-tile"), function (el) {
    var lines = [];
    Array.prototype.forEach.call(el.querySelectorAll(".line-row"), function (row) {
      var label = row.querySelector(".f-line-label").value.trim();
      var value = row.querySelector(".f-line-value").value.trim();
      if (label || value || keepEmptyLines)
        lines.push({ label: label, value: value });
    });
    var modeSelect = el.querySelector(".f-tile-mode-select").value;
    tiles.push({
      id: uid(), kind: el.querySelector(".f-tile-kind").value,
      title: el.querySelector(".f-tile-title").value.trim(),
      mode: modeSelect === "__autre__"
        ? el.querySelector(".f-tile-mode-custom").value.trim()
        : modeSelect,
      temp: el.querySelector(".f-tile-temp").value.trim(),
      coreFood: el.querySelector(".f-tile-core-food").value.trim(),
      coreTemp: el.querySelector(".f-tile-core-temp").value.trim(),
      lines: lines
    });
  });
  return tiles;
}
function renderEditTiles(section) {
  sectionShell(section.name,
    '<p class="hint">Modifier un réglage ne change pas les étapes. Pense à corriger aussi les valeurs et les horaires dans Préparation et Chronologie.</p>' +
    '<div id="tiles">' + draft.tiles.map(tileEditorHtml).join("") + "</div>" +
    '<div class="toolbar"><button class="btn" id="btn-add-tile" type="button">+ Ajouter une tuile</button></div>');
  function redraw(tiles) {
    draft.tiles = tiles;
    draftDirty = true;
    renderEditTiles(section);
  }
  Array.prototype.forEach.call(app.querySelectorAll(".f-tile-remove"), function (btn, idx) {
    bindGesture(btn, "click", function () {
      var tiles = collectTiles(); tiles.splice(idx, 1); redraw(tiles);
    });
  });
  Array.prototype.forEach.call(app.querySelectorAll(".edit-tile"), function (el, tileIdx) {
    var modeSelect = el.querySelector(".f-tile-mode-select");
    var customWrap = el.querySelector(".f-tile-mode-custom-wrap");
    bindGesture(modeSelect, "change", function () {
      if (modeSelect.value === "__autre__") customWrap.classList.remove("hidden");
      else customWrap.classList.add("hidden");
      draftDirty = true;
    });
    bindGesture(el.querySelector(".f-line-add"), "click", function () {
      var tiles = collectTiles();
      tiles[tileIdx].lines.push({ label: "", value: "" });
      redraw(tiles);
    });
    Array.prototype.forEach.call(el.querySelectorAll(".f-line-remove"), function (btn, lineIdx) {
      bindGesture(btn, "click", function () {
        /* V1.1.3 M03 : retirer la ligne visée, numéro affiché,
           avant de filtrer les lignes vides — vider une ligne
           puis la retirer ne supprime plus la suivante. */
        var tiles = collectTiles(true);
        tiles[tileIdx].lines.splice(lineIdx, 1);
        tiles[tileIdx].lines = tiles[tileIdx].lines.filter(
          function (l) { return l.label || l.value; });
        redraw(tiles);
      });
    });
  });
  bindGesture(document.getElementById("btn-add-tile"), "click", function () {
    var tiles = collectTiles();
    tiles.push({ id: uid(), kind: "vert", title: "Poêle", mode: "", temp: "", coreFood: "", coreTemp: "", lines: [] });
    redraw(tiles);
  });
  collectCurrentSection = collect;
  function collect() {
    var tiles = collectTiles();
    if (JSON.stringify(tiles) !== JSON.stringify(draft.tiles)) draftDirty = true;
    draft.tiles = tiles;
  }
  /* W50-01 : le contrôle C10 existant s’exécute aussi à la validation de
     la rubrique — « Valider la rubrique » acceptait 500 °C sans avertissement,
     le contrôle ne tournant qu’à l’enregistrement final depuis le hub.
     Même contrôle, même message, saisie conservée, retour sur la rubrique. */
  function leaveToHub() {
    collect();
    var controls = cookingControlsError(draft.tiles);
    if (controls) {
      window.alert(controls.message);
      renderEditTiles(section);
      return;
    }
    renderEditHub(draft.id);
  }
  bindGesture(document.getElementById("btn-hub"), "click", leaveToHub);
  bindGesture(document.getElementById("btn-done"), "click", leaveToHub);
}

/* Chronologie : champs distincts moment / titre / instructions (W11) */
function stepEditorHtml(s, idx, total) {
  var label = s.title || s.time || ("étape " + (idx + 1));
  return '<div class="edit-step">' +
    '<label>Moment</label><input type="text" class="f-step-time" value="' + esc(s.time) +
    '" placeholder="09 min, 30 à 35 min, ou « Lorsque les champignons sont entièrement cuits »">' +
    '<label>Titre de l’étape</label><input type="text" class="f-step-title" value="' + esc(s.title || "") +
    '" placeholder="Lancer le riz">' +
    '<label>Instructions</label><textarea class="f-step-text" placeholder="Verser l’eau bouillante sur le riz.">' +
    esc(s.text) + "</textarea>" +
    '<div class="step-actions">' +
    '<button class="icon-btn f-step-up" type="button" aria-label="Monter l’étape ' + esc(label) +
    '" title="Monter"' + (idx === 0 ? " disabled" : "") + ">↑</button>" +
    '<button class="icon-btn f-step-down" type="button" aria-label="Descendre l’étape ' + esc(label) +
    '" title="Descendre"' + (idx >= total - 1 ? " disabled" : "") + ">↓</button>" +
    '<button class="icon-btn danger f-step-remove" type="button" aria-label="Retirer l’étape ' +
    esc(label) + '" title="Retirer">×</button></div>' +
    "</div>";
}
function collectSteps() {
  var steps = [];
  Array.prototype.forEach.call(app.querySelectorAll(".edit-step"), function (el) {
    steps.push({
      time: el.querySelector(".f-step-time").value.trim(),
      title: el.querySelector(".f-step-title").value.trim(),
      text: el.querySelector(".f-step-text").value.trim()
    });
  });
  return steps;
}
function renderEditTimeline(section) {
  sectionShell(section.name,
    '<p class="subtitle">Indique dans chaque consigne les quantités, le tiroir ou la poêle, le mode, la température et la durée utiles. ' +
    "Le moment peut être une durée, un intervalle ou une condition.</p>" +
    '<div id="steps">' + draft.timeline.map(function (s, idx) {
      return stepEditorHtml(s, idx, draft.timeline.length);
    }).join("") + "</div>" +
    '<div class="toolbar"><button class="btn" id="btn-add-step" type="button">+ Ajouter une étape</button></div>');
  function redraw(steps) {
    draft.timeline = steps;
    draftDirty = true;
    renderEditTimeline(section);
  }
  Array.prototype.forEach.call(app.querySelectorAll(".edit-step"), function (el, idx) {
    bindGesture(el.querySelector(".f-step-remove"), "click", function () {
      var steps = collectSteps();
      var step = steps[idx];
      if ((step.time || step.title || step.text) &&
          !window.confirm("Retirer cette étape ? Son contenu sera perdu si tu enregistres ensuite."))
        return;
      steps.splice(idx, 1); redraw(steps);
    });
    bindGesture(el.querySelector(".f-step-up"), "click", function () {
      if (idx === 0) return;
      var steps = collectSteps();
      var tmp = steps[idx - 1]; steps[idx - 1] = steps[idx]; steps[idx] = tmp;
      redraw(steps);
    });
    bindGesture(el.querySelector(".f-step-down"), "click", function () {
      var steps = collectSteps();
      if (idx >= steps.length - 1) return;
      var tmp = steps[idx + 1]; steps[idx + 1] = steps[idx]; steps[idx] = tmp;
      redraw(steps);
    });
  });
  bindGesture(document.getElementById("btn-add-step"), "click", function () {
    var steps = collectSteps();
    steps.push({ time: "", title: "", text: "" });
    redraw(steps);
  });
  collectCurrentSection = collect;
  function collect() {
    var steps = collectSteps().filter(function (s) { return s.time || s.title || s.text; });
    if (JSON.stringify(steps) !== JSON.stringify(draft.timeline)) draftDirty = true;
    draft.timeline = steps;
  }
  bindGesture(document.getElementById("btn-hub"), "click", function () { collect(); renderEditHub(draft.id); });
  bindGesture(document.getElementById("btn-done"), "click", function () { collect(); renderEditHub(draft.id); });
}

/* ---------- Service worker et hors connexion (W07) ---------- */
var swStatusGeneration = 0;
function refreshSwStatus() {
  var generation = ++swStatusGeneration;
  function show(value) {
    if (generation !== swStatusGeneration) return;
    swStatus = value;
    // Ne jamais reconstruire les Réglages pour un simple diagnostic asynchrone :
    // préserver le formulaire, le défilement et les gestes déjà engagés.
    var statusEl = document.getElementById("offline-status");
    if (currentTab === "reglages" && state.status !== "corrupt" && statusEl &&
        statusEl.textContent !== value.detail) statusEl.textContent = value.detail;
  }
  show({ state: "inconnu", detail: "Vérification en cours…" });
  if (!("serviceWorker" in navigator)) {
    show({ state: "indisponible", detail: "non disponible sur ce navigateur" });
    return;
  }
  return navigator.serviceWorker.getRegistration().then(function (reg) {
    if (!reg || !reg.active || !navigator.serviceWorker.controller) {
      show({ state: "en-cours", detail: "en préparation, pas encore disponible" });
      return;
    }
    if (!("caches" in window)) {
      show({ state: "indisponible", detail: "cache indisponible sur ce navigateur" });
      return;
    }
    var name = "mes-recettes-air-fryer-" + OFFLINE_CACHE_VERSION;
    return caches.keys().then(function (keys) {
      if (keys.indexOf(name) === -1) return false;
      return caches.open(name).then(function (cache) {
        return Promise.all([".", "index.html", "app.js?v=" + OFFLINE_CACHE_VERSION.slice(1),
          "manifest.webmanifest", "icons/icon-192-v148.png", "icons/icon-512-v148.png",
          "icons/apple-touch-icon-v148.png",
  "visite.html","guide/1.webp",
  "guide/2.webp",
  "guide/3.webp",
  "guide/d0.webp",
  "guide/d1.webp",
  "guide/d2.webp",
  "guide/d3.webp",
  "guide/s10.webp",
  "guide/s2.webp",
  "guide/s3.webp",
  "guide/s5.webp",
  "guide/s6.webp",
  "guide/s7.webp",
  "guide/s9.webp"].map(function (asset) {
          return cache.match(new URL(asset, reg.scope).href);
        })).then(function (matches) { return matches.every(Boolean); });
      });
    }).then(function (ready) {
      show(ready ? { state: "disponible", detail: "disponible" } :
        { state: "en-cours", detail: "cache incomplet — non disponible" });
    });
  }).catch(function () {
    show({ state: "indisponible", detail: "non vérifié (erreur de vérification du cache)" });
  });
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
      .then(refreshSwStatus, refreshSwStatus);
  });
  if (navigator.serviceWorker.addEventListener)
    navigator.serviceWorker.addEventListener("controllerchange", refreshSwStatus);
  if (navigator.serviceWorker.ready)
    navigator.serviceWorker.ready.then(refreshSwStatus);
} else {
  swStatus = { state: "indisponible", detail: "non disponible sur ce navigateur" };
}

/* ---------- Démarrage ---------- */
if (document.addEventListener) {
  document.addEventListener("input", invalidateWriteGesture, true);
  document.addEventListener("change", invalidateWriteGesture, true);
  document.addEventListener("visibilitychange", invalidateWriteGesture);
}
window.addEventListener("pagehide", invalidateWriteGesture);
bindGesture(document.getElementById("write-protection-dismiss"), "click", clearWriteRefusal);
if (state.status === "corrupt") renderRecovery();
else if (guideDemo && state.status==="ok" && findRecipe(SEED.recipes[0].id)) renderRecipe(SEED.recipes[0].id); else renderHome();
if (state.status === "first" || migrationBlocked) {
  withWriteLock(function () {
    // Contrôle de fraîcheur sous verrou : ne jamais écraser une ouverture concurrente.
    if (blockIfNotebookStale()) return false;
    if (migrationBlocked) {
      if (validateData(data).ok) retryMigration();
    } else {
      var saved = saveData(data);
      if (!saved.ok) {
        unsavedChanges = true;
        notice = { type: "err", text: saved.phase === "verify" ?
          "Premier enregistrement incertain : relis le carnet." :
          "Premier enregistrement impossible : " + saved.error.message };
      } else state.status = "ok";
    }
    if (state.status === "corrupt") renderRecovery();
    else if (guideDemo && state.status==="ok" && findRecipe(SEED.recipes[0].id)) renderRecipe(SEED.recipes[0].id); else renderHome();
  });
}
refreshSwStatus();
