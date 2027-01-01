(() => {
  'use strict';

  const HABITS_KEY = 'ma-routine-habits';
  const CHECKS_KEY = 'ma-routine-checks';
  const PLAN_KEY = 'ma-routine-plan';
  const SPORT_ENTRIES_KEY = 'ma-routine-sport-entries';
  const SUPPLEMENTS_KEY = 'ma-routine-supplements';
  const SUPPLEMENT_ENTRIES_KEY = 'ma-routine-supplement-entries';
  const SPORT_PROGRAMME_IMPORT_KEY = 'ma-routine-sport-programme-v1';
  const SUNDAY_FIRST = [1, 2, 3, 4, 5, 6, 0];

  const DAYS_FR = ['dim', 'lun', 'mar', 'mer', 'jeu', 'ven', 'sam'];

  const EMOJIS = ['📚', '🏃', '💧', '🧘', '💪', '🥗', '😴', '✍️', '🎸', '🧹', '💊', '🌞'];
  const COLORS = ['#7c5cfc', '#4dd9a6', '#ff9f43', '#ff6b7a', '#4db8ff', '#f472b6'];
  const DAY_COLORS = ['#7c5cfc', '#4db8ff', '#4dd9a6', '#ff9f43', '#ff6b7a', '#f472b6', '#ffd166'];
  const DAY_NAMES = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

  const SPORT_DAY_FOCUS = {
    5: 'Pectoraux, Épaules, Triceps & Abdos',
    6: 'Dos, Arrière d’épaule & Biceps',
    0: 'Jambes complètes : Quadriceps, Ischios, Fessiers & Mollets',
    1: 'Épaules, Bras & Abdos complets',
  };

  const SPORT_PROGRAMME = {
    5: [
      { id: 'prise-de-masse-5-1', name: 'Développé assis machine (Chest Press)', sets: 4, reps: '8–10', rest: '2 min', tip: 'Omoplates serrées, poignées milieu pecs' },
      { id: 'prise-de-masse-5-2', name: 'Développé incliné machine', sets: 3, reps: '10–12', rest: '2 min', tip: 'Siège réglé bas pour cibler le haut des pecs' },
      { id: 'prise-de-masse-5-3', name: 'Écartés machine (Pec Deck)', sets: 3, reps: '12–15', rest: '1 min 15', tip: 'Coudes légèrement fléchis, serre au centre' },
      { id: 'prise-de-masse-5-4', name: 'Développé épaules machine', sets: 3, reps: '8–10', rest: '2 min', tip: 'Dos collé au dossier, ne cambre pas' },
      { id: 'prise-de-masse-5-5', name: 'Élévations latérales poulie basse', sets: 3, reps: '12–15 / bras', rest: '1 min 15', tip: 'Monte jusqu’à l’horizontale, épaules basses' },
      { id: 'prise-de-masse-5-6', name: 'Extensions triceps poulie haute', sets: 4, reps: '10–12', rest: '1 min 15', tip: 'Coudes fixes collés aux côtes (corde/barre V)' },
      { id: 'prise-de-masse-5-7', name: 'Crunch poulie haute (à genoux)', sets: 3, reps: '12–15', rest: '1 min', tip: 'Enroule le haut du buste, hanches fixes' },
    ],
    6: [
      { id: 'prise-de-masse-6-1', name: 'Tirage vertical poulie haute (large)', sets: 4, reps: '8–10', rest: '2 min', tip: 'Poitrine sortie, barre en haut des pecs' },
      { id: 'prise-de-masse-6-2', name: 'Tirage horizontal poulie basse (serré)', sets: 4, reps: '8–10', rest: '2 min', tip: 'Dos droit, tire les coudes vers l’arrière' },
      { id: 'prise-de-masse-6-3', name: 'Rowing unilatéral machine / poulie', sets: 3, reps: '10–12 / bras', rest: '1 min 15', tip: 'Contrôle l’étirement vers l’avant' },
      { id: 'prise-de-masse-6-4', name: 'Écartés inversés (Pec Deck inversé)', sets: 3, reps: '12–15', rest: '1 min 15', tip: 'Cible l’arrière d’épaule, sans à-coup' },
      { id: 'prise-de-masse-6-5', name: 'Curl biceps poulie basse (barre)', sets: 3, reps: '10–12', rest: '1 min 15', tip: 'Coudes fixes le long du corps' },
      { id: 'prise-de-masse-6-6', name: 'Curl biceps pupitre machine', sets: 3, reps: '10–12', rest: '1 min 15', tip: 'Bras bien calés, descente lente' },
    ],
    0: [
      { id: 'prise-de-masse-0-1', name: 'Presse à cuisses', sets: 4, reps: '8–10', rest: '2 min', tip: 'Pieds largeur d’épaules, bas du dos collé' },
      { id: 'prise-de-masse-0-2', name: 'Leg curl allongé ou assis (ischios)', sets: 4, reps: '10–12', rest: '1 min 15', tip: 'Genou aligné avec l’axe de la machine' },
      { id: 'prise-de-masse-0-3', name: 'Hack Squat ou Hip Thrust machine', sets: 3, reps: '10–12', rest: '2 min', tip: 'Pousse fort dans les talons' },
      { id: 'prise-de-masse-0-4', name: 'Leg extension (quadriceps)', sets: 3, reps: '12–15', rest: '1 min 15', tip: 'Pause d’1 seconde, jambes tendues en haut' },
      { id: 'prise-de-masse-0-5', name: 'Adducteurs ou Abducteurs assis', sets: 3, reps: 15, rest: '1 min 15', tip: 'Amplitude complète et contrôlée' },
      { id: 'prise-de-masse-0-6', name: 'Extensions mollets (presse / assis)', sets: 4, reps: '12–15', rest: '1 min 15', tip: 'Étire bien le talon en bas, monte à fond' },
    ],
    1: [
      { id: 'prise-de-masse-1-1', name: 'Élévations latérales machine / poulie', sets: 4, reps: '12–15', rest: '1 min 30', tip: 'Sans hausser les trapèzes' },
      { id: 'prise-de-masse-1-2', name: 'Oiseau poulie haute (câbles croisés)', sets: 3, reps: '12–15', rest: '1 min 30', tip: 'Ouvre les bras vers l’arrière et le bas' },
      { id: 'prise-de-masse-1-3', name: 'Extensions triceps nuque poulie (corde)', sets: 4, reps: '10–12', rest: '1 min 30', tip: 'Coudes serrés, étire bien l’arrière du bras' },
      { id: 'prise-de-masse-1-4', name: 'Curl marteau poulie basse (corde)', sets: 4, reps: '10–12', rest: '1 min 30', tip: 'Prise neutre (pouces vers le haut)' },
      { id: 'prise-de-masse-1-5', name: 'Crunch poulie haute (à genoux)', sets: 3, reps: '12–15', rest: '1 min', tip: 'Expire en contractant les abdos' },
      { id: 'prise-de-masse-1-6', name: 'Machine à crunch assis', sets: 3, reps: '12–15', rest: '1 min', tip: 'Axe de la machine aligné avec le nombril' },
      { id: 'prise-de-masse-1-7', name: 'Rotation buste poulie (Woodchopper)', sets: 3, reps: '12 / côté', rest: '1 min', tip: 'Bras tendus, bassin fixe' },
    ],
  };

  const SPORT_PROGRAMME_NOTES = [
    {
      title: 'Règles d’exécution & progression',
      items: [
        'Tempo contrôlé : 1 seconde à la montée / 2 à 3 secondes à la descente.',
        'Intensité : garde 1 à 2 répétitions en réserve sur les gros mouvements ; va à 0–1 répétition de l’échec sur l’isolation.',
        'Double progression : note tes charges et augmente le poids d’un cran quand tu valides le maximum de répétitions sur toutes tes séries.',
      ],
    },
    {
      title: 'Échauffement rapide',
      items: [
        'Début de séance (5 min) : 3 min de cardio léger + 2 min de mobilité articulaire ciblée.',
        '1er exercice : 1 série de 12–15 reps à 35 % de ta charge, puis 1 série de 8–10 reps à 60 % (et 3–5 reps à 80 % si charge lourde).',
        'Changement de groupe musculaire : 1 série légère (10 reps à 50 %).',
      ],
    },
    {
      title: 'Nutrition & récupération',
      items: [
        'Surplus calorique : +250 à 350 kcal/jour (objectif : +0,25 à +0,5 kg par semaine).',
        'Protéines : 1,6 à 2 g par kilo de poids de corps chaque jour.',
        'Hydratation & sommeil : 2 à 2,5 L d’eau par jour et 7 à 8 h de sommeil.',
      ],
    },
  ];

  let habits = load(HABITS_KEY, []);
  let checks = load(CHECKS_KEY, {});
  let plan = load(PLAN_KEY, { avec: {}, sans: {} });
  let weekMode = 'avec';
  let sportEntries = load(SPORT_ENTRIES_KEY, {});
  let sportDayRef = new Date().getDay();
  let sportEditingId = null;
  let supplements = load(SUPPLEMENTS_KEY, null);
  let supplementEditingId = null;
  let view = 'today';
  let editingId = null;
  let draftEmoji = EMOJIS[0];
  let draftColor = COLORS[0];

  const main = document.getElementById('main');
  const viewTitle = document.getElementById('viewTitle');
  const viewSubtitle = document.getElementById('viewSubtitle');
  const addBtn = document.getElementById('addBtn');
  const dialog = document.getElementById('habitDialog');
  const dialogTitle = document.getElementById('dialogTitle');
  const habitForm = document.getElementById('habitForm');
  const habitName = document.getElementById('habitName');
  const deleteBtn = document.getElementById('deleteBtn');
  const cancelBtn = document.getElementById('cancelBtn');
  const toast = document.getElementById('toast');
  const sportDialog = document.getElementById('sportDialog');
  const sportDialogTitle = document.getElementById('sportDialogTitle');
  const sportForm = document.getElementById('sportForm');
  const sportName = document.getElementById('sportName');
  const sportSets = document.getElementById('sportSets');
  const sportReps = document.getElementById('sportReps');
  const sportWeight = document.getElementById('sportWeight');
  const sportRest = document.getElementById('sportRest');
  const sportTip = document.getElementById('sportTip');
  const sportDeleteBtn = document.getElementById('sportDeleteBtn');
  const sportCancelBtn = document.getElementById('sportCancelBtn');
  const supplementDialog = document.getElementById('supplementDialog');
  const supplementDialogTitle = document.getElementById('supplementDialogTitle');
  const supplementForm = document.getElementById('supplementForm');
  const supplementName = document.getElementById('supplementName');
  const supplementDose = document.getElementById('supplementDose');
  const supplementMoment = document.getElementById('supplementMoment');
  const supplementFrequency = document.getElementById('supplementFrequency');
  const supplementStartDate = document.getElementById('supplementStartDate');
  const supplementDeleteBtn = document.getElementById('supplementDeleteBtn');
  const supplementCancelBtn = document.getElementById('supplementCancelBtn');

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function save() {
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    localStorage.setItem(CHECKS_KEY, JSON.stringify(checks));
    localStorage.setItem(PLAN_KEY, JSON.stringify(plan));
    localStorage.setItem(SPORT_ENTRIES_KEY, JSON.stringify(sportEntries));
    localStorage.setItem(SUPPLEMENTS_KEY, JSON.stringify(supplements));
  }

  function importSportProgramme() {
    if (load(SPORT_PROGRAMME_IMPORT_KEY, false)) return;
    if (!sportEntries || typeof sportEntries !== 'object') sportEntries = {};
    const existingIds = new Set();
    Object.values(sportEntries).forEach((entries) => {
      if (Array.isArray(entries)) entries.forEach((entry) => existingIds.add(entry.id));
    });
    Object.entries(SPORT_PROGRAMME).forEach(([day, entries]) => {
      const dayEntries = Array.isArray(sportEntries[day]) ? sportEntries[day] : [];
      entries.forEach((entry) => {
        if (!existingIds.has(entry.id)) {
          dayEntries.push({ ...entry });
          existingIds.add(entry.id);
        }
      });
      sportEntries[day] = dayEntries;
    });
    localStorage.setItem(SPORT_ENTRIES_KEY, JSON.stringify(sportEntries));
    localStorage.setItem(SPORT_PROGRAMME_IMPORT_KEY, 'true');
  }

  function normalizeSupplement(entry) {
    return {
      ...entry,
      frequencyDays: entry.frequencyDays || 1,
      startDate: entry.startDate || entry.createdAt || todayKey(),
    };
  }

  function migrateSupplements() {
    if (supplements !== null) {
      supplements = supplements.map(normalizeSupplement);
      localStorage.setItem(SUPPLEMENTS_KEY, JSON.stringify(supplements));
      return;
    }
    if (!plan || typeof plan !== 'object') plan = { avec: {}, sans: {} };
    supplements = [];
    const oldEntries = load(SUPPLEMENT_ENTRIES_KEY, {});
    const seen = new Set();
    Object.entries(oldEntries || {}).forEach(([day, entries]) => {
      if (!Array.isArray(entries)) return;
      entries.forEach((entry) => {
        if (!seen.has(entry.id)) {
          supplements.push({
            id: entry.id,
            name: entry.name,
            dose: entry.dose,
            moment: entry.moment,
            createdAt: todayKey(),
          });
          seen.add(entry.id);
        }
        ['avec', 'sans'].forEach((mode) => {
          if (!plan[mode]) plan[mode] = {};
          if (!plan[mode][day]) plan[mode][day] = {};
          plan[mode][day][entry.id] = 1;
        });
      });
    });
    supplements = supplements.map(normalizeSupplement);
    localStorage.setItem(SUPPLEMENTS_KEY, JSON.stringify(supplements));
    localStorage.setItem(PLAN_KEY, JSON.stringify(plan));
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  function dateKey(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }

  function todayKey() { return dateKey(new Date()); }

  function keyToDate(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function dayNumber(key) {
    const [y, m, d] = key.split('-').map(Number);
    return Date.UTC(y, m - 1, d) / 86400000;
  }

  function addDaysKey(key, days) {
    const [y, m, d] = key.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d + days));
    return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
  }

  function formatDateKey(key) {
    const [y, m, d] = key.split('-');
    return `${d}/${m}/${y}`;
  }

  function isSupplementDue(entry, key) {
    if (!entry.startDate || !entry.frequencyDays) return false;
    const diff = dayNumber(key) - dayNumber(entry.startDate);
    return diff >= 0 && diff % entry.frequencyDays === 0;
  }

  function nextSupplementDates(entry, count = 3) {
    const frequency = entry.frequencyDays || 1;
    let key = entry.startDate || todayKey();
    const today = todayKey();
    if (dayNumber(key) < dayNumber(today)) {
      const diff = dayNumber(today) - dayNumber(key);
      const steps = Math.floor(diff / frequency);
      key = addDaysKey(key, steps * frequency);
      if (dayNumber(key) < dayNumber(today)) key = addDaysKey(key, frequency);
    }
    const dates = [];
    for (let i = 0; i < count; i += 1) {
      dates.push(key);
      key = addDaysKey(key, frequency);
    }
    return dates;
  }

  const WEEK_DAYS = [1, 2, 3, 4, 5, 6, 0];

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function isChecked(habitId, key) {
    return Boolean(checks[key] && checks[key][habitId]);
  }

  function toggle(habitId, key) {
    if (!checks[key]) checks[key] = {};
    if (checks[key][habitId]) {
      delete checks[key][habitId];
      if (Object.keys(checks[key]).length === 0) delete checks[key];
    } else {
      checks[key][habitId] = 1;
    }
    save();
  }

  function streakOf(habitId, refKey = todayKey()) {
    const d = keyToDate(refKey);
    let streak = 0;
    if (!isChecked(habitId, dateKey(d))) d.setDate(d.getDate() - 1);
    while (isChecked(habitId, dateKey(d))) {
      streak += 1;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  /* ===== Rendu ===== */

  function render() {
    const titles = { today: "Aujourd'hui", habits: 'Mes habitudes', week: 'Ma semaine', sport: 'Ma routine sportive', supplements: 'Compléments alimentaires' };
    if (view === 'week') viewTitle.textContent = weekMode === 'avec' ? 'Semaine avec enfants' : 'Semaine sans enfants';
    else viewTitle.textContent = titles[view];

    viewSubtitle.textContent = '';

    if (view === 'today') renderToday();
    else if (view === 'habits') renderManage();
    else if (view === 'week') renderWeek();
    else if (view === 'sport') renderSport();
    else renderSupplements();

    document.querySelectorAll('.tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.view === view);
    });
  }

  function renderWeek() {
    if (habits.length === 0) {
      main.innerHTML = `
        <div class="empty-state">
          <div class="big">🗓️</div>
          <h2>Planifiez votre semaine</h2>
          <p>Créez d'abord des habitudes dans l'onglet <strong>Habitudes</strong>, puis composez ici vos journées types.</p>
        </div>`;
      return;
    }
    const modePlan = plan[weekMode] || {};
    const headCells = dayHeaderCells();

    const rows = [
      ...habits.map((h) => ({ id: h.id, name: h.name, emoji: h.emoji, color: h.color })),
    ].map((item) => {
      const count = WEEK_DAYS.filter((d) => modePlan[d] && modePlan[d][item.id]).length;
      const cells = WEEK_DAYS.map((d) => {
        const on = Boolean(modePlan[d] && modePlan[d][item.id]);
        return `<div class="wk-cell ${on ? 'on' : ''}" data-h="${item.id}" data-d="${d}" data-m="${weekMode}" role="button" aria-label="${esc(item.name)} le ${DAYS_FR[d]}"><span class="cell-dot">${on ? '✓' : ''}</span></div>`;
      }).join('');
      return `
      <div class="wk-row" style="--habit-color:${item.color}">
        <div class="wk-name">
          <span class="nm">${item.emoji} ${esc(item.name)}</span>
          <span class="cnt">${count}/7</span>
          ${item.meta ? `<span class="cnt">${esc(item.meta)}</span>` : ''}
        </div>
        ${cells}
      </div>`;
    }).join('');

    main.innerHTML = `
      <div class="seg">
        <button type="button" class="seg-btn ${weekMode === 'avec' ? 'active' : ''}" data-week-mode="avec">Avec les enfants</button>
        <button type="button" class="seg-btn ${weekMode === 'sans' ? 'active' : ''}" data-week-mode="sans">Sans les enfants</button>
      </div>
      <div class="week-table">
        <div class="wk-row wk-header">
          <div class="wk-head-cell name-col">Habitude</div>
          ${headCells}
        </div>
        ${rows}
      </div>
      <p class="wk-help">Touchez une case pour placer cette habitude dans la journée (recto = programmée). Ce planning s'applique à toutes les semaines ${weekMode === 'avec' ? 'avec' : 'sans'} les enfants, sans date ni calendrier.</p>`;
  }

  function dayHeaderCells() {
    const today = new Date().getDay();
    return WEEK_DAYS.map((d, i) => {
      const isToday = d === today;
      return `<div class="wk-head-cell ${isToday ? 'today' : ''}">
        <span class="day-chip" style="background:${DAY_COLORS[i]}"></span>${DAYS_FR[d]}
        ${isToday ? '<span class="today-tag">aujourd\u2019hui</span>' : ''}
      </div>`;
    }).join('');
  }

  function entryMeta(en) {
    const repParts = String(en.reps).split('/');
    const repValue = repParts[0].trim();
    const repSuffix = repParts.slice(1).join('/').trim();
    const numericReps = parseInt(repValue, 10);
    const repWord = numericReps > 1 || repValue.includes('–') || repValue.includes('-') ? 'répétitions' : 'répétition';
    const parts = [`${en.sets} série${en.sets > 1 ? 's' : ''} × ${repValue} ${repWord}${repSuffix ? ` / ${repSuffix}` : ''}`];
    if (en.rest) parts.push(`Repos : ${en.rest}`);
    if (en.weight) parts.push(`${en.weight} kg`);
    return parts.join(' · ');
  }

  function sportEntryRows(day, list, withActions = true) {
    return list.map((en) => `
        <div class="entry-row">
          <div class="entry-info">
            <span class="entry-name">🏋️ ${esc(en.name)}</span>
            <span class="entry-meta">${esc(entryMeta(en))}</span>
            ${en.tip ? `<span class="entry-tip">${esc(en.tip)}</span>` : ''}
          </div>
          ${withActions ? `
          <div class="entry-actions">
            <button type="button" class="icon-btn" data-sport-entry-edit="1" data-day="${day}" data-id="${en.id}" aria-label="Modifier">✏️</button>
            <button type="button" class="icon-btn" data-sport-entry-del="1" data-day="${day}" data-id="${en.id}" aria-label="Supprimer">🗑️</button>
          </div>` : ''}
        </div>`).join('');
  }

  function renderTodaySport() {
    const today = new Date().getDay();
    const list = Array.isArray(sportEntries[today]) ? sportEntries[today] : [];
    const focus = SPORT_DAY_FOCUS[today] ? `<p class="day-focus">${esc(SPORT_DAY_FOCUS[today])}</p>` : '';
    return `
      <section class="today-sport">
        <div class="today-sport-head">
          <span aria-hidden="true">🏋️</span>
          <h2>Séance du jour</h2>
          <span class="today-sport-day">${DAY_NAMES[today]}</span>
        </div>
        ${focus}
        ${list.length ? `<div class="entry-list">${sportEntryRows(today, list, false)}</div>` : '<p class="day-empty">Repos ou rien de prévu</p>'}
      </section>`;
  }

  function renderSport() {
    const today = new Date().getDay();

    const dayCards = WEEK_DAYS.map((d, i) => {
      const list = Array.isArray(sportEntries[d]) ? sportEntries[d] : [];
      const rows = sportEntryRows(d, list);
      const focus = SPORT_DAY_FOCUS[d] ? `<p class="day-focus">${esc(SPORT_DAY_FOCUS[d])}</p>` : '';
      return `
      <div class="day-card ${d === today ? 'today' : ''}">
        <div class="day-card-head">
          <span class="day-dot" style="background:${DAY_COLORS[i]}"></span>
          <span class="day-name">${DAY_NAMES[d]}</span>
          <button type="button" class="day-add-btn" data-sport-day-add="${d}" aria-label="Ajouter un exercice le ${DAY_NAMES[d]}">＋</button>
        </div>
        ${focus}
        ${list.length ? `<div class="entry-list">${rows}</div>` : '<p class="day-empty">Repos ou rien de prévu</p>'}
      </div>`;
    }).join('');

    const programmeNotes = SPORT_PROGRAMME_NOTES.map((section) => `
      <div class="programme-note">
        <h3>${esc(section.title)}</h3>
        <ul>${section.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      </div>`).join('');

    main.innerHTML = `
      ${dayCards}
      <button type="button" class="btn primary sport-add" data-sport-add="1">＋ Écrire un exercice</button>
      <details class="programme-notes">
        <summary>Programme prise de masse : règles, échauffement et nutrition</summary>
        ${programmeNotes}
      </details>
      <p class="wk-help">Touchez ＋ sur un jour pour écrire un exercice avec ses séries, répétitions, repos et poids. La routine est la même toutes les semaines.</p>`;
  }

  function renderToday() {
    const todaySport = renderTodaySport();
    const today = new Date().getDay();
    const modePlan = plan[weekMode] || {};
    const todayHabits = habits.filter((h) => Boolean(modePlan[today] && modePlan[today][h.id]));
    const todaySupplements = supplements.filter((s) => isSupplementDue(s, todayKey()));
    const habitCards = todayHabits.map((h) => {
      const checked = isChecked(h.id, todayKey());
      return `
        <div class="habit-card ${checked ? 'done' : ''}" data-id="${h.id}" style="--habit-color:${h.color}">
          <div class="check-circle">${checked ? '✓' : h.emoji}</div>
          <div class="habit-info">
            <div class="habit-name"><span class="habit-emoji">${h.emoji}</span>${esc(h.name)}</div>
          </div>
        </div>`;
    }).join('');
    const supplementCards = todaySupplements.map((s) => {
      const checked = isChecked(s.id, todayKey());
      return `
        <div class="habit-card ${checked ? 'done' : ''}" data-id="${s.id}" style="--habit-color:${COLORS[4]}">
          <div class="check-circle">${checked ? '✓' : '💊'}</div>
          <div class="habit-info">
            <div class="habit-name"><span class="habit-emoji">💊</span>${esc(s.name)}</div>
            <div class="habit-meta"><span>${esc(s.dose)} · ${esc(s.moment)}</span></div>
          </div>
        </div>`;
    }).join('');
    const hasItems = todayHabits.length > 0 || todaySupplements.length > 0;
    main.innerHTML = `
      ${todaySport}
      <h2 class="today-habits-title">Habitudes et compléments du jour</h2>
      ${hasItems ? habitCards + supplementCards : '<p class="day-empty">Aucune habitude ou complément programmé</p>'}`;
  }

  function renderManage() {
    if (habits.length === 0) {
      main.innerHTML = `
        <div class="empty-state">
          <div class="big">🎯</div>
          <h2>Aucune habitude</h2>
          <p>Créez-en une avec le bouton <strong>+</strong> en haut à droite.</p>
        </div>`;
      return;
    }
    main.innerHTML = habits.map((h) => {
      const streak = streakOf(h.id);
      const planned = WEEK_DAYS.filter((d) =>
        (plan.avec[d] && plan.avec[d][h.id]) || (plan.sans[d] && plan.sans[d][h.id])).length;
      return `
      <div class="manage-card">
        <div class="swatch" style="background:${h.color}"></div>
        <div class="habit-info">
          <div class="habit-name"><span class="habit-emoji">${h.emoji}</span>${esc(h.name)}</div>
          <div class="habit-meta">
            <span class="streak-flame">🔥 ${streak} jour${streak > 1 ? 's' : ''}</span>
            <span>${planned} jour${planned > 1 ? 's' : ''} par semaine</span>
          </div>
        </div>
        <div class="manage-actions">
          <button class="icon-btn" data-edit="${h.id}" aria-label="Modifier">✏️</button>
          <button class="icon-btn" data-del="${h.id}" aria-label="Supprimer">🗑️</button>
        </div>
      </div>`;
    }).join('');
  }

  function renderSupplements() {
    if (supplements.length === 0) {
      main.innerHTML = `
        <div class="empty-state">
          <div class="big">💊</div>
          <h2>Aucun complément alimentaire</h2>
          <p>Appuyez sur <strong>+</strong> pour ajouter votre premier complément. Les prochaines prises seront calculées automatiquement.</p>
        </div>`;
      return;
    }
    const cards = supplements.map((entry) => {
      const nextDates = nextSupplementDates(entry, 3).map(formatDateKey).join(' · ');
      const dueToday = isSupplementDue(entry, todayKey());
      return `
      <div class="manage-card">
        <div class="habit-info">
          <div class="habit-name">💊 ${esc(entry.name)} ${dueToday ? '<span class="day-today-badge">Aujourd’hui</span>' : ''}</div>
          <div class="habit-meta">
            <span>${esc(entry.dose)} · ${esc(entry.moment)}</span>
            <span>Tous les ${entry.frequencyDays} jour${entry.frequencyDays > 1 ? 's' : ''}</span>
            <span>Prochaines prises : ${esc(nextDates)}</span>
          </div>
        </div>
        <div class="manage-actions">
          <button class="icon-btn" data-supplement-edit="${entry.id}" aria-label="Modifier">✏️</button>
          <button class="icon-btn" data-supplement-del="${entry.id}" aria-label="Supprimer">🗑️</button>
        </div>
      </div>`;
    }).join('');
    main.innerHTML = `
      <h2 class="today-habits-title">Calendrier automatique</h2>
      ${cards}
      <button type="button" class="btn primary sport-add" data-supplement-add="1">＋ Écrire un complément</button>
      <p class="wk-help">Choisissez la fréquence et la date de début de chaque complément. Les prochaines prises sont calculées automatiquement.</p>`;
  }

  /* ===== Dialog sport ===== */

  function openSportDialog(entry, day) {
    sportDayRef = Number(day === undefined || day === null ? new Date().getDay() : day);
    sportEditingId = entry ? entry.id : null;
    sportDialogTitle.textContent = entry ? "Modifier l'exercice" : `Nouvel exercice — ${DAY_NAMES[sportDayRef]}`;
    document.getElementById('sportSaveBtn').textContent = entry ? 'Enregistrer' : 'Ajouter';
    sportName.value = entry ? entry.name : '';
    sportSets.value = entry ? entry.sets : '';
    sportReps.value = entry ? entry.reps : '';
    sportWeight.value = entry && entry.weight ? entry.weight : '';
    sportRest.value = entry && entry.rest ? entry.rest : '';
    sportTip.value = entry && entry.tip ? entry.tip : '';
    sportDeleteBtn.classList.toggle('hidden', !entry);
    sportDialog.showModal();
    sportName.focus();
  }

  function closeSportDialog() {
    sportDialog.close();
    sportEditingId = null;
  }

  function openSupplementDialog(entry) {
    supplementEditingId = entry ? entry.id : null;
    supplementDialogTitle.textContent = entry ? 'Modifier le complément' : 'Nouveau complément alimentaire';
    document.getElementById('supplementSaveBtn').textContent = entry ? 'Enregistrer' : 'Ajouter';
    supplementName.value = entry ? entry.name : '';
    supplementDose.value = entry ? entry.dose : '';
    supplementMoment.value = entry ? entry.moment : '';
    supplementFrequency.value = entry && entry.frequencyDays ? entry.frequencyDays : 1;
    supplementStartDate.value = entry && entry.startDate ? entry.startDate : todayKey();
    supplementDeleteBtn.classList.toggle('hidden', !entry);
    supplementDialog.showModal();
    supplementName.focus();
  }

  function closeSupplementDialog() {
    supplementDialog.close();
    supplementEditingId = null;
  }

  function removeSupplement(supplementId) {
    supplements = supplements.filter((entry) => entry.id !== supplementId);
    Object.values(checks).forEach((day) => delete day[supplementId]);
    Object.values(plan).forEach((mode) => {
      Object.values(mode).forEach((day) => delete day[supplementId]);
    });
  }

  /* ===== Dialog ===== */

  function buildEmojiPicker() {
    document.getElementById('emojiPicker').innerHTML = EMOJIS.map((e) => `
      <button type="button" class="emoji-opt ${e === draftEmoji ? 'selected' : ''}" data-emoji="${e}">${e}</button>
    `).join('');
  }

  function buildColorPicker() {
    document.getElementById('colorPicker').innerHTML = COLORS.map((c) => `
      <button type="button" class="color-opt ${c === draftColor ? 'selected' : ''}" data-color="${c}" style="background:${c}" aria-label="Couleur ${c}"></button>
    `).join('');
  }

  function openDialog(habit) {
    editingId = habit ? habit.id : null;
    dialogTitle.textContent = habit ? "Modifier l'habitude" : 'Nouvelle habitude';
    document.getElementById('saveBtn').textContent = habit ? 'Enregistrer' : 'Ajouter';
    habitName.value = habit ? habit.name : '';
    draftEmoji = habit ? habit.emoji : EMOJIS[0];
    draftColor = habit ? habit.color : COLORS[0];
    deleteBtn.classList.toggle('hidden', !habit);
    buildEmojiPicker();
    buildColorPicker();
    dialog.showModal();
    habitName.focus();
  }

  function closeDialog() {
    dialog.close();
    editingId = null;
  }

  /* ===== Événements ===== */

  addBtn.addEventListener('click', () => {
    if (view === 'sport') openSportDialog(null);
    else if (view === 'supplements') openSupplementDialog(null);
    else openDialog(null);
  });
  cancelBtn.addEventListener('click', closeDialog);
  sportCancelBtn.addEventListener('click', closeSportDialog);
  supplementCancelBtn.addEventListener('click', closeSupplementDialog);

  habitForm.addEventListener('click', (e) => {
    const emojiBtn = e.target.closest('[data-emoji]');
    if (emojiBtn) {
      draftEmoji = emojiBtn.dataset.emoji;
      buildEmojiPicker();
      return;
    }
    const colorBtn = e.target.closest('[data-color]');
    if (colorBtn) {
      draftColor = colorBtn.dataset.color;
      buildColorPicker();
    }
  });

  habitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = habitName.value.trim();
    if (!name) return;
    if (editingId) {
      const habit = habits.find((h) => h.id === editingId);
      if (habit) Object.assign(habit, { name, emoji: draftEmoji, color: draftColor });
      showToast('Habitude mise à jour');
    } else {
      habits.push({
        id: `h${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        name,
        emoji: draftEmoji,
        color: draftColor,
        createdAt: todayKey(),
      });
      showToast('Habitude ajoutée 🎉');
    }
    save();
    closeDialog();
    render();
  });

  deleteBtn.addEventListener('click', () => {
    if (!editingId) return;
    habits = habits.filter((h) => h.id !== editingId);
    Object.values(checks).forEach((day) => delete day[editingId]);
    save();
    closeDialog();
    render();
  });

  sportForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = sportName.value.trim();
    const reps = sportReps.value.trim();
    if (!name || !reps) return;
    const sets = Math.min(30, Math.max(1, parseInt(sportSets.value, 10) || 1));
    const weight = sportWeight.value !== '' ? Math.max(0, parseFloat(sportWeight.value)) : null;
    const rest = sportRest.value.trim() || null;
    const tip = sportTip.value.trim() || null;
    if (!Array.isArray(sportEntries[sportDayRef])) sportEntries[sportDayRef] = [];
    if (sportEditingId) {
      const entry = sportEntries[sportDayRef].find((en) => en.id === sportEditingId);
      if (entry) Object.assign(entry, { name, sets, reps, weight, rest, tip });
      showToast('Exercice mis à jour');
    } else {
      sportEntries[sportDayRef].push({
        id: `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        name,
        sets,
        reps,
        weight,
        rest,
        tip,
      });
      showToast('Exercice ajouté 🎉');
    }
    save();
    closeSportDialog();
    render();
  });

  sportDeleteBtn.addEventListener('click', () => {
    if (!sportEditingId) return;
    sportEntries[sportDayRef] = (sportEntries[sportDayRef] || []).filter((en) => en.id !== sportEditingId);
    save();
    closeSportDialog();
    render();
  });

  supplementForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = supplementName.value.trim();
    const dose = supplementDose.value.trim();
    const moment = supplementMoment.value.trim();
    const frequencyDays = Math.min(365, Math.max(1, parseInt(supplementFrequency.value, 10) || 1));
    const startDate = supplementStartDate.value || todayKey();
    if (!name || !dose || !moment || !startDate) return;
    if (supplementEditingId) {
      const entry = supplements.find((item) => item.id === supplementEditingId);
      if (entry) Object.assign(entry, { name, dose, moment, frequencyDays, startDate });
      showToast('Complément mis à jour');
    } else {
      supplements.push({
        id: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
        name,
        dose,
        moment,
        frequencyDays,
        startDate,
        createdAt: todayKey(),
      });
      showToast('Complément ajouté 🎉');
    }
    save();
    closeSupplementDialog();
    render();
  });

  supplementDeleteBtn.addEventListener('click', () => {
    if (!supplementEditingId) return;
    removeSupplement(supplementEditingId);
    save();
    closeSupplementDialog();
    render();
  });

  main.addEventListener('click', (e) => {
    if (e.target.closest('[data-supplement-add]')) {
      openSupplementDialog(null);
      return;
    }
    const supplementEdit = e.target.closest('[data-supplement-edit]');
    if (supplementEdit) {
      const entry = supplements.find((item) => item.id === supplementEdit.dataset.supplementEdit);
      if (entry) openSupplementDialog(entry);
      return;
    }
    const supplementDel = e.target.closest('[data-supplement-del]');
    if (supplementDel) {
      if (confirm('Supprimer ce complément ?')) {
        removeSupplement(supplementDel.dataset.supplementDel);
        save();
        render();
      }
      return;
    }
    if (e.target.closest('[data-sport-add]')) {
      openSportDialog(null);
      return;
    }
    const sportDayAdd = e.target.closest('[data-sport-day-add]');
    if (sportDayAdd) {
      openSportDialog(null, sportDayAdd.dataset.sportDayAdd);
      return;
    }
    const sportEntryEdit = e.target.closest('[data-sport-entry-edit]');
    if (sportEntryEdit) {
      const day = sportEntryEdit.dataset.day;
      const entry = (sportEntries[day] || []).find((en) => en.id === sportEntryEdit.dataset.id);
      if (entry) openSportDialog(entry, day);
      return;
    }
    const sportEntryDel = e.target.closest('[data-sport-entry-del]');
    if (sportEntryDel) {
      const day = sportEntryDel.dataset.day;
      if (confirm('Supprimer cet exercice ?')) {
        sportEntries[day] = (sportEntries[day] || []).filter((en) => en.id !== sportEntryDel.dataset.id);
        save();
        render();
      }
      return;
    }
    const cell = e.target.closest('.wk-cell');
    if (cell) {
      const mode = cell.dataset.m || weekMode;
      const day = cell.dataset.d;
      if (!plan[mode]) plan[mode] = {};
      if (!plan[mode][day]) plan[mode][day] = {};
      if (plan[mode][day][cell.dataset.h]) {
        delete plan[mode][day][cell.dataset.h];
        if (Object.keys(plan[mode][day]).length === 0) delete plan[mode][day];
      } else {
        plan[mode][day][cell.dataset.h] = 1;
      }
      save();
      render();
      return;
    }
    const segBtn = e.target.closest('[data-week-mode]');
    if (segBtn) {
      weekMode = segBtn.dataset.weekMode;
      render();
      return;
    }
    const editBtn = e.target.closest('[data-edit]');
    if (editBtn) {
      openDialog(habits.find((h) => h.id === editBtn.dataset.edit));
      return;
    }
    const delBtn = e.target.closest('[data-del]');
    if (delBtn) {
      const habit = habits.find((h) => h.id === delBtn.dataset.del);
      if (habit && confirm(`Supprimer « ${habit.name} » et son historique ?`)) {
        habits = habits.filter((h) => h.id !== habit.id);
        Object.values(checks).forEach((day) => delete day[habit.id]);
        save();
        render();
      }
      return;
    }
    const card = e.target.closest('.habit-card');
    if (card) {
      toggle(card.dataset.id, todayKey());
      render();
    }
  });

  document.querySelector('.tabbar').addEventListener('click', (e) => {
    const tab = e.target.closest('.tab');
    if (tab) {
      view = tab.dataset.view;
      render();
      window.scrollTo({ top: 0 });
    }
  });

  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2200);
  }

  migrateSupplements();
  importSportProgramme();
  render();
})();
