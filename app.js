const STORAGE_KEY = "training-log.entries.v1";
const SETTINGS_KEY = "training-log.settings.v1";

const exercises = [
  {
    id: "bench-press",
    type: "strength",
    name: "Press banca",
    summary: "Empuje horizontal para pecho, hombro anterior y triceps.",
    description: "Mantén escapulas estables, pies firmes y una bajada controlada. Ajusta el rango si el hombro protesta.",
    videoQuery: "press banca tecnica correcta",
    steps: [
      "Coloca los ojos bajo la barra y fija las escapulas contra el banco.",
      "Baja la barra hacia la zona media del pecho con codos controlados.",
      "Empuja sin perder la posicion de hombros ni despegar los pies."
    ],
    art: "press"
  },
  {
    id: "squat",
    type: "strength",
    name: "Sentadilla",
    summary: "Patron dominante de pierna para fuerza general.",
    description: "Busca una profundidad que puedas controlar con tronco estable y rodillas siguiendo la linea de los pies.",
    videoQuery: "sentadilla tecnica correcta gimnasio",
    steps: [
      "Apoya la barra con una posicion comoda y activa el abdomen.",
      "Desciende llevando rodillas y cadera de forma coordinada.",
      "Sube empujando el suelo y manteniendo el torso firme."
    ],
    art: "squat"
  },
  {
    id: "row",
    type: "strength",
    name: "Remo con mancuerna",
    summary: "Tiron para espalda, dorsal y control escapular.",
    description: "Evita girar el tronco. Lleva el codo hacia atras y nota la escapula moverse sin dolor.",
    videoQuery: "remo con mancuerna tecnica",
    steps: [
      "Apoya una mano y una rodilla en el banco con espalda larga.",
      "Tira de la mancuerna hacia la cadera, no hacia el cuello.",
      "Baja lento hasta estirar sin perder la posicion."
    ],
    art: "row"
  },
  {
    id: "external-rotation",
    type: "rehab",
    name: "Rotacion externa con banda",
    summary: "Rehabilitacion de manguito rotador con baja carga.",
    description: "Debe sentirse controlado y tolerable. Si aparece dolor claro, reduce tension o rango y consulta a tu profesional.",
    videoQuery: "rotacion externa banda hombro rehabilitacion",
    steps: [
      "Mantén el codo pegado al cuerpo, idealmente con una toalla pequeña.",
      "Gira el antebrazo hacia fuera sin arquear la espalda.",
      "Vuelve lento y registra si hubo molestia o dolor."
    ],
    art: "rotation"
  },
  {
    id: "wall-slide",
    type: "rehab",
    name: "Wall slide",
    summary: "Movilidad y control de hombro contra pared.",
    description: "Prioriza rango limpio: costillas abajo, cuello relajado y movimiento sin pinzamiento.",
    videoQuery: "wall slide hombro rehabilitacion tecnica",
    steps: [
      "Apoya antebrazos en la pared con respiracion tranquila.",
      "Desliza hacia arriba manteniendo control de escapulas.",
      "Baja despacio y anota cualquier sensacion rara."
    ],
    art: "wall"
  },
  {
    id: "bike",
    type: "cardio",
    name: "Bicicleta estatica",
    summary: "Cardio medible y amable con articulaciones.",
    description: "Usa una intensidad sostenible. Para una sesion semanal, empieza por una zona conversacional y progresa poco a poco.",
    videoQuery: "bicicleta estatica postura correcta",
    steps: [
      "Ajusta sillin para que la rodilla no quede bloqueada abajo.",
      "Mantén hombros relajados y cadencia estable.",
      "Registra minutos e intensidad al terminar."
    ],
    art: "bike"
  }
];

const icons = {
  activity: '<svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 8-6-16-3 8H2"/></svg>',
  history: '<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v6h6"/><path d="M12 7v5l3 2"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-7"/><path d="M18 7h1v1"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14"/><path d="M5 12h14"/></svg>',
  play: '<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z"/></svg>',
  save: '<svg viewBox="0 0 24 24"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 2h6v4H9z"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>',
  external: '<svg viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
  settings: '<svg viewBox="0 0 24 24"><path d="M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1A2 2 0 1 1 4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.3 7A2 2 0 1 1 7.1 4.2l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 .9-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1z"/></svg>',
  upload: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5"/><path d="M12 3v12"/></svg>',
  x: '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>'
};

const typeLabels = {
  strength: "Fuerza",
  rehab: "Rehab",
  cardio: "Cardio"
};

let entries = loadEntries();
let settings = loadSettings();
let currentType = "strength";
let selectedPain = 0;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function init() {
  $$(".icon").forEach((node) => {
    node.innerHTML = icons[node.dataset.icon] || "";
  });

  $("#todayLabel").textContent = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(new Date());

  bindEvents();
  populateExerciseSelect();
  renderLibrary();
  renderSettings();
  renderAll();
  registerServiceWorker();
}

function bindEvents() {
  $$(".nav-tab").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
  });

  $$("[data-view-link]").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.viewLink));
  });

  $$(".segment").forEach((button) => {
    button.addEventListener("click", () => setType(button.dataset.type));
  });

  $$(".pain-button").forEach((button) => {
    button.addEventListener("click", () => {
      selectedPain = Number(button.dataset.pain);
      $$(".pain-button").forEach((item) => item.classList.toggle("selected", item === button));
    });
  });

  $("#logForm").addEventListener("submit", saveEntry);
  $("#clearFormButton").addEventListener("click", resetForm);
  $("#guideFromForm").addEventListener("click", () => openGuide($("#exerciseSelect").value));
  $("#quickLogButton").addEventListener("click", () => {
    switchView("dashboard");
    $("#exerciseSelect").focus();
  });
  $("#historyFilter").addEventListener("change", renderHistory);
  $("#exportButton").addEventListener("click", exportEntries);
  $("#sheetForm").addEventListener("submit", saveSettings);
  $("#syncSheetButton").addEventListener("click", syncAllEntries);
  $("#closeGuide").addEventListener("click", () => $("#guideDialog").close());
  $("#videoButton").addEventListener("click", openVideoSearch);
}

function switchView(view) {
  $$(".nav-tab").forEach((tab) => tab.classList.toggle("active", tab.dataset.view === view));
  $$(".view").forEach((panel) => panel.classList.remove("active"));
  $(`#${view}View`).classList.add("active");
}

function setType(type) {
  currentType = type;
  $$(".segment").forEach((button) => button.classList.toggle("active", button.dataset.type === type));
  $("#strengthFields").classList.toggle("hidden", type === "cardio");
  $("#cardioFields").classList.toggle("hidden", type !== "cardio");
  $("#painFields").classList.toggle("hidden", type !== "rehab");
  populateExerciseSelect();
}

function populateExerciseSelect() {
  const select = $("#exerciseSelect");
  const options = exercises.filter((exercise) => exercise.type === currentType);
  select.innerHTML = options.map((exercise) => `<option value="${exercise.id}">${exercise.name}</option>`).join("");
}

function saveEntry(event) {
  event.preventDefault();
  const exercise = getExercise($("#exerciseSelect").value);
  const entry = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    type: currentType,
    exerciseId: exercise.id,
    exerciseName: exercise.name,
    createdAt: new Date().toISOString(),
    notes: $("#notesInput").value.trim()
  };

  if (currentType === "cardio") {
    entry.minutes = Number($("#minutesInput").value);
    entry.intensity = $("#intensityInput").value;
  } else {
    entry.sets = Number($("#setsInput").value);
    entry.reps = Number($("#repsInput").value);
    entry.load = Number($("#loadInput").value);
    entry.volume = entry.sets * entry.reps * entry.load;
  }

  if (currentType === "rehab") {
    entry.pain = selectedPain;
  }

  entries = [entry, ...entries];
  persistEntries();
  renderAll();
  resetForm(false);
  showToast("Registro guardado");
  syncEntry(entry);
}

function resetForm(clearNotes = true) {
  $("#setsInput").value = 3;
  $("#repsInput").value = 8;
  $("#loadInput").value = 20;
  $("#minutesInput").value = 25;
  $("#intensityInput").value = "Media";
  if (clearNotes) $("#notesInput").value = "";
  selectedPain = 0;
  $$(".pain-button").forEach((button) => button.classList.toggle("selected", button.dataset.pain === "0"));
}

function renderAll() {
  renderMetrics();
  renderLastEntry();
  renderHistory();
  renderCharts();
}

function renderMetrics() {
  const weekStart = startOfWeek(new Date());
  const weekEntries = entries.filter((entry) => new Date(entry.createdAt) >= weekStart);
  const volume = weekEntries.reduce((sum, entry) => sum + (entry.volume || 0), 0);
  const cardioMinutes = weekEntries.reduce((sum, entry) => sum + (entry.minutes || 0), 0);
  const lastRehab = entries.find((entry) => entry.type === "rehab" && entry.pain !== undefined);

  $("#totalVolume").textContent = `${formatNumber(volume)} kg`;
  $("#cardioMinutes").textContent = `${cardioMinutes} min`;
  $("#painScore").textContent = lastRehab ? painLabel(lastRehab.pain) : "Sin datos";
  $("#weekSessions").textContent = `${weekEntries.length} ${weekEntries.length === 1 ? "sesion" : "sesiones"}`;
  $("#weekSummary").textContent = weekEntries.length
    ? `${formatNumber(volume)} kg acumulados y ${cardioMinutes} min de cardio esta semana.`
    : "Registra tu primer entrenamiento para ver el progreso.";
}

function renderLastEntry() {
  const target = $("#lastEntry");
  if (!entries.length) {
    target.className = "empty-state";
    target.innerHTML = `${icons.clipboard}<p>Aun no hay registros guardados.</p>`;
    return;
  }

  target.className = "entry-card";
  target.innerHTML = entryMarkup(entries[0], true);
}

function renderHistory() {
  const filter = $("#historyFilter").value;
  const list = $("#historyList");
  const visibleEntries = filter === "all" ? entries : entries.filter((entry) => entry.type === filter);

  if (!visibleEntries.length) {
    list.innerHTML = '<div class="empty-state"><p>No hay registros para este filtro.</p></div>';
    return;
  }

  list.innerHTML = visibleEntries
    .map((entry) => `
      <article class="timeline-item">
        <div>${entryMarkup(entry, false)}</div>
        <button class="ghost-button icon-only delete-button" data-delete="${entry.id}" type="button" aria-label="Eliminar registro">
          ${icons.trash}
        </button>
      </article>
    `)
    .join("");

  $$("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => deleteEntry(button.dataset.delete));
  });
}

function renderCharts() {
  renderBarChart("#volumeChart", entries.filter((entry) => entry.volume).slice(0, 8).reverse(), "volume", "kg");
  renderBarChart("#cardioChart", entries.filter((entry) => entry.minutes).slice(0, 8).reverse(), "minutes", "min");
  renderBarChart("#painChart", entries.filter((entry) => entry.type === "rehab").slice(0, 8).reverse(), "pain", "");
}

function renderBarChart(selector, data, key, unit) {
  const chart = $(selector);
  if (!chart) return;
  if (!data.length) {
    chart.innerHTML = '<div class="empty-chart">Aun no hay datos suficientes.</div>';
    return;
  }

  const max = Math.max(...data.map((entry) => Number(entry[key]) || 0), 1);
  chart.innerHTML = data
    .map((entry) => {
      const value = Number(entry[key]) || 0;
      const height = Math.max(8, Math.round((value / max) * 100));
      const label = key === "pain" ? painLabel(value) : `${formatNumber(value)} ${unit}`.trim();
      return `
        <div class="bar-item">
          <div class="bar-track">
            <div class="bar-fill ${entry.type}" style="height:${height}%"></div>
          </div>
          <strong>${label}</strong>
          <span>${shortDate(entry.createdAt)}</span>
        </div>
      `;
    })
    .join("");
}

function entryMarkup(entry, includeNotes) {
  const stats = entry.type === "cardio"
    ? [`${entry.minutes} min`, entry.intensity]
    : [`${entry.sets} series`, `${entry.reps} reps`, `${entry.load} kg`, `${formatNumber(entry.volume)} kg total`];

  if (entry.type === "rehab") stats.push(painLabel(entry.pain));

  return `
    <div class="entry-top">
      <div>
        <span class="entry-type">${typeLabels[entry.type]}</span>
        <h3 class="entry-title">${entry.exerciseName}</h3>
      </div>
      <span class="entry-date">${formatDate(entry.createdAt)}</span>
    </div>
    <div class="entry-stats">${stats.map((stat) => `<span class="chip">${stat}</span>`).join("")}</div>
    ${entry.notes && includeNotes ? `<p>${escapeHtml(entry.notes)}</p>` : entry.notes ? `<p>${escapeHtml(entry.notes)}</p>` : ""}
  `;
}

function renderLibrary() {
  $("#exerciseLibrary").innerHTML = exercises
    .map((exercise) => `
      <article class="exercise-card">
        <div class="exercise-visual">${artMarkup(exercise.art)}</div>
        <div class="exercise-body">
          <div>
            <span class="entry-type">${typeLabels[exercise.type]}</span>
            <h3 class="entry-title">${exercise.name}</h3>
          </div>
          <p>${exercise.summary}</p>
          <button class="ghost-button" data-guide="${exercise.id}" type="button">
            ${icons.play}
            Ver guia
          </button>
        </div>
      </article>
    `)
    .join("");

  $$("[data-guide]").forEach((button) => {
    button.addEventListener("click", () => openGuide(button.dataset.guide));
  });
}

function openGuide(exerciseId) {
  const exercise = getExercise(exerciseId);
  $("#guideType").textContent = typeLabels[exercise.type];
  $("#guideTitle").textContent = exercise.name;
  $("#guideDescription").textContent = exercise.description;
  $("#guideSteps").innerHTML = exercise.steps.map((step) => `<li>${step}</li>`).join("");
  $("#guideArt").innerHTML = artMarkup(exercise.art);
  $("#videoButton").dataset.query = exercise.videoQuery;
  $("#guideDialog").showModal();
}

function openVideoSearch() {
  const query = encodeURIComponent($("#videoButton").dataset.query || "tecnica ejercicio gimnasio");
  window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank", "noopener,noreferrer");
}

function deleteEntry(id) {
  entries = entries.filter((entry) => entry.id !== id);
  persistEntries();
  renderAll();
  showToast("Registro eliminado");
}

function saveSettings(event) {
  event.preventDefault();
  settings.sheetUrl = $("#sheetUrlInput").value.trim();
  persistSettings();
  renderSettings();
  showToast(settings.sheetUrl ? "URL de Sheets guardada" : "URL eliminada");
}

function renderSettings() {
  if (!$("#sheetUrlInput")) return;
  $("#sheetUrlInput").value = settings.sheetUrl || "";
  $("#sheetStatus").textContent = settings.sheetUrl
    ? "Sincronizacion activa. Los nuevos registros se enviaran a Google Sheets."
    : "Sin URL configurada. La app guarda primero en este dispositivo.";
}

async function syncAllEntries() {
  if (!settings.sheetUrl) {
    showToast("Pega primero la URL de Apps Script");
    return;
  }

  for (const entry of entries.slice().reverse()) {
    await syncEntry(entry, false);
  }
  showToast("Sincronizacion enviada");
}

async function syncEntry(entry, notify = true) {
  if (!settings.sheetUrl) return;
  try {
    await fetch(settings.sheetUrl, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(toSheetRow(entry))
    });
    if (notify) showToast("Registro enviado a Sheets");
  } catch {
    if (notify) showToast("No se pudo sincronizar con Sheets");
  }
}

function toSheetRow(entry) {
  return {
    id: entry.id,
    fecha: entry.createdAt,
    tipo: typeLabels[entry.type],
    ejercicio: entry.exerciseName,
    series: entry.sets || "",
    reps: entry.reps || "",
    cargaKg: entry.load || "",
    volumen: entry.volume || "",
    minutos: entry.minutes || "",
    intensidad: entry.intensity || "",
    dolor: entry.pain !== undefined ? painLabel(entry.pain) : "",
    dolorValor: entry.pain !== undefined ? Number(entry.pain) : "",
    notas: entry.notes || ""
  };
}

function exportEntries() {
  const headers = ["fecha", "tipo", "ejercicio", "series", "reps", "carga_kg", "volumen", "minutos", "intensidad", "dolor", "notas"];
  const rows = entries.map((entry) => [
    entry.createdAt,
    typeLabels[entry.type],
    entry.exerciseName,
    entry.sets || "",
    entry.reps || "",
    entry.load || "",
    entry.volume || "",
    entry.minutes || "",
    entry.intensity || "",
    entry.pain !== undefined ? painLabel(entry.pain) : "",
    entry.notes || ""
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "training-log.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast("CSV exportado");
}

function artMarkup(kind) {
  const common = 'viewBox="0 0 240 160" role="img"';
  const art = {
    press: `<svg ${common}><path class="figure-line" d="M35 108h170M58 92h76M74 72c19-14 35-14 54 0M82 72l-18 20M122 72l18 20"/><path class="figure-accent" d="M50 54h140M62 54v36M178 54v36"/><circle cx="102" cy="64" r="12" fill="#22342d"/></svg>`,
    squat: `<svg ${common}><circle cx="114" cy="32" r="13" fill="#22342d"/><path class="figure-line" d="M112 46l-12 38 34 18M100 84l-25 34M134 102l33 28M96 62h58"/><path class="figure-accent" d="M58 62h112M70 50v24M158 50v24"/></svg>`,
    row: `<svg ${common}><circle cx="98" cy="45" r="12" fill="#22342d"/><path class="figure-line" d="M95 58l42 18M137 76l36-18M87 60l-22 42M65 102h70M116 86l-22 44"/><path class="figure-accent" d="M171 58l20 28M191 86l-18 10"/></svg>`,
    rotation: `<svg ${common}><circle cx="83" cy="40" r="13" fill="#22342d"/><path class="figure-line" d="M82 54v54M82 78h42M124 78v34M82 108l-22 28M84 108l28 28"/><path class="figure-accent" d="M124 112c26-10 37-29 28-51"/><path class="figure-accent" d="M153 61l13 8-15 6"/></svg>`,
    wall: `<svg ${common}><path class="figure-accent" d="M176 20v120"/><circle cx="88" cy="43" r="13" fill="#22342d"/><path class="figure-line" d="M88 56v54M88 76l34-30M89 76l39 6M88 110l-24 28M90 110l27 28"/><path class="figure-accent" d="M122 46h42M128 82h36"/></svg>`,
    bike: `<svg ${common}><circle class="figure-line" cx="72" cy="112" r="28"/><circle class="figure-line" cx="164" cy="112" r="28"/><path class="figure-line" d="M72 112l34-42 28 42H72l34 0 58 0M106 70h31M137 70l-16-24"/><circle cx="123" cy="35" r="12" fill="#22342d"/><path class="figure-accent" d="M122 47l15 23 30 7"/></svg>`
  };
  return art[kind] || art.press;
}

function getExercise(id) {
  return exercises.find((exercise) => exercise.id === id) || exercises[0];
}

function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function loadSettings() {
  try {
    return JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
  } catch {
    return {};
  }
}

function persistEntries() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function persistSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function startOfWeek(date) {
  const start = new Date(date);
  const day = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - day);
  start.setHours(0, 0, 0, 0);
  return start;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function shortDate(value) {
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short"
  }).format(new Date(value));
}

function formatNumber(value) {
  return new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(value || 0);
}

function painLabel(value) {
  return ["Sin dolor", "Molestia", "Dolor"][Number(value)] || "Sin datos";
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("visible"), 2200);
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

init();
