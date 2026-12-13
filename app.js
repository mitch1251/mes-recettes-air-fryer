"use strict";
/* MES RECETTES AIR FRYER — V0.1.1 PWA (lot 1)
   Accueil, consultation, création/modification par rubriques,
   tuiles de cuisson personnalisables, chronologie manuelle modifiable,
   enregistrement local, sauvegarde et restauration JSON contrôlée. */

var STORAGE_KEY = "mes-recettes-air-fryer-v1";
var APP_VERSION = "V0.1.1 PWA";

var SEED = {
  format: "mes-recettes-air-fryer",
  version: 1,
  recipes: [
    {
      id: "recette-initiale-poulet-riz",
      title: "Poulet mariné, riz, courgettes et champignons forestiers",
      subtitle: "Recette testée — tiroir 1, tiroir 2 et poêle",
      preparation: [
        "2 pilons de poulet.",
        "1 cuillère à soupe d’huile d’olive.",
        "1 cuillère à café de paprika.",
        "½ cuillère à café d’ail en poudre.",
        "Herbes de Provence, sel et poivre.",
        "Marinade de 30 minutes au réfrigérateur, idéalement.",
        "Riz et eau selon mes proportions habituelles, sans grammage imposé.",
        "Rincer le riz.",
        "Couper les courgettes en demi-rondelles de 1,5 à 2 cm et les assaisonner avec de l’huile d’olive, du sel et du poivre.",
        "Champignons forestiers congelés crus."
      ],
      tiles: [
        {
          id: "t1", kind: "beige", title: "Tiroir 1", mode: "AIR FRY", temp: "200",
          lines: [
            { label: "Poulet", value: "environ 25 min" },
            { label: "Courgettes", value: "12 min" }
          ]
        },
        {
          id: "t2", kind: "bleu", title: "Tiroir 2", mode: "AIR FRY", temp: "240",
          lines: [
            { label: "Préchauffage", value: "5 min" },
            { label: "Riz", value: "16 min" }
          ]
        },
        {
          id: "t3", kind: "vert", title: "Poêle", mode: "Feu moyen", temp: "",
          lines: [
            { label: "Champignons", value: "20 à 30 min" },
            { label: "Ail et persil", value: "facultatifs" }
          ]
        }
      ],
      timeline: [
        { time: "00 min", text: "Lancer les pilons et commencer la cuisson des champignons à la poêle." },
        { time: "04 min", text: "Préchauffer le tiroir 2 et faire bouillir l’eau dans la bouilloire." },
        { time: "09 min", text: "Verser l’eau bouillante sur le riz, couvrir le bol d’aluminium bien fixé et lancer la cuisson." },
        { time: "13 min", text: "Retourner les pilons et ajouter les courgettes." },
        { time: "25 min", text: "Arrêter la cuisson du riz et le laisser reposer couvert pendant 5 minutes. Contrôler le poulet avec la sonde." },
        { time: "Assemblage", text: "Lorsque le poulet et les champignons sont entièrement cuits, réunir les champignons, le poulet et les courgettes dans le tiroir 1. Terminer à 180 °C pendant 3 à 5 minutes." },
        { time: "30 à 35 min", text: "Servir lorsque toutes les cuissons sont terminées." }
      ],
      vigilance: [
        "Poulet : 74 °C minimum à cœur, sonde sans toucher l’os. Prolonger la cuisson si nécessaire.",
        "Riz : bol résistant à 240 °C, aluminium correctement fixé et sans contact avec la résistance.",
        "Champignons sauvages : uniquement des espèces comestibles identifiées avec certitude, cuites séparément selon les exigences de chaque espèce avant assemblage.",
        "Durée totale indicative, hors marinade et préparation."
      ]
    }
  ]
};

/* ---------- Stockage local ---------- */
function loadData() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) { saveData(SEED); return clone(SEED); }
    var data = JSON.parse(raw);
    var check = validateData(data);
    if (!check.ok) { saveData(SEED); return clone(SEED); }
    return data;
  } catch (e) {
    return clone(SEED);
  }
}
function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
function uid() { return "r" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

/* ---------- Validation (restauration JSON contrôlée) ---------- */
function validateData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data))
    return { ok: false, error: "Le fichier ne contient pas un objet valide." };
  if (data.format !== "mes-recettes-air-fryer")
    return { ok: false, error: "Ce fichier n’est pas une sauvegarde MES RECETTES AIR FRYER." };
  if (!Array.isArray(data.recipes))
    return { ok: false, error: "La liste des recettes est absente ou invalide." };
  for (var i = 0; i < data.recipes.length; i++) {
    var r = data.recipes[i];
    if (!r || typeof r !== "object" || typeof r.title !== "string" || !r.title.trim())
      return { ok: false, error: "Recette n°" + (i + 1) + " invalide : titre manquant." };
    if (!Array.isArray(r.preparation) || !Array.isArray(r.tiles) ||
        !Array.isArray(r.timeline) || !Array.isArray(r.vigilance))
      return { ok: false, error: "Recette « " + r.title + " » invalide : rubriques manquantes." };
    for (var j = 0; j < r.tiles.length; j++) {
      var t = r.tiles[j];
      if (!t || typeof t.title !== "string" || !Array.isArray(t.lines))
        return { ok: false, error: "Recette « " + r.title + " » invalide : tuile de cuisson incorrecte." };
    }
    for (var k = 0; k < r.timeline.length; k++) {
      var s = r.timeline[k];
      if (!s || typeof s.time !== "string" || typeof s.text !== "string")
        return { ok: false, error: "Recette « " + r.title + " » invalide : étape de chronologie incorrecte." };
    }
  }
  return { ok: true };
}
function normalizeRecipe(r) {
  return {
    id: typeof r.id === "string" && r.id ? r.id : uid(),
    title: r.title.trim(),
    subtitle: typeof r.subtitle === "string" ? r.subtitle : "",
    preparation: r.preparation.filter(function (x) { return typeof x === "string"; }),
    tiles: r.tiles.map(function (t) {
      return {
        id: typeof t.id === "string" && t.id ? t.id : uid(),
        kind: ["beige", "bleu", "vert", "rose"].indexOf(t.kind) >= 0 ? t.kind : "beige",
        title: t.title,
        mode: typeof t.mode === "string" ? t.mode : "",
        temp: typeof t.temp === "string" ? t.temp : (typeof t.temp === "number" ? String(t.temp) : ""),
        lines: t.lines.filter(function (l) { return l && typeof l.label === "string"; })
          .map(function (l) { return { label: l.label, value: typeof l.value === "string" ? l.value : "" }; })
      };
    }),
    timeline: r.timeline.map(function (s) { return { time: s.time, text: s.text }; }),
    vigilance: r.vigilance.filter(function (x) { return typeof x === "string"; })
  };
}

/* ---------- Affichage ---------- */
var app = document.getElementById("app");
var data = loadData();
var notice = null; /* {type:'ok'|'err', text} */

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function noticeHtml() {
  if (!notice) return "";
  var n = notice; notice = null;
  return '<div class="notice ' + n.type + '">' + esc(n.text) + "</div>";
}

function renderHome() {
  var html = "<h1>MES RECETTES<br>AIR FRYER</h1>" +
    '<p class="subtitle">Mon carnet personnel de recettes</p>' + noticeHtml();
  if (!data.recipes.length) {
    html += '<div class="card">Aucune recette pour le moment.<br>Crée ta première recette avec le bouton ci-dessous.</div>';
  }
  data.recipes.forEach(function (r) {
    html += '<button class="card recipe-card" data-open="' + esc(r.id) + '">' +
      '<div class="title">' + esc(r.title) + "</div>";
    if (r.subtitle) html += '<div class="meta">' + esc(r.subtitle) + "</div>";
    html += '<div class="chips">';
    r.tiles.forEach(function (t) {
      html += '<span class="chip ' + esc(t.kind) + '">' + esc(t.title) +
        (t.temp ? " · " + esc(t.temp) + " °C" : "") + "</span>";
    });
    html += "</div></button>";
  });
  html += "<h2>Sauvegarde</h2>" +
    '<div class="card"><p style="margin-top:0">Tes recettes sont enregistrées sur cet appareil. ' +
    "Exporte régulièrement une sauvegarde JSON pour pouvoir les restaurer.</p>" +
    '<div class="toolbar">' +
    '<button class="btn" id="btn-export">Exporter la sauvegarde JSON</button>' +
    '<button class="btn" id="btn-import">Restaurer une sauvegarde</button>' +
    '<input type="file" id="file-import" accept=".json,application/json" class="hidden">' +
    "</div></div>" +
    "<footer>MES RECETTES AIR FRYER — " + APP_VERSION + "</footer>" +
    '<button class="fab" id="btn-new">+ Nouvelle recette</button>';
  app.innerHTML = html;
  window.scrollTo(0, 0);

  Array.prototype.forEach.call(app.querySelectorAll("[data-open]"), function (el) {
    el.addEventListener("click", function () { renderRecipe(el.getAttribute("data-open")); });
  });
  document.getElementById("btn-new").addEventListener("click", function () { renderEdit(null); });
  document.getElementById("btn-export").addEventListener("click", exportJson);
  var fileInput = document.getElementById("file-import");
  document.getElementById("btn-import").addEventListener("click", function () { fileInput.click(); });
  fileInput.addEventListener("change", function () {
    if (fileInput.files && fileInput.files[0]) importJson(fileInput.files[0]);
    fileInput.value = "";
  });
}

function findRecipe(id) {
  for (var i = 0; i < data.recipes.length; i++)
    if (data.recipes[i].id === id) return data.recipes[i];
  return null;
}

function renderRecipe(id) {
  var r = findRecipe(id);
  if (!r) { renderHome(); return; }
  var html = '<button class="back" id="btn-back">‹ Recettes</button>' + noticeHtml() +
    "<h1>" + esc(r.title) + "</h1>";
  if (r.subtitle) html += '<p class="subtitle">' + esc(r.subtitle) + "</p>";

  if (r.preparation.length) {
    html += "<h2>Préparation</h2><div class=\"card\"><ul class=\"plain\">";
    r.preparation.forEach(function (p) { html += "<li>" + esc(p) + "</li>"; });
    html += "</ul></div>";
  }

  if (r.tiles.length) {
    html += "<h2>Réglages</h2>";
    r.tiles.forEach(function (t) {
      html += '<section class="tile ' + esc(t.kind) + '">' +
        '<div class="tile-title">' + esc(t.title) + "</div>";
      if (t.mode) html += '<div class="mode">' + esc(t.mode) + "</div>";
      if (t.temp) html += '<div class="temp">' + esc(t.temp) + "<small> °C</small></div>";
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
      html += '<div class="card step"><div class="when">' + esc(s.time) +
        '</div><div class="what">' + esc(s.text) + "</div></div>";
    });
  }

  if (r.vigilance.length) {
    html += "<h2>Points de vigilance</h2><div class=\"card\"><ul class=\"plain\">";
    r.vigilance.forEach(function (v) { html += "<li>" + esc(v) + "</li>"; });
    html += "</ul></div>";
  }

  html += '<div class="toolbar">' +
    '<button class="btn primary" id="btn-edit">Modifier la recette</button>' +
    '<button class="btn danger" id="btn-delete">Supprimer</button></div>' +
    "<footer>MES RECETTES AIR FRYER — " + APP_VERSION + "</footer>";
  app.innerHTML = html;
  window.scrollTo(0, 0);
  document.getElementById("btn-back").addEventListener("click", renderHome);
  document.getElementById("btn-edit").addEventListener("click", function () { renderEdit(r.id); });
  document.getElementById("btn-delete").addEventListener("click", function () {
    if (window.confirm("Supprimer définitivement « " + r.title + " » ?")) {
      data.recipes = data.recipes.filter(function (x) { return x.id !== r.id; });
      saveData(data);
      notice = { type: "ok", text: "Recette supprimée." };
      renderHome();
    }
  });
}

/* ---------- Création / modification par rubriques ---------- */
function linesToText(lines) {
  return lines.map(function (l) { return l.label + (l.value ? " | " + l.value : ""); }).join("\n");
}
function textToLines(text) {
  return text.split("\n").map(function (row) { return row.trim(); })
    .filter(Boolean)
    .map(function (row) {
      var parts = row.split("|");
      return { label: parts[0].trim(), value: parts.slice(1).join("|").trim() };
    });
}
function timelineToText(timeline) {
  return timeline.map(function (s) { return s.time + " | " + s.text; }).join("\n");
}
function textToTimeline(text) {
  return text.split("\n").map(function (row) { return row.trim(); })
    .filter(Boolean)
    .map(function (row) {
      var idx = row.indexOf("|");
      if (idx < 0) return { time: "", text: row };
      return { time: row.slice(0, idx).trim(), text: row.slice(idx + 1).trim() };
    });
}
function listToText(list) { return list.join("\n"); }
function textToList(text) {
  return text.split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
}

var KIND_LABELS = { beige: "Beige pastel (tiroir 1)", bleu: "Bleu pastel (tiroir 2)", vert: "Vert pastel (poêle)", rose: "Rose pastel" };

function tileEditorHtml(t, i) {
  var options = Object.keys(KIND_LABELS).map(function (k) {
    return '<option value="' + k + '"' + (t.kind === k ? " selected" : "") + ">" + KIND_LABELS[k] + "</option>";
  }).join("");
  return '<div class="edit-tile" data-tile="' + i + '">' +
    '<div class="row"><div><label>Titre de la tuile</label>' +
    '<input type="text" class="f-tile-title" value="' + esc(t.title) + '" placeholder="Tiroir 1"></div>' +
    '<div><label>Couleur</label><select class="f-tile-kind">' + options + "</select></div></div>" +
    '<div class="row"><div><label>Mode</label>' +
    '<input type="text" class="f-tile-mode" value="' + esc(t.mode) + '" placeholder="AIR FRY"></div>' +
    '<div><label>Température (°C)</label>' +
    '<input type="text" inputmode="numeric" class="f-tile-temp" value="' + esc(t.temp) + '" placeholder="200"></div></div>' +
    "<label>Cuissons — une par ligne : aliment | durée</label>" +
    '<textarea class="f-tile-lines" placeholder="Poulet | environ 25 min">' + esc(linesToText(t.lines)) + "</textarea>" +
    '<div class="toolbar"><button class="btn danger f-tile-remove" type="button">Retirer cette tuile</button></div>' +
    "</div>";
}

function renderEdit(id) {
  var existing = id ? findRecipe(id) : null;
  var r = existing ? clone(existing) : {
    id: uid(), title: "", subtitle: "", preparation: [],
    tiles: [
      { id: uid(), kind: "beige", title: "Tiroir 1", mode: "AIR FRY", temp: "", lines: [] },
      { id: uid(), kind: "bleu", title: "Tiroir 2", mode: "AIR FRY", temp: "", lines: [] }
    ],
    timeline: [], vigilance: []
  };

  var html = '<button class="back" id="btn-back">‹ Annuler</button>' +
    "<h1>" + (existing ? "Modifier la recette" : "Nouvelle recette") + "</h1>" + noticeHtml() +
    '<label>Titre</label><input type="text" id="f-title" value="' + esc(r.title) + '" placeholder="Nom de la recette">' +
    '<label>Sous-titre (facultatif)</label><input type="text" id="f-subtitle" value="' + esc(r.subtitle) + '">' +
    "<h2>Préparation</h2>" +
    '<label>Une ligne par ingrédient ou par action</label>' +
    '<textarea id="f-preparation" placeholder="2 pilons de poulet.">' + esc(listToText(r.preparation)) + "</textarea>" +
    "<h2>Tuiles de cuisson</h2><div id=\"tiles\">" +
    r.tiles.map(tileEditorHtml).join("") + "</div>" +
    '<div class="toolbar"><button class="btn" id="btn-add-tile" type="button">+ Ajouter une tuile</button></div>' +
    "<h2>Chronologie</h2>" +
    '<label>Une étape par ligne : moment | description</label>' +
    '<textarea id="f-timeline" placeholder="00 min | Lancer les pilons.">' + esc(timelineToText(r.timeline)) + "</textarea>" +
    '<div class="hint">Chaque ligne devient une grande carte, dans l’ordre indiqué.</div>' +
    "<h2>Points de vigilance</h2>" +
    '<label>Un point par ligne</label>' +
    '<textarea id="f-vigilance">' + esc(listToText(r.vigilance)) + "</textarea>" +
    '<div class="toolbar">' +
    '<button class="btn primary" id="btn-save">Enregistrer</button>' +
    '<button class="btn" id="btn-cancel">Annuler</button></div>' +
    "<footer>MES RECETTES AIR FRYER — " + APP_VERSION + "</footer>";
  app.innerHTML = html;
  window.scrollTo(0, 0);

  function collectTiles() {
    var tiles = [];
    Array.prototype.forEach.call(app.querySelectorAll(".edit-tile"), function (el) {
      tiles.push({
        id: uid(),
        kind: el.querySelector(".f-tile-kind").value,
        title: el.querySelector(".f-tile-title").value.trim(),
        mode: el.querySelector(".f-tile-mode").value.trim(),
        temp: el.querySelector(".f-tile-temp").value.trim(),
        lines: textToLines(el.querySelector(".f-tile-lines").value)
      });
    });
    return tiles;
  }
  function redrawTiles(tiles) {
    document.getElementById("tiles").innerHTML = tiles.map(tileEditorHtml).join("");
    bindTileButtons();
  }
  function bindTileButtons() {
    Array.prototype.forEach.call(app.querySelectorAll(".f-tile-remove"), function (btn) {
      btn.addEventListener("click", function () {
        var tiles = collectTiles();
        var idx = Array.prototype.indexOf.call(app.querySelectorAll(".f-tile-remove"), btn);
        tiles.splice(idx, 1);
        redrawTiles(tiles);
      });
    });
  }
  bindTileButtons();
  document.getElementById("btn-add-tile").addEventListener("click", function () {
    var tiles = collectTiles();
    tiles.push({ id: uid(), kind: "vert", title: "Poêle", mode: "", temp: "", lines: [] });
    redrawTiles(tiles);
  });

  function cancel() { if (existing) renderRecipe(existing.id); else renderHome(); }
  document.getElementById("btn-back").addEventListener("click", cancel);
  document.getElementById("btn-cancel").addEventListener("click", cancel);
  document.getElementById("btn-save").addEventListener("click", function () {
    var title = document.getElementById("f-title").value.trim();
    if (!title) {
      window.alert("Le titre de la recette est obligatoire.");
      document.getElementById("f-title").focus();
      return;
    }
    var recipe = normalizeRecipe({
      id: r.id, title: title,
      subtitle: document.getElementById("f-subtitle").value.trim(),
      preparation: textToList(document.getElementById("f-preparation").value),
      tiles: collectTiles().filter(function (t) { return t.title; }),
      timeline: textToTimeline(document.getElementById("f-timeline").value),
      vigilance: textToList(document.getElementById("f-vigilance").value)
    });
    var found = false;
    data.recipes = data.recipes.map(function (x) {
      if (x.id === recipe.id) { found = true; return recipe; }
      return x;
    });
    if (!found) data.recipes.push(recipe);
    saveData(data);
    notice = { type: "ok", text: "Recette enregistrée sur cet appareil." };
    renderRecipe(recipe.id);
  });
}

/* ---------- Sauvegarde / restauration JSON ---------- */
function exportJson() {
  var payload = JSON.stringify(
    { format: "mes-recettes-air-fryer", version: 1, exportedAt: new Date().toISOString(), recipes: data.recipes },
    null, 2
  );
  var blob = new Blob([payload], { type: "application/json" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  var stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = "mes-recettes-air-fryer-sauvegarde-" + stamp + ".json";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  notice = { type: "ok", text: "Sauvegarde JSON exportée (" + data.recipes.length + " recette(s))." };
  renderHome();
}

function importJson(file) {
  var reader = new FileReader();
  reader.onload = function () {
    var parsed;
    try {
      parsed = JSON.parse(String(reader.result));
    } catch (e) {
      notice = { type: "err", text: "Fichier refusé : ce n’est pas un JSON valide. Tes recettes actuelles sont inchangées." };
      renderHome();
      return;
    }
    var check = validateData(parsed);
    if (!check.ok) {
      notice = { type: "err", text: "Fichier refusé : " + check.error + " Tes recettes actuelles sont inchangées." };
      renderHome();
      return;
    }
    var incoming = parsed.recipes.map(normalizeRecipe);
    if (!window.confirm("Restaurer cette sauvegarde (" + incoming.length +
        " recette(s)) ? Elle remplacera les " + data.recipes.length + " recette(s) actuelles.")) {
      notice = { type: "ok", text: "Restauration annulée, rien n’a changé." };
      renderHome();
      return;
    }
    data = { format: "mes-recettes-air-fryer", version: 1, recipes: incoming };
    saveData(data);
    notice = { type: "ok", text: "Sauvegarde restaurée : " + incoming.length + " recette(s)." };
    renderHome();
  };
  reader.onerror = function () {
    notice = { type: "err", text: "Impossible de lire ce fichier. Tes recettes actuelles sont inchangées." };
    renderHome();
  };
  reader.readAsText(file);
}

/* ---------- Démarrage + service worker (hors connexion) ---------- */
renderHome();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () { /* hors connexion indisponible, l’app reste utilisable */ });
  });
}
