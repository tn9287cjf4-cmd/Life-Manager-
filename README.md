<!doctype html>
<html lang="fr" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#7357d8">
  <meta name="description" content="Life Manager — ton quotidien mieux organisé.">
  <link rel="manifest" href="manifest.webmanifest">
  <link rel="icon" href="icon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="styles.css">
  <title>Life Manager</title>
  <script>
    try {
      const saved = localStorage.getItem('life-manager-theme');
      if (saved) document.documentElement.dataset.theme = saved;
      else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.dataset.theme = 'dark';
      }
    } catch(e) {}
  </script>
</head>
<body>
  <header class="topbar">
    <div class="topbar-title">
      <p class="eyebrow">TON PETIT COCKPIT PERSONNEL</p>
      <h1>Life <span>Manager</span> <span class="logo-spark">✦</span></h1>
    </div>
    <div class="topbar-actions">
      <button class="icon-btn" id="themeToggle" aria-label="Changer de thème">
        <span class="theme-icon">🌙</span>
      </button>
      <button class="avatar" aria-label="Profil">M</button>
    </div>
  </header>

  <main>
    <section class="welcome">
      <div class="welcome-content">
        <p class="eyebrow">BONJOUR 👋</p>
        <h2>On organise<br>ta journée ?</h2>
        <p class="muted" id="todayLabel"></p>
      </div>
      <div class="welcome-emoji" id="welcomeEmoji">☀️</div>
    </section>

    <section class="summary-grid" aria-label="Résumé rapide">
      <article class="summary-card lilac">
        <div class="card-icon">💜</div>
        <small>Budget restant</small>
        <strong id="budgetLeft">0 €</strong>
        <span id="budgetHint">Ce mois-ci</span>
      </article>
      <article class="summary-card peach">
        <div class="card-icon">🧾</div>
        <small>Factures à venir</small>
        <strong id="billCount">0</strong>
        <span>À régler</span>
      </article>
      <article class="summary-card mint">
        <div class="card-icon">🛒</div>
        <small>Liste de courses</small>
        <strong id="groceryCount">0</strong>
        <span>Articles à acheter</span>
      </article>
      <article class="summary-card butter">
        <div class="card-icon">✅</div>
        <small>Tâches restantes</small>
        <strong id="taskCount">0</strong>
        <span>À faire</span>
      </article>
    </section>

    <section class="panel">
      <div class="section-head">
        <div>
          <p class="eyebrow">LE MENU DE LA SEMAINE</p>
          <h3>À table ! 🍓</h3>
        </div>
        <button class="text-btn" data-tab="meals">Tout voir →</button>
      </div>
      <div id="mealPreview" class="meal-preview"></div>
    </section>

    <section class="panel">
      <div class="section-head">
        <div>
          <p class="eyebrow">PETITS PAS, GRAND EFFET</p>
          <h3>À faire aujourd'hui</h3>
        </div>
        <button class="text-btn" data-tab="tasks">Voir tout →</button>
      </div>
      <div id="taskPreview" class="task-list"></div>
      <form id="quickTaskForm" class="inline-form">
        <input id="quickTask" placeholder="Ajouter une petite tâche…" maxlength="90" required>
        <button class="round-add" aria-label="Ajouter">+</button>
      </form>
    </section>

    <section id="view-meals" class="view hidden">
      <div class="page-title">
        <p class="eyebrow">MIEUX MANGER, MOINS JETER</p>
        <h2>Mes repas 🍝</h2>
        <p class="muted">Tes recettes préférées et des idées adaptées à ton frigo.</p>
      </div>

      <div class="panel">
        <div class="section-head">
          <div>
            <p class="eyebrow">BIBLIOTHÈQUE DE RECETTES</p>
            <h3>Mon livre de recettes 🍲</h3>
          </div>
          <span class="recipe-count" id="recipeCount">0 idées</span>
        </div>
        <input id="recipeSearch" class="recipe-search" type="search"
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Nunito:wght@700;800;900&display=swap');

:root {
  --font-body: 'DM Sans', system-ui, sans-serif;
  --font-display: 'Nunito', system-ui, sans-serif;
  
  --bg: #faf9fd;
  --bg-elevated: #ffffff;
  --bg-subtle: #f5f3fa;
  --ink: #28243a;
  --ink-soft: #625d70;
  --muted: #89869a;
  --line: #f0edf7;
  
  --purple: #7357d8;
  --purple-dark: #5a42b8;
  --purple-light: #eeeaff;
  --purple-lighter: #f5f2ff;
  
  --card-lilac: #eeeaff;
  --card-peach: #ffede5;
  --card-mint: #e5f6ef;
  --card-butter: #fff4d8;
  
  --success: #258a65;
  --success-bg: #e5f6ef;
  --warning: #c47b36;
  --warning-bg: #fff8e9;
  --danger: #dc5d88;
  --danger-bg: #fff0f4;
  
  --shadow-sm: 0 2px 8px rgba(53, 38, 100, 0.04);
  --shadow-md: 0 5px 16px rgba(53, 38, 100, 0.06);
  --shadow-lg: 0 10px 28px rgba(53, 38, 100, 0.08);
  
  --radius-sm: 9px;
  --radius-md: 13px;
  --radius-lg: 16px;
  --radius-xl: 22px;
  --radius-full: 9999px;
  
  --transition-fast: 0.15s ease;
  --transition-normal: 0.25s ease;
}

[data-theme="dark"] {
  --bg: #16141f;
  --bg-elevated: #1e1b2e;
  --bg-subtle: #252238;
  --ink: #ece9f5;
  --ink-soft: #b8b3c9;
  --muted: #7d7890;
  --line: #2d2a40;
  
  --purple: #8b73e8;
  --purple-dark: #6d56c4;
  --purple-light: #2d2845;
  --purple-lighter: #252238;
  
  --card-lilac: #2d2845;
  --card-peach: #3d2d28;
  --card-mint: #1e3d32;
  --card-butter: #3d3520;
  
  --success: #4ade80;
  --success-bg: #1e3d32;
  --warning: #fbbf24;
  --warning-bg: #3d3520;
  --danger: #f472b6;
  --danger-bg: #3d2530;
}

*, *::before, *::after { box-sizing: border-box; }

html {
  -webkit-text-size-adjust: 100%;
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 1.5;
  padding-bottom: calc(80px + env(safe-area-inset-bottom));
  -webkit-tap-highlight-color: transparent;
  transition: background var(--transition-normal), color var(--transition-normal);
}

button, input, select, textarea {
  font: inherit;
  color: inherit;
}

button {
  cursor: pointer;
  border: none;
  background: none;
  padding: 0;
}

input, select, textarea { outline: none; }

h1, h2, h3, h4 {
  font-family: var(--font-display);
  margin: 0;
}

.hidden { display: none !important; }
.muted { color: var(--muted); font-size: 12px; line-height: 1.5; margin: 0; }
.eyebrow {
  font-size: 9px;
  letter-spacing: 1.35px;
  font-weight: 800;
  color: var(--muted);
  margin: 0 0 5px;
  text-transform: uppercase;
}
.full { grid-column: 1 / -1; }

/* TOPBAR */
.topbar {
  max-width: 760px;
  margin: auto;
  padding: 16px 20px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.topbar-title h1 {
  font: 900 24px var(--font-display);
  margin: 2px 0 0;
}
.topbar-title h1 span:not(.logo-spark) { color: var(--purple); }
.logo-spark { font-size: 18px; vertical-align: super; }

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-btn {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--bg-subtle);
  display: grid;
  place-items: center;
  font-size: 18px;
  transition: transform var(--transition-fast);
}
.icon-btn:hover { transform: scale(1.05); }
.icon-btn:active { transform: scale(0.95); }

.avatar {
  background: var(--purple-light);
  color: var(--purple);
  border-radius: 14px;
  width: 40px;
  height: 40px;
  font-weight: 900;
  font-size: 16px;
  display: grid;
  place-items: center;
}

/* LAYOUT */
main {
  max-width: 760px;
  margin: auto;
  padding: 0 16px;
}

/* WELCOME */
.welcome {
  background: linear-gradient(120deg, #e9e3ff, #f7e9ff 58%, #ffe8df);
  border-radius: var(--radius-xl);
  padding: 22px 23px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px 0 16px;
  overflow: hidden;
}

[data-theme="dark"] .welcome {
  background: linear-gradient(120deg, #2d2845, #352d4a 58%, #3d2d38);
}

.welcome h2 {
  font: 900 26px/1.12 var(--font-display);
  margin: 4px 0 8px;
}

.welcome-emoji {
  font-size: 56px;
  filter: drop-shadow(0 8px 8px rgba(0,0,0,0.1));
  transform: rotate(-10deg);
}

/* SUMMARY GRID */
.summary-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 16px;
}

.summary-card {
  border-radius: var(--radius-lg);
  padding: 14px;
  min-height: 110px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition: transform var(--transition-fast);
}
.summary-card:active { transform: scale(0.98); }

.summary-card small { font-size: 11px; color: var(--ink-soft); }
.summary-card strong {
  font: 900 22px var(--font-display);
  margin: 2px 0;
  color: var(--ink);
}
.summary-card span { font-size: 10px; color: var(--muted); }
.card-icon { font-size: 18px; margin-bottom: 4px; }

.lilac { background: var(--card-lilac); }
.peach { background: var(--card-peach); }
.mint { background: var(--card-mint); }
.butter { background: var(--card-butter); }

/* PANELS */
.panel {
  background: var(--bg-elevated);
  border: 1px solid var(--line);
  border-radius: var(--radius-xl);
  padding: 17px;
  margin: 12px 0;
  box-shadow: var(--shadow-sm);
'use strict';

const STORAGE_KEY = 'life-manager-local-v1';
const THEME_KEY = 'life-manager-theme';
const APP_VERSION = '9.0.0';

const DEFAULT_DATA = {
  budget: 0,
  spent: 0,
  expenses: [],
  meals: [],
  groceries: [],
  bills: [],
  tasks: [],
  customRecipes: [],
  favoriteRecipes: [],
  savings: [],
};

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const fmtCurrency = (n) =>
  new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR' }).format(Number(n) || 0);

const fmtDate = (d) => {
  if (!d) return 'Date non définie';
  return new Date(d + 'T12:00:00').toLocaleDateString('fr-BE', { day: 'numeric', month: 'short', year: 'numeric' });
};

const generateId = () => Math.random().toString(36).slice(2, 10);

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const normalizeText = (str) =>
  String(str || '').toLocaleLowerCase('fr').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ').trim().replace(/s$/, '');

const debounce = (fn, delay = 150) => {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); };
};

const DataStore = {
  data: { ...DEFAULT_DATA },
  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      this.data = { ...DEFAULT_DATA, ...saved };
    } catch (e) {
      this.data = { ...DEFAULT_DATA };
    }
    return this.data;
  },
  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      return true;
    } catch (e) {
      UI.toast('Erreur de sauvegarde !');
      return false;
    }
  },
  reset() {
    this.data = { ...DEFAULT_DATA };
    this.save();
  },
  export() {
    const exportData = { ...this.data, _exportDate: new Date().toISOString(), _appVersion: APP_VERSION };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `life-manager-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },
  async import(file) {
    try {
      const text = await file.text();
      const imported = JSON.parse(text);
      if (typeof imported !== 'object' || imported === null) throw new Error('Format invalide');
      this.data = { ...DEFAULT_DATA, ...imported };
      delete this.data._exportDate;
      delete this.data._appVersion;
      this.save();
      UI.toast('Données importées !');
      return true;
    } catch (e) {
      UI.toast('Erreur : fichier invalide');
      return false;
    }
  },
};

const ThemeManager = {
  init() {
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.setTheme(saved || (prefersDark ? 'dark' : 'light'));
    
    $('#themeToggle')?.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme;
      const next = current === 'dark' ? 'light' : 'dark';
      this.setTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
  },
  setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const icon = $('#themeToggle .theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = theme === 'dark' ? '#16141f' : '#7357d8';
  },
};

const UI = {
  toastTimer: null,
  toast(message, duration = 2000) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
  },
  showTab(tab) {
    const moreTabs = ['bills', 'savings', 'tasks', 'settings'];
    const isMoreTab = moreTabs.includes(tab);
    
    $$('.view').forEach((v) => v.classList.add('hidden'));
    
    if (tab === 'home') {
      $$('main > section:not(.view)').forEach((v) => v.classList.remove('hidden'));
    } else {
      $$('main > section:not(.view)').forEach((v) => v.classList.add('hidden'));
      const view = $(`#view-${tab}`);
      if (view) view.classList.remove('hidden');
    }
    
    $$('.nav-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.tab === tab || 
        (tab === 'home' && item.dataset.tab === 'home') ||
        (isMoreTab && item.dataset.tab === 'more'));
    });
    
    this.closeMoreMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
  openMoreMenu() { $('#moreMenu')?.classList.remove('hidden'); },
  closeMoreMenu() { $('#moreMenu')?.classList.add('hidden'); },
};

const Calculations = {
  getBudgetRemaining() { return DataStore.data.budget - DataStore.data.spent; },
  getUnpaidBills() { return DataStore.data.bills.filter((b) => !b.paid); },
  getMonthlyBillsTotal() {
    return DataStore.data.bills
      .filter((b) => b.recurrence === 'monthly' && (!b.paid || !b.nextCreated))
      .reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
  },
  getUnpaidBillsTotal() {
    return this.getUnpaidBills().reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
  },
  getActiveGroceries() { return DataStore.data.groceries.filter((g) => !g.done); },
  getBoughtGroceries() { return DataStore.data.groceries.filter((g) => g.done); },
  getPendingTasks() { return DataStore.data.tasks.filter((t) => !t.done); },
  getSavingsTotal() {
    return DataStore.data.savings.reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
  },
  getSavingsForMonth(year, month) {
    const key = `${year}-${String(month + 1).padStart(2, '0')}`;
    return DataStore.data.savings
      .filter((s) => (s.date || '').slice(0, 7) === key)
      .reduce((sum, s) => sum + (Number(s.amount) || 0), 0);
  },
  getLast6MonthsSavings() {
    const now = new Date();
    const months = [];
    for (let offset = 5; offset >= 0; offset--) {
      const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      months.push({
        year: d.getFullYear(),
        month: d.getMonth(),
        label: d.toLocaleDateString('fr-BE', { month: 'short' }).replace('.', ''),
        value: this.getSavingsForMonth(d.getFullYear(), d.getMonth()),
      });
    }
    return months;
  },
  daysUntil(dateStr) {
    if (!dateStr) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T12:00:00');
    target.setHours(0, 0, 0, 0);
    return Math.round((target - today) / 86400000);
  },
  getNextMonthDate(dateStr) {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T12:00:00');
    const day = d.getDate();
    const next = new Date(d.getFullYear(), d.getMonth() + 1, 1, 12);
    const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0, 12).getDate();
    next.setDate(Math.min(day, lastDay));
    return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`;
  },
};

const Renderer = {
  renderAll() {
    this.renderDashboard();
    this.renderTasks();
    this.renderMeals();
    this.renderGroceries();
    this.renderBills();
    this.renderExpenses();
    this.renderSavings();
    this.renderRecipes();
  },
  renderDashboard() {
    const data = DataStore.data;
    const today = new Date();
    const dateLabel = today.toLocaleDateString('fr-BE', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#todayLabel').textContent = dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1);
    
    const hour = today.getHours();
    $('#welcomeEmoji').textContent = hour < 12 ? '☀️' : hour < 18 ? '🌤️' : '🌙';
    
    $('#budgetLeft').textContent = fmtCurrency(Calculations.getBudgetRemaining());
    $('#budgetHint').textContent = data.budget ? `sur ${fmtCurrency(data.budget)}` : 'Définis ton budget';
    $('#billCount').textContent = Calculations.getUnpaidBills().length;
    $('#groceryCount').textContent = Calculations.getActiveGroceries().length;
    $('#taskCount').textContent = Calculations.getPendingTasks().length;
    
    $('#mealPreview').innerHTML = data.meals.slice(0, 4).map((m) => `
      <div class="meal-row">
        <div class="meal-emoji">${escapeHtml(m.emoji || '🍽️')}</div>
        <div>
          <strong>${escapeHtml(m.day)} · ${escapeHtml(m.name)}</strong>
          <small>${escapeHtml(m.note || '')}</small>
        </div>
      </div>
    `).join('') || '<p class="muted">Ajoute des repas dans l\'onglet Repas.</p>';
    
    $('#taskPreview').innerHTML = Calculations.getPendingTasks().slice(0, 4).map((t) => `
      <label class="task-row">
        <input type="checkbox" data-task="${t.id}">
        <span>${escapeHtml(t.name)}</span>
      </label>
    `).join('') || '<p class="muted">Rien d\'urgent. Profite ! 🌼</p>';
  },
  renderTasks() {
    $('#taskList').innerHTML = DataStore.data.tasks.map((t) => `
      <label class="task-row ${t.done ? 'done' : ''}">
        <input type="checkbox" data-task="${t.id}" ${t.done ? 'checked' : ''}>
        <span>${escapeHtml(t.name)}</span>
        <button type="button" class="edit-btn" data-edit-task="${t.id}">✎</button>
        <button type="button" class="delete-btn" data-delete-task="${t.id}">×</button>
      </label>
    `).join('') || '<p class="muted">Aucune tâche.</p>';
  },
  renderMeals() {
    $('#mealList').innerHTML = DataStore.data.meals.map((m) => `
      <div class="list-row">
        <div class="meal-emoji">${escapeHtml(m.emoji || '🍽️')}</div>
        <div class="row-main">
          <strong>${escapeHtml(m.day)} · ${escapeHtml(m.name)}</strong>
          <small>${escapeHtml(m.note || '')}</small>
        </div>
        <button type="button" class="edit-btn" data-edit-meal="${m.id}">✎</button>
        <button type="button" class="delete-btn" data-delete-meal="${m.id}">×</button>
      </div>
    `).join('') || '<p class="muted">Ajoute tes repas de la semaine.</p>';
  },
  renderGroceries() {
    const active = Calculations.getActiveGroceries();
    const bought = Calculations.getBoughtGroceries();
    $('#groceryRemaining').textContent = active.length;
    $('#groceryDone').textContent = bought.length;
    
    let html = '';
    if (active.length) {
      html += `<div class="grocery-group-title">À acheter <span>${active.length}</span></div>`;
      html += active.map((g) => this.groceryRowHtml(g)).join('');
    }
    if (bought.length) {
      html += `<div class="grocery-group-title bought-title">Dans le panier <span>${bought.length}</span></div>`;
      html += bought.map((g) => this.groceryRowHtml(g, true)).join('');
    }
    if (!active.length && !bought.length) {
      html = '<p class="muted">Liste vide. Ajoute des articles ! 🛒</p>';
    }
    $('#groceryList').innerHTML = html;
  },
  groceryRowHtml(g, isBought = false) {
    return `
      <div class="list-row grocery-row ${isBought ? 'bought' : ''}">
        <label class="checkline">
          <input type="checkbox" data-grocery="${g.id}" ${isBought ? 'checked' : ''}>
          <span>
            <strong>${escapeHtml(g.name)}</strong>
            <small>${escapeHtml(g.qty || '')}</small>
          </span>
        </label>
        <button type="button" class="edit-btn" data-edit-grocery="${g.id}">✎</button>
        <button type="button" class="delete-btn" data-delete-grocery="${g.id}">×</button>
      </div>
    `;
  },
  renderBills() {
    $('#billMonthlyTotal').textContent = fmtCurrency(Calculations.getMonthlyBillsTotal());
    $('#billAnnualTotal').textContent = fmtCurrency(Calculations.getMonthlyBillsTotal() * 12);
    $('#billUnpaidTotal').textContent = fmtCurrency(Calculations.getUnpaidBillsTotal());
    const unpaidCount = Calculations.getUnpaidBills().length;
    $('#billUnpaidCount').textContent = `${unpaidCount} facture${unpaidCount > 1 ? 's' : ''}`;
    
    $('#billList').innerHTML = DataStore.data.bills.map((b) => {
      const daysLeft = Calculations.daysUntil(b.date);
      const reminderDays = Number(b.reminderDays ?? 5);
      let status = '';
      if (b.paid) status = 'Payée ✓';
      else if (daysLeft === null) status = 'Sans date';
      else if (daysLeft < 0) status = `Retard de ${Math.abs(daysLeft)}j`;
      else if (daysLeft === 0) status = 'À payer aujourd\'hui !';
      else if (daysLeft <= reminderDays) status = `Dans ${daysLeft}j · rappel`;
      else status = `Dans ${daysLeft}j`;
      
      return `
        <div class="list-row">
          <label class="checkline">
            <input type="checkbox" data-bill="${b.id}" ${b.paid ? 'checked' : ''}>
            <span>
              <strong>${escapeHtml(b.name)}</strong>
              <small>${b.date ? fmtDate(b.date) : 'Sans date'} · ${fmtCurrency(b.amount)} · ${status} ${b.recurrence === 'monthly' ? '· ↻ Mensuelle' : ''}</small>
            </span>
          </label>
          <button type="button" class="edit-btn" data-edit-bill="${b.id}">✎</button>
          <button type="button" class="delete-btn" data-delete-bill="${b.id}">×</button>
        </div>
      `;
    }).join('') || '<p class="muted">Aucune facture.</p>';
  },
  renderExpenses() {
    $('#expenseList').innerHTML = DataStore.data.expenses.map((e) => `
      <div class="list-row">
        <div class="row-main"><strong>${escapeHtml(e.name)}</strong></div>
        <strong style="color: var(--danger)">− ${fmtCurrency(e.amount)}</strong>
        <button type="button" class="edit-btn" data-edit-expense="${e.id}">✎</button>
        <button type="button" class="delete-btn" data-delete-expense="${e.id}">×</button>
      </div>
    `).join('') || '<p class="muted">Aucune dépense.</p>';
    
    $('#budgetResult').textContent = fmtCurrency(Calculations.getBudgetRemaining());
    $('#monthlyBudget').value = DataStore.data.budget || '';
    $('#spentAmount').value = DataStore.data.spent || '';
  },
  renderSavings() {
    const entries = DataStore.data.savings;
    const now = new Date();
    $('#savingsTotal').textContent = fmtCurrency(Calculations.getSavingsTotal());
    $('#savingsMonthTotal').textContent = fmtCurrency(Calculations.getSavingsForMonth(now.getFullYear(), now.getMonth()));
    $('#savingsMonthLabel').textContent = now.toLocaleDateString('fr-BE', { month: 'long', year: 'numeric' });
    
    const months = Calculations.getLast6MonthsSavings();
    const max = Math.max(1, ...months.map((m) => m.value));
    $('#savingsChart').innerHTML = months.map((m) => `
      <div class="savings-bar-wrap">
        <strong>${m.value ? fmtCurrency(m.value) : ''}</strong>
        <div class="savings-bar-track">
          <div class="savings-bar" style="height: ${m.value ? Math.max(7, (m.value / max) * 100) : 0}%"></div>
        </div>
        <small>${escapeHtml(m.label)}</small>
      </div>
    `).join('');
    
    const sorted = [...entries].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    $('#savingsEntryCount').textContent = `${entries.length} versement${entries.length > 1 ? 's' : ''}`;
    $('#savingsList').innerHTML = sorted.map((s) => `
      <div class="list-row savings-row">
        <div class="row-main">
          <strong>+ ${fmtCurrency(s.amount)}</strong>
          <small>${s.date ? fmtDate(s.date) : 'Sans date'} ${s.note ? '· ' + escapeHtml(s.note) : ''}</small>
        </div>
        <button type="button" class="edit-btn" data-edit-saving="${s.id}">✎</button>
        <button type="button" class="delete-btn" data-delete-saving="${s.id}">×</button>
      </div>
    `).join('') || '<p class="muted">Aucun versement. Commence ton épargne ! 🌱</p>';
  },
  renderRecipes() {
    const host = $('#recipeResults');
    if (!host) return;
    
    const query = normalizeText($('#recipeSearch').value);
    const category = $('#recipeCategory').value;
    const maxTime = $('#recipeTime').value;
    const favOnly = $('#favoritesOnly').classList.contains('selected');
    const fridgeItems = this.getFridgeItems();
    
    let recipes = RecipeLibrary.getAll().filter((r) => {
      const matchCat = category === 'all' || r.category === category;
      const matchTime = maxTime === 'all' || r.time <= Number(maxTime);
      const matchFav = !favOnly || DataStore.data.favoriteRecipes.includes(r.id);
      const matchQuery = !query || normalizeText(r.name + ' ' + r.ingredients.join(' ')).includes(query);
      return matchCat && matchTime && matchFav && matchQuery;
    });
    
    if (fridgeItems.length) {
      recipes.sort((a, b) => {
        const ma = RecipeLibrary.matchWithFridge(a, fridgeItems);
        const mb = RecipeLibrary.matchWithFridge(b, fridgeItems);
        return (mb.present - ma.present) || (ma.missing.length - mb.missing.length) || (a.time - b.time);
      });
    }
    
    $('#recipeCount').textContent = `${recipes.length} recette${recipes.length > 1 ? 's' : ''}`;
    
    host.innerHTML = recipes.map((r) => {
      const match = fridgeItems.length ? RecipeLibrary.matchWithFridge(r, fridgeItems) : null;
      const isFav = DataStore.data.favoriteRecipes.includes(r.id);
      const missing = match ? match.missing : [];
      let status = `${r.ingredients.length} ingrédients`;
      if (match) {
        status = missing.length ? `${match.present}/${r.ingredients.length} · ${missing.length} manquant(s)` : '✓ Tous disponibles';
      }
      
      return `
        <article class="recipe-card">
          <button type="button" class="recipe-fav ${isFav ? 'is-fav' : ''}" data-recipe-fav="${escapeHtml(r.id)}">${isFav ? '♥' : '♡'}</button>
          <button type="button" class="recipe-card-main" data-recipe-open="${escapeHtml(r.id)}">
            <span class="recipe-emoji">${RecipeLibrary.getEmoji(r.category)}</span>
            <strong>${escapeHtml(r.name)}</strong>
            <small>${escapeHtml(r.category)} · ${r.time} min</small>
            <span class="recipe-status ${match && !missing.length ? 'ready' : ''}">${escapeHtml(status)}</span>
          </button>
          ${match && missing.length ? `<button type="button" class="add-missing" data-recipe-add="${escapeHtml(r.id)}">+ Courses (${missing.length})</button>` : ''}
        </article>
      `;
    }).join('') || '<p class="muted" style="grid-column: 1/-1; text-align: center; padding: 20px;">Aucune recette trouvée.</p>';
  },
  getFridgeItems() {
    return $('#fridgeIngredients').value.split(/[,;\n]+/).map((x) => normalizeText(x)).filter(Boolean);
  },
};

const RecipeLibrary = {
  getAll() {
    return [...(window.RECIPE_LIBRARY || []), ...(DataStore.data.customRecipes || [])];
  },
  getById(id) {
    return this.getAll().find((r) => r.id === id);
  },
  getEmoji(category) {
    const emojis = { 'Dessert': '🍰', 'Poisson': '🐟', 'Soupe': '🥣', 'Pâtes': '🍝', 'Riz': '🍚', 'Asiatique': '🥢', 'Four': '🧀', 'Wraps': '🌯', 'Œufs': '🥚', 'Personnelle': '✍️' };
    return emojis[category] || '🍲';
  },
  matchWithFridge(recipe, fridgeItems) {
    const present = [], missing = [];
    recipe.ingredients.forEach((ing) => {
      const normalized = normalizeText(ing);
      const available = fridgeItems.some((item) => item === normalized || item.includes(normalized) || normalized.includes(item));
      if (available) present.push(ing); else missing.push(ing);
    });
    return { present, missing };
  },
  toggleFavorite(recipeId) {
    const favorites = DataStore.data.favoriteRecipes;
    const index = favorites.indexOf(recipeId);
    if (index >= 0) favorites.splice(index, 1); else favorites.push(recipeId);
    DataStore.save();
    Renderer.renderRecipes();
  },
  addMissingToGroceries(recipe, missing) {
    let added = 0;
    missing.forEach((name) => {
      const exists = DataStore.data.groceries.some((g) => normalizeText(g.name) === normalizeText(name) && !g.done);
      if (!exists) {
        DataStore.data.groceries.push({ id: generateId(), name, qty: `Pour : ${recipe.name}`, done: false });
        added++;
      }
    });
    DataStore.save();
    Renderer.renderGroceries();
    Renderer.renderDashboard();
    UI.toast(added ? `${added} ingrédient(s) ajouté(s) 🛒` : 'Déjà dans tes courses');
  },
};

const DialogManager = {
  currentHandler: null,
  open(kind, itemId = null) {
    const collections = { meal: 'meals', grocery: 'groceries', bill: 'bills', task: 'tasks', expense: 'expenses', saving: 'savings' };
    const collection = collections[kind];
    const existing = itemId && collection ? DataStore.data[collection].find((x) => x.id === itemId) : null;
    
    let title = '', fieldsHtml = '', handler = null;
    
    switch (kind) {
      case 'task':
        title = existing ? 'Modifier la tâche' : 'Ajouter une tâche';
        fieldsHtml = this.fieldHtml('Tâche', 'name', 'text', 'Ex. appeler', true, existing?.name);
        handler = (v) => { if (existing) existing.name = v.name; else DataStore.data.tasks.push({ id: generateId(), name: v.name, done: false }); };
        break;
      case 'grocery':
        title = existing ? 'Modifier l\'article' : 'Ajouter un article';
        fieldsHtml = this.fieldHtml('Article', 'name', 'text', 'Ex. tomates', true, existing?.name) + this.fieldHtml('Quantité', 'qty', 'text', 'Ex. 4 pièces', false, existing?.qty);
        handler = (v) => { if (existing) Object.assign(existing, v); else DataStore.data.groceries.push({ id: generateId(), ...v, done: false }); };
        break;
      case 'meal':
        title = existing ? 'Modifier le repas' : 'Ajouter un repas';
        fieldsHtml = this.fieldHtml('Jour', 'day', 'text', 'Lundi', true, existing?.day) + this.fieldHtml('Repas', 'name', 'text', 'Ex. curry', true, existing?.name) + this.fieldHtml('Note', 'note', 'text', 'Idée', false, existing?.note) + this.fieldHtml('Emoji', 'emoji', 'text', '🍝', false, existing?.emoji);
        handler = (v) => { if (existing) Object.assign(existing, v); else DataStore.data.meals.push({ id: generateId(), ...v }); };
        break;
      case 'bill':
        title = existing ? 'Modifier la facture' : 'Ajouter une facture';
        fieldsHtml = this.fieldHtml('Nom', 'name', 'text', 'Ex. loyer', true, existing?.name) + this.fieldHtml('Montant (€)', 'amount', 'number', '85', true, existing?.amount) + this.fieldHtml('Échéance', 'date', 'date', '', false, existing?.date) +
          `<label class="dialog-field">Récurrence<select name="recurrence"><option value="monthly" ${!existing || existing.recurrence === 'monthly' ? 'selected' : ''}>Mensuelle</option><option value="none" ${existing?.recurrence === 'none' ? 'selected' : ''}>Ponctuelle</option></select></label>` +
          `<label class="dialog-field">Rappel<select name="reminderDays"><option value="1" ${Number(existing?.reminderDays) === 1 ? 'selected' : ''}>1 jour</option><option value="5" ${!existing || Number(existing?.reminderDays || 5) === 5 ? 'selected' : ''}>5 jours</option><option value="7" ${Number(existing?.reminderDays) === 7 ? 'selected' : ''}>7 jours</option></select></label>`;
        handler = (v) => {
          const billData = { name: v.name, amount: Number(v.amount), date: v.date, recurrence: v.recurrence || 'monthly', reminderDays: Number(v.reminderDays || 5) };
          if (existing) Object.assign(existing, billData, { nextCreated: false });
          else DataStore.data.bills.push({ id: generateId(), ...billData, paid: false, nextCreated: false });
        };
        break;
      case 'expense':
        title = existing ? 'Modifier la dépense' : 'Ajouter une dépense';
        fieldsHtml = this.fieldHtml('Nom', 'name', 'text', 'Ex. courses', true, existing?.name) + this.fieldHtml('Montant (€)', 'amount', 'number', '25', true, existing?.amount);
        handler = (v) => {
          const amount = Number(v.amount);
          if (existing) { DataStore.data.spent += amount - Number(existing.amount); Object.assign(existing, { name: v.name, amount }); }
          else { DataStore.data.expenses.unshift({ id: generateId(), name: v.name, amount }); DataStore.data.spent += amount; }
        };
        break;
      case 'saving':
        title = existing ? 'Modifier le versement' : 'Ajouter une épargne';
        fieldsHtml = this.fieldHtml('Montant (€)', 'amount', 'number', '100', true, existing?.amount) + this.fieldHtml('Date', 'date', 'date', '', true, existing?.date || new Date().toISOString().slice(0, 10)) + this.fieldHtml('Note', 'note', 'text', 'Ex. épargne', false, existing?.note);
        handler = (v) => {
          const savingData = { amount: Number(v.amount), date: v.date, note: v.note || '' };
          if (existing) Object.assign(existing, savingData);
          else DataStore.data.savings.push({ id: generateId(), ...savingData });
        };
        break;
    }
    
    $('#dialogTitle').textContent = title;
    $('#dialogFields').innerHTML = fieldsHtml;
    this.currentHandler = handler;
    $('#itemDialog').showModal();
  },
  fieldHtml(label, name, type = 'text', placeholder = '', required = true, value = '') {
    const numberAttrs = type === 'number' ? 'min="0" step="0.01"' : '';
    return `<label class="dialog-field">${label}<input name="${name}" type="${type}" placeholder="${placeholder}" value="${escapeHtml(value ?? '')}" ${required ? 'required' : ''} ${numberAttrs}></label>`;
  },
  close() {
    $('#itemDialog').close();
    this.currentHandler = null;
  },
  submit(event) {
    event.preventDefault();
    if (event.submitter && event.submitter.id !== 'dialogSave') return;
    const values = Object.fromEntries(new FormData(event.target).entries());
    if (this.currentHandler) {
      this.currentHandler(values);
      DataStore.save();
      Renderer.renderAll();
      UI.toast('Enregistré !');
    }
    this.close();
  },
};

const RecipeDialog = {
  open(recipeId) {
    const recipe = RecipeLibrary.getById(recipeId);
    if (!recipe) return;
    
    const fridgeItems = Renderer.getFridgeItems();
    const match = fridgeItems.length ? RecipeLibrary.matchWithFridge(recipe, fridgeItems) : null;
    const missing = match ? match.missing : [];
    const isFav = DataStore.data.favoriteRecipes.includes(recipe.id);
    
    const similar = RecipeLibrary.getAll().filter((r) => r.id !== recipe.id)
      .map((r) => ({ recipe: r, score: (r.category === recipe.category ? 3 : 0) + r.ingredients.filter((i) => recipe.ingredients.some((j) => normalizeText(i) === normalizeText(j))).length }))
      .sort((a, b) => b.score - a.score).slice(0, 3);
    
    $('#recipeDialogTitle').textContent = recipe.name;
    $('#recipeDialogBody').innerHTML = `
      <p class="recipe-meta">${escapeHtml(recipe.category)} · ⏱ ${recipe.time} min</p>
      <p class="muted">${escapeHtml(recipe.note || 'À adapter selon tes goûts.')}</p>
      <h4>Ingrédients</h4>
      <ul class="recipe-ingredients">
        ${recipe.ingredients.map((ing) => {
          const isMissing = match && !match.present.includes(ing);
          return `<li>${escapeHtml(ing)} ${isMissing ? '<span class="missing-label">· à acheter</span>' : ''}</li>`;
        }).join('')}
      </ul>
      ${missing.length ? `<button type="button" class="secondary-btn" id="recipeAddMissing" style="width: 100%; margin: 10px 0;">+ Ajouter les ${missing.length} manquant(s) aux courses</button>` : ''}
      <h4>Préparation</h4>
      <ol class="recipe-steps">
        ${(recipe.steps || ['Prépare les ingrédients.']).map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
      </ol>
      <div class="recipe-dialog-actions">
        <button type="button" class="secondary-btn" id="recipePlan">📅 Ajouter au menu</button>
        <button type="button" class="primary-btn" id="recipeFavorite">${isFav ? '♥ En favori' : '♡ Ajouter aux favoris'}</button>
      </div>
      ${similar.length ? `<div class="similar-recipes"><h4>Dans le même esprit</h4>${similar.map((s) => `<button type="button" data-related-recipe="${escapeHtml(s.recipe.id)}">${RecipeLibrary.getEmoji(s.recipe.category)} ${escapeHtml(s.recipe.name)}</button>`).join('')}</div>` : ''}
    `;
    
    $('#recipeDialog').showModal();
    
    $('#recipeFavorite').onclick = () => { RecipeLibrary.toggleFavorite(recipe.id); this.open(recipe.id); };
    $('#recipePlan').onclick = () => {
      const day = prompt('Pour quel jour ? (ex. Lundi soir)');
      if (day?.trim()) {
        DataStore.data.meals.push({ id: generateId(), day: day.trim(), name: recipe.name, note: `${recipe.time} min`, emoji: RecipeLibrary.getEmoji(recipe.category) });
        DataStore.save();
        Renderer.renderMeals();
        Renderer.renderDashboard();
        $('#recipeDialog').close();
        UI.toast('Ajouté au menu ✨');
      }
    };
    const addMissingBtn = $('#recipeAddMissing');
    if (addMissingBtn) addMissingBtn.onclick = () => { RecipeLibrary.addMissingToGroceries(recipe, missing); $('#recipeDialog').close(); };
    $$('[data-related-recipe]').forEach((btn) => btn.addEventListener('click', () => this.open(btn.dataset.relatedRecipe)));
  },
  close() { $('#recipeDialog').close(); },
};

const Actions = {
  addTask(name) {
    if (!name.trim()) return;
    DataStore.data.tasks.push({ id: generateId(), name: name.trim(), done: false });
    DataStore.save();
    Renderer.renderTasks();
    Renderer.renderDashboard();
    UI.toast('Tâche ajoutée ✨');
  },
  toggleTask(taskId, done) {
    const task = DataStore.data.tasks.find((t) => t.id === taskId);
    if (task) { task.done = done; DataStore.save(); Renderer.renderTasks(); Renderer.renderDashboard(); }
  },
  deleteItem(collection, id) {
    const item = DataStore.data[collection].find((x) => x.id === id);
    if (!item) return;
    if (collection === 'expenses') DataStore.data.spent = Math.max(0, DataStore.data.spent - Number(item.amount || 0));
    DataStore.data[collection] = DataStore.data[collection].filter((x) => x.id !== id);
    DataStore.save();
    Renderer.renderAll();
    UI.toast('Supprimé');
  },
  toggleGrocery(groceryId, done) {
    const grocery = DataStore.data.groceries.find((g) => g.id === groceryId);
    if (grocery) { grocery.done = done; DataStore.save(); Renderer.renderGroceries(); Renderer.renderDashboard(); }
  },
  toggleBill(billId, paid) {
    const bill = DataStore.data.bills.find((b) => b.id === billId);
    if (!bill) return;
    bill.paid = paid;
    if (paid && bill.recurrence === 'monthly' && !bill.nextCreated) {
      const nextDate = Calculations.getNextMonthDate(bill.date);
      if (nextDate) {
        DataStore.data.bills.push({ id: generateId(), name: bill.name, amount: Number(bill.amount) || 0, date: nextDate, paid: false, recurrence: 'monthly', reminderDays: Number(bill.reminderDays || 5), nextCreated: false });
        bill.nextCreated = true;
        UI.toast('Facture suivante créée ✨');
      }
    } else if (!paid) bill.nextCreated = false;
    DataStore.save();
    Renderer.renderBills();
    Renderer.renderDashboard();
  },
  saveBudget() {
    DataStore.data.budget = Number($('#monthlyBudget').value) || 0;
    DataStore.data.spent = Number($('#spentAmount').value) || 0;
    DataStore.save();
    Renderer.renderDashboard();
    Renderer.renderExpenses();
    UI.toast('Budget enregistré 💜');
  },
  addExpense(name, amount) {
    const numAmount = Number(amount);
    if (numAmount <= 0 || !name.trim()) return;
    DataStore.data.expenses.unshift({ id: generateId(), name: name.trim(), amount: numAmount });
    DataStore.data.spent += numAmount;
    DataStore.save();
    Renderer.renderExpenses();
    Renderer.renderDashboard();
    UI.toast('Dépense ajoutée');
  },
  addSavings(amount, date, note) {
    const numAmount = Number(amount);
    if (numAmount <= 0) return;
    DataStore.data.savings.push({ id: generateId(), amount: numAmount, date, note: note?.trim() || '' });
    DataStore.save();
    Renderer.renderSavings();
    Renderer.renderDashboard();
    UI.toast('Épargne enregistrée 💰');
  },
  clearBoughtGroceries() {
    const count = Calculations.getBoughtGroceries().length;
    if (!count) { UI.toast('Aucun article coché'); return; }
    DataStore.data.groceries = DataStore.data.groceries.filter((g) => !g.done);
    DataStore.save();
    Renderer.renderGroceries();
    Renderer.renderDashboard();
    UI.toast(`${count} article(s) retiré(s)`);
  },
  exportData() {
    DataStore.export();
    UI.toast('Export téléchargé !');
  },
  async importData(file) {
    const success = await DataStore.import(file);
    if (success) Renderer.renderAll();
  },
  confirmClearAll() {
    if (confirm('⚠️ Effacer TOUTES les données ?\n\nIrréversible. Exporte avant !')) {
      if (confirm('Dernière confirmation : effacer définitivement ?')) {
        DataStore.reset();
        Renderer.renderAll();
        UI.toast('Données effacées');
      }
    }
  },
};

const App = {
  init() {
    DataStore.load();
    ThemeManager.init();
    Renderer.renderAll();
    this.attachEvents();
    this.checkBillReminders();
    this.registerServiceWorker();
    console.log(`Life Manager v${APP_VERSION} initialisé`);
  },
  attachEvents() {
    $$('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        if (tab === 'more') UI.openMoreMenu(); else UI.showTab(tab);
      });
    });
    
    $('#closeMoreMenu')?.addEventListener('click', () => UI.closeMoreMenu());
    $('.more-menu-backdrop')?.addEventListener('click', () => UI.closeMoreMenu());
    
    $('#quickTaskForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#quickTask');
      Actions.addTask(input.value);
      input.value = '';
    });
    
    $('#taskForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('#taskInput');
      Actions.addTask(input.value);
      input.value = '';
    });
    
    $('#saveBudget')?.addEventListener('click', () => Actions.saveBudget());
    
    $('#expenseForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      Actions.addExpense($('#expenseName').value, $('#expenseValue').value);
      e.target.reset();
    });
    
    $('#savingsForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      Actions.addSavings($('#savingsAmount').value, $('#savingsDate').value, $('#savingsNote').value);
      e.target.reset();
      $('#savingsDate').value = new Date().toISOString().slice(0, 10);
    });
    
    const savingsDateInput = $('#savingsDate');
    if (savingsDateInput) savingsDateInput.value = new Date().toISOString().slice(0, 10);
    
    $('#addGroceryBtn')?.addEventListener('click', () => DialogManager.open('grocery'));
    $('#clearBought')?.addEventListener('click', () => Actions.clearBoughtGroceries());
    $('#addBillBtn')?.addEventListener('click', () => DialogManager.open('bill'));
    $('#addMealBtn')?.addEventListener('click', () => DialogManager.open('meal'));
    
    const debouncedRenderRecipes = debounce(() => Renderer.renderRecipes(), 200);
    $('#recipeSearch')?.addEventListener('input', debouncedRenderRecipes);
    $('#recipeCategory')?.addEventListener('change', () => Renderer.renderRecipes());
    $('#recipeTime')?.addEventListener('change', () => Renderer.renderRecipes());
    $('#fridgeIngredients')?.addEventListener('input', debouncedRenderRecipes);
    
    $('#clearFridge')?.addEventListener('click', () => {
      $('#fridgeIngredients').value = '';
      Renderer.renderRecipes();
    });
    
    $('#favoritesOnly')?.addEventListener('click', (e) => {
      e.currentTarget.classList.toggle('selected');
      e.currentTarget.textContent = e.currentTarget.classList.contains('selected') ? '♥ Favoris' : '♡ Favoris';
      Renderer.renderRecipes();
    });
    
    $('#recipeQuizGo')?.addEventListener('click', () => {
      $('#recipeCategory').value = $('#recipeQuizType').value;
      $('#recipeTime').value = $('#recipeQuizTime').value;
      Renderer.renderRecipes();
      $('#recipeResults')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    
    $('#recipeResults')?.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-recipe-fav]');
      const openBtn = e.target.closest('[data-recipe-open]');
      const addBtn = e.target.closest('[data-recipe-add]');
      if (favBtn) RecipeLibrary.toggleFavorite(favBtn.dataset.recipeFav);
      else if (openBtn) RecipeDialog.open(openBtn.dataset.recipeOpen);
      else if (addBtn) {
        const recipe = RecipeLibrary.getById(addBtn.dataset.recipeAdd);
        if (recipe) {
          const match = RecipeLibrary.matchWithFridge(recipe, Renderer.getFridgeItems());
          RecipeLibrary.addMissingToGroceries(recipe, match.missing);
        }
      }
    });
    
    $('#recipeDialogClose')?.addEventListener('click', () => RecipeDialog.close());
    $('#recipeDialog')?.addEventListener('cancel', (e) => { e.preventDefault(); RecipeDialog.close(); });
    
    $('#customRecipeForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#customRecipeName').value.trim();
      const ingredients = $('#customRecipeIngredients').value.split(/[,;\n]+/).map((x) => x.trim()).filter(Boolean);
      const stepsText = $('#customRecipeSteps').value.trim();
      if (!name || !ingredients.length) return;
      DataStore.data.customRecipes.push({
        id: 'custom-' + generateId(), name, category: 'Personnelle', time: 30, ingredients,
        steps: stepsText ? stepsText.split(/\n+/).filter(Boolean) : ['Prépare selon tes habitudes.'],
        note: 'Ta recette personnelle',
      });
      DataStore.save();
      Renderer.renderRecipes();
      e.target.reset();
      UI.toast('Recette enregistrée 💜');
    });
    
    $('#dialogClose')?.addEventListener('click', () => DialogManager.close());
    $('#dialogCancel')?.addEventListener('click', () => DialogManager.close());
    $('#itemDialog')?.addEventListener('cancel', (e) => { e.preventDefault(); DialogManager.close(); });
    $('#dialogForm')?.addEventListener('submit', (e) => DialogManager.submit(e));
    
    document.addEventListener('click', (e) => {
      const target = e.target.closest('button') || e.target;
      const editMap = { editTask: ['task', 'tasks'], editGrocery: ['grocery', 'groceries'], editBill: ['bill', 'bills'], editMeal: ['meal', 'meals'], editExpense: ['expense', 'expenses'], editSaving: ['saving', 'savings'] };
      for (const [dataAttr, [kind]] of Object.entries(editMap)) {
        const id = target.dataset[dataAttr];
        if (id) { DialogManager.open(kind, id); return; }
      }
      const deleteMap = { deleteTask: 'tasks', deleteGrocery: 'groceries', deleteBill: 'bills', deleteMeal: 'meals', deleteExpense: 'expenses', deleteSaving: 'savings' };
      for (const [dataAttr, collection] of Object.entries(deleteMap)) {
        const id = target.dataset[dataAttr];
        if (id) { Actions.deleteItem(collection, id); return; }
      }
    });
    
    document.addEventListener('change', (e) => {
      const target = e.target;
      if (target.dataset.task) Actions.toggleTask(target.dataset.task, target.checked);
      if (target.dataset.grocery) Actions.toggleGrocery(target.dataset.grocery, target.checked);
      if (target.dataset.bill) Actions.toggleBill(target.dataset.bill, target.checked);
    });
    
    $('#exportDataBtn')?.addEventListener('click', () => Actions.exportData());
    $('#importFileInput')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) { Actions.importData(file); e.target.value = ''; }
    });
    $('#clearAllDataBtn')?.addEventListener('click', () => Actions.confirmClearAll());
  },
  checkBillReminders() {
    const dueSoon = DataStore.data.bills.filter((b) => {
      if (b.paid) return false;
      const days = Calculations.daysUntil(b.date);
      if (days === null) return false;
      return days >= 0 && days <= Number(b.reminderDays ?? 5);
    });
    if (dueSoon.length) {
      setTimeout(() => UI.toast(`🧾 Rappel : ${dueSoon.length} facture(s) bientôt`, 4000), 1000);
    }
  },
  registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  },
};

document.addEventListener('DOMContentLoaded', () => App.init());
window.RECIPE_LIBRARY = [
  { name: 'Pâtes crémeuses au poulet', category: 'Pâtes', time: 25, ingredients: ['pâtes', 'poulet', 'crème', 'parmesan'] },
  { name: 'Spaghetti bolognaise', category: 'Pâtes', time: 30, ingredients: ['spaghetti', 'bœuf haché', 'tomate', 'oignon', 'parmesan'] },
  { name: 'Pâtes carbonara', category: 'Pâtes', time: 25, ingredients: ['spaghetti', 'lardons', 'œufs', 'parmesan'] },
  { name: 'Pâtes au pesto et poulet', category: 'Pâtes', time: 25, ingredients: ['pâtes', 'poulet', 'pesto', 'parmesan'] },
  { name: 'Penne au jambon et fromage', category: 'Pâtes', time: 20, ingredients: ['penne', 'jambon', 'crème', 'fromage'] },
  { name: 'Tagliatelles au saumon', category: 'Pâtes', time: 25, ingredients: ['tagliatelles', 'saumon', 'crème', 'citron'] },
  { name: 'Macaronis au fromage', category: 'Pâtes', time: 25, ingredients: ['macaronis', 'lait', 'cheddar', 'beurre'] },
  { name: 'Gnocchis à la crème et lardons', category: 'Pâtes', time: 20, ingredients: ['gnocchis', 'lardons', 'crème', 'parmesan'] },
  { name: 'Pâtes au thon et tomate', category: 'Pâtes', time: 20, ingredients: ['pâtes', 'thon', 'tomate', 'crème'] },
  { name: 'Pâtes au poulet et champignons', category: 'Pâtes', time: 25, ingredients: ['pâtes', 'poulet', 'champignons', 'crème'] },
  { name: 'Pâtes quatre fromages', category: 'Pâtes', time: 25, ingredients: ['pâtes', 'gorgonzola', 'parmesan', 'mozzarella', 'crème'] },
  { name: 'Pâtes aux boulettes', category: 'Pâtes', time: 35, ingredients: ['spaghetti', 'bœuf haché', 'tomate', 'parmesan', 'œuf'] },
  { name: 'Pâtes sauce tomate légumes', category: 'Pâtes', time: 30, ingredients: ['pâtes', 'tomate', 'carotte', 'courgette', 'crème'] },
  { name: 'Bolognaise aux légumes', category: 'Pâtes', time: 40, ingredients: ['bœuf haché', 'tomate', 'carotte', 'courgette', 'spaghetti'] },
  { name: 'Sauce crémeuse légumes et poulet', category: 'Pâtes', time: 30, ingredients: ['poulet', 'crème', 'carotte', 'courgette', 'pâtes'] },
  { name: 'Risotto au poulet', category: 'Riz', time: 35, ingredients: ['riz arborio', 'poulet', 'bouillon', 'parmesan', 'oignon'] },
  { name: 'Risotto aux champignons', category: 'Riz', time: 35, ingredients: ['riz arborio', 'champignons', 'bouillon', 'parmesan', 'oignon'] },
  { name: 'Riz sauté au poulet', category: 'Riz', time: 25, ingredients: ['riz', 'poulet', 'œufs', 'sauce soja', 'carotte'] },
  { name: 'Poulet curry et riz', category: 'Riz', time: 30, ingredients: ['poulet', 'riz', 'crème de coco', 'curry', 'oignon'] },
  { name: 'Poulet aigre-douce et riz', category: 'Riz', time: 30, ingredients: ['poulet', 'riz', 'sauce aigre-douce', 'poivron', 'ananas'] },
  { name: 'Boulettes sauce tomate et riz', category: 'Riz', time: 35, ingredients: ['bœuf haché', 'riz', 'tomate', 'chapelure', 'œuf'] },
  { name: 'Riz crémeux au jambon', category: 'Riz', time: 25, ingredients: ['riz', 'jambon', 'crème', 'fromage'] },
  { name: 'Paella simplifiée au poulet', category: 'Riz', time: 45, ingredients: ['riz', 'poulet', 'petits pois', 'poivron', 'bouillon'] },
  { name: 'Curry de pois chiches et riz', category: 'Riz', time: 30, ingredients: ['pois chiches', 'riz', 'tomate', 'lait de coco', 'curry'] },
  { name: 'Riz au thon gratiné', category: 'Riz', time: 30, ingredients: ['riz', 'thon', 'crème', 'fromage', 'maïs'] },
  { name: 'Lasagnes bolognaises', category: 'Four', time: 70, ingredients: ['feuilles de lasagne', 'bœuf haché', 'tomate', 'béchamel', 'fromage'] },
  { name: 'Gratin de pâtes au thon', category: 'Four', time: 35, ingredients: ['pâtes', 'thon', 'crème', 'tomate', 'fromage'] },
  { name: 'Hachis parmentier', category: 'Four', time: 55, ingredients: ['bœuf haché', 'pommes de terre', 'lait', 'beurre', 'oignon'] },
  { name: 'Gratin dauphinois', category: 'Four', time: 70, ingredients: ['pommes de terre', 'crème', 'lait', 'ail', 'fromage'] },
  { name: 'Pommes de terre farcies au jambon', category: 'Four', time: 55, ingredients: ['pommes de terre', 'jambon', 'crème', 'fromage'] },
  { name: 'Tartiflette', category: 'Four', time: 50, ingredients: ['pommes de terre', 'lardons', 'reblochon', 'oignon'] },
  { name: 'Raclette au four', category: 'Four', time: 35, ingredients: ['pommes de terre', 'fromage à raclette', 'jambon'] },
  { name: 'Poulet rôti et pommes grenailles', category: 'Four', time: 60, ingredients: ['poulet', 'pommes de terre', 'huile', 'herbes'] },
  { name: 'Poulet pané au four', category: 'Four', time: 35, ingredients: ['poulet', 'chapelure', 'parmesan', 'pommes de terre'] },
  { name: 'Pain de viande', category: 'Four', time: 60, ingredients: ['bœuf haché', 'œufs', 'chapelure', 'oignon', 'pommes de terre'] },
  { name: 'Quiche lorraine', category: 'Four', time: 45, ingredients: ['pâte brisée', 'lardons', 'œufs', 'crème', 'fromage'] },
  { name: 'Quiche poulet et fromage', category: 'Four', time: 45, ingredients: ['pâte brisée', 'poulet', 'œufs', 'crème', 'fromage'] },
  { name: 'Tarte tomate et mozzarella', category: 'Four', time: 35, ingredients: ['pâte feuilletée', 'tomate', 'mozzarella', 'moutarde'] },
  { name: 'Pizza jambon fromage', category: 'Four', time: 25, ingredients: ['pâte à pizza', 'tomate', 'jambon', 'mozzarella'] },
  { name: 'Pizza poulet barbecue', category: 'Four', time: 25, ingredients: ['pâte à pizza', 'poulet', 'sauce barbecue', 'mozzarella'] },
  { name: 'Gratin de chou-fleur', category: 'Four', time: 45, ingredients: ['chou-fleur', 'lait', 'farine', 'beurre', 'fromage'] },
  { name: 'Gratin de courgettes', category: 'Four', time: 40, ingredients: ['courgette', 'crème', 'œufs', 'fromage', 'chapelure'] },
  { name: 'Moussaka simplifiée', category: 'Four', time: 65, ingredients: ['aubergine', 'bœuf haché', 'tomate', 'béchamel', 'fromage'] },
  { name: 'Raviolis gratinés', category: 'Four', time: 30, ingredients: ['raviolis', 'tomate', 'mozzarella', 'parmesan'] },
  { name: 'Gratin de pommes de terre au poulet', category: 'Four', time: 50, ingredients: ['pommes de terre', 'poulet', 'crème', 'fromage'] },
  { name: 'Purée maison et saucisses', category: 'Classique', time: 30, ingredients: ['pommes de terre', 'saucisses', 'lait', 'beurre'] },
  { name: 'Steak haché, purée et sauce', category: 'Classique', time: 30, ingredients: ['steak haché', 'pommes de terre', 'lait', 'beurre', 'échalote'] },
  { name: 'Escalopes de poulet panées', category: 'Classique', time: 25, ingredients: ['poulet', 'chapelure', 'œufs', 'farine', 'pommes de terre'] },
  { name: 'Cordon bleu maison', category: 'Classique', time: 35, ingredients: ['poulet', 'jambon', 'fromage', 'chapelure', 'œufs'] },
  { name: 'Émincé de poulet à la moutarde', category: 'Classique', time: 25, ingredients: ['poulet', 'crème', 'moutarde', 'riz'] },
  { name: 'Poulet sauce champignons', category: 'Classique', time: 30, ingredients: ['poulet', 'champignons', 'crème', 'riz'] },
  { name: 'Poulet basquaise doux', category: 'Classique', time: 40, ingredients: ['poulet', 'poivron', 'tomate', 'riz', 'oignon'] },
  { name: 'Boulettes à la suédoise', category: 'Classique', time: 35, ingredients: ['bœuf haché', 'crème', 'bouillon', 'pommes de terre', 'chapelure'] },
  { name: 'Porc sauce moutarde', category: 'Classique', time: 30, ingredients: ['porc', 'crème', 'moutarde', 'riz'] },
  { name: 'Filet mignon sauce crème', category: 'Classique', time: 40, ingredients: ['filet mignon', 'crème', 'champignons', 'pommes de terre'] },
  { name: 'Côtelettes et pommes sautées', category: 'Classique', time: 30, ingredients: ['côtelettes de porc', 'pommes de terre', 'beurre', 'ail'] },
  { name: 'Burger maison chaud', category: 'Classique', time: 25, ingredients: ['pain burger', 'bœuf haché', 'cheddar', 'oignon', 'pommes de terre'] },
  { name: 'Polenta crémeuse et champignons', category: 'Classique', time: 30, ingredients: ['polenta', 'champignons', 'crème', 'parmesan'] },
  { name: 'Poulet à la crème et purée', category: 'Classique', time: 30, ingredients: ['poulet', 'crème', 'pommes de terre', 'lait', 'beurre'] },
  { name: 'Purée de carottes et pommes de terre', category: 'Classique', time: 30, ingredients: ['carotte', 'pommes de terre', 'lait', 'beurre'] },
  { name: 'Poulet au miel et soja', category: 'Asiatique', time: 25, ingredients: ['poulet', 'miel', 'sauce soja', 'riz', 'sésame'] },
  { name: 'Poulet tikka doux', category: 'Asiatique', time: 40, ingredients: ['poulet', 'yaourt', 'tomate', 'épices douces', 'riz'] },
  { name: 'Nouilles sautées au poulet', category: 'Asiatique', time: 25, ingredients: ['nouilles', 'poulet', 'sauce soja', 'carotte', 'poivron'] },
  { name: 'Nouilles sautées au bœuf', category: 'Asiatique', time: 25, ingredients: ['nouilles', 'bœuf', 'sauce soja', 'oignon', 'sésame'] },
  { name: 'Ramen express au poulet', category: 'Asiatique', time: 25, ingredients: ['nouilles', 'poulet', 'bouillon', 'œuf', 'sauce soja'] },
  { name: 'Bœuf teriyaki et riz', category: 'Asiatique', time: 25, ingredients: ['bœuf', 'sauce teriyaki', 'riz', 'sésame'] },
  { name: 'Sauté de porc au caramel', category: 'Asiatique', time: 35, ingredients: ['porc', 'sauce soja', 'sucre', 'ail', 'riz'] },
  { name: 'Nems au poulet et riz', category: 'Asiatique', time: 35, ingredients: ['feuilles de brick', 'poulet', 'vermicelles', 'carotte', 'riz'] },
  { name: 'Poisson pané et purée', category: 'Poisson', time: 25, ingredients: ['filets de poisson', 'chapelure', 'œufs', 'pommes de terre', 'lait'] },
  { name: 'Saumon au four et riz', category: 'Poisson', time: 30, ingredients: ['saumon', 'riz', 'citron', 'crème'] },
  { name: 'Cabillaud sauce citronnée', category: 'Poisson', time: 30, ingredients: ['cabillaud', 'crème', 'citron', 'pommes de terre'] },
  { name: 'Gratin de poisson et pommes de terre', category: 'Poisson', time: 45, ingredients: ['poisson blanc', 'pommes de terre', 'crème', 'fromage'] },
  { name: 'Crevettes à l\'ail et pâtes', category: 'Poisson', time: 20, ingredients: ['crevettes', 'pâtes', 'ail', 'crème', 'persil'] },
  { name: 'Curry de crevettes doux', category: 'Poisson', time: 25, ingredients: ['crevettes', 'lait de coco', 'curry doux', 'riz'] },
  { name: 'Soupe veloutée de potiron', category: 'Soupe', time: 35, ingredients: ['potiron', 'pommes de terre', 'bouillon', 'crème'] },
  { name: 'Soupe de tomate mixée', category: 'Soupe', time: 30, ingredients: ['tomate', 'oignon', 'bouillon', 'crème'] },
  { name: 'Velouté de courgettes', category: 'Soupe', time: 30, ingredients: ['courgette', 'pommes de terre', 'bouillon', 'fromage frais'] },
  { name: 'Soupe poireaux pommes de terre', category: 'Soupe', time: 35, ingredients: ['poireau', 'pommes de terre', 'bouillon', 'crème'] },
  { name: 'Velouté carotte coco', category: 'Soupe', time: 30, ingredients: ['carotte', 'lait de coco', 'bouillon', 'curry doux'] },
  { name: 'Omelette jambon fromage', category: 'Œufs', time: 15, ingredients: ['œufs', 'jambon', 'fromage', 'beurre'] },
  { name: 'Œufs cocotte à la crème', category: 'Œufs', time: 20, ingredients: ['œufs', 'crème', 'fromage', 'pain'] },
  { name: 'Frittata pommes de terre et fromage', category: 'Œufs', time: 25, ingredients: ['œufs', 'pommes de terre', 'fromage', 'oignon'] },
  { name: 'Crêpes jambon fromage béchamel', category: 'Œufs', time: 35, ingredients: ['farine', 'lait', 'œufs', 'jambon', 'fromage'] },
  { name: 'Wraps chauds au poulet', category: 'Wraps', time: 20, ingredients: ['tortillas', 'poulet', 'fromage', 'crème', 'épices douces'] },
  { name: 'Quesadillas au bœuf', category: 'Wraps', time: 20, ingredients: ['tortillas', 'bœuf haché', 'cheddar', 'tomate'] },
  { name: 'Burritos au poulet', category: 'Wraps', time: 30, ingredients: ['tortillas', 'poulet', 'riz', 'haricots rouges', 'fromage'] },
  { name: 'Fajitas de poulet douces', category: 'Wraps', time: 25, ingredients: ['tortillas', 'poulet', 'poivron', 'oignon', 'fromage'] },
  { name: 'Chili con carne doux', category: 'Mijoté', time: 40, ingredients: ['bœuf haché', 'haricots rouges', 'tomate', 'maïs', 'riz'] },
  { name: 'Saucisses et lentilles', category: 'Mijoté', time: 45, ingredients: ['saucisses', 'lentilles', 'carotte', 'oignon', 'bouillon'] },
  { name: 'Couscous chaud au poulet', category: 'Mijoté', time: 55, ingredients: ['semoule', 'poulet', 'carotte', 'courgette', 'pois chiches'] },
  { name: 'Semoule aux boulettes', category: 'Mijoté', time: 40, ingredients: ['semoule', 'boulettes', 'tomate', 'pois chiches', 'carotte'] },
  { name: 'Bœuf stroganoff', category: 'Mijoté', time: 40, ingredients: ['bœuf', 'champignons', 'crème', 'moutarde', 'riz'] },
  { name: 'Gâteau chaud au chocolat', category: 'Dessert', time: 40, ingredients: ['chocolat', 'beurre', 'œufs', 'sucre', 'farine'] },
  { name: 'Crumble pommes cannelle', category: 'Dessert', time: 40, ingredients: ['pommes', 'farine', 'beurre', 'sucre', 'cannelle'] },
  { name: 'Riz au lait vanillé', category: 'Dessert', time: 40, ingredients: ['riz rond', 'lait', 'sucre', 'vanille'] },
  { name: 'Pain perdu chaud', category: 'Dessert', time: 15, ingredients: ['pain', 'lait', 'œufs', 'sucre', 'cannelle'] },
  { name: 'Crêpes sucrées', category: 'Dessert', time: 30, ingredients: ['farine', 'lait', 'œufs', 'sucre', 'beurre'] },
  { name: 'Moelleux au chocolat', category: 'Dessert', time: 25, ingredients: ['chocolat', 'beurre', 'œufs', 'sucre', 'farine'] },
  { name: 'Pommes au four', category: 'Dessert', time: 35, ingredients: ['pommes', 'beurre', 'sucre', 'cannelle'] },
  { name: 'Clafoutis aux pommes', category: 'Dessert', time: 45, ingredients: ['pommes', 'œufs', 'lait', 'farine', 'sucre'] },
  { name: 'Gaufres maison', category: 'Dessert', time: 25, ingredients: ['farine', 'lait', 'œufs', 'beurre', 'sucre'] },
  { name: 'Pancakes salés au jambon', category: 'Dessert', time: 25, ingredients: ['farine', 'lait', 'œufs', 'jambon', 'fromage'] },
].map((r) => ({
  ...r,
  id: r.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
  hot: r.category !== 'Dessert',
  steps: getDefaultSteps(r.category),
  note: r.category === 'Dessert' ? 'Dessert gourmand à adapter.' : 'Recette chaude, à adapter selon tes goûts.',
}));

function getDefaultSteps(category) {
  const stepsByCategory = {
    'Pâtes': ['Fais cuire les pâtes dans l\'eau bouillante salée.', 'Fais revenir les ingrédients dans une poêle.', 'Ajoute la sauce et mélange avec les pâtes.', 'Rectifie l\'assaisonnement et sers chaud.'],
    'Riz': ['Fais cuire le riz selon le paquet.', 'Fais revenir les ingrédients dans une poêle.', 'Ajoute les épices et un peu de bouillon.', 'Laisse cuire et sers avec le riz.'],
    'Four': ['Préchauffe le four à 180°C.', 'Prépare les ingrédients dans un plat.', 'Ajoute la sauce ou la garniture.', 'Enfourne 25 à 45 minutes.'],
    'Soupe': ['Épluche et coupe les légumes.', 'Fais revenir l\'oignon puis ajoute les ingrédients.', 'Laisse mijoter jusqu\'à tendreté.', 'Mixe finement, ajoute la crème et sers.'],
    'Asiatique': ['Prépare le riz ou les nouilles.', 'Fais saisir la viande dans une poêle chaude.', 'Ajoute la sauce et les garnitures.', 'Sers immédiatement.'],
    'Poisson': ['Prépare le poisson et les accompagnements.', 'Fais cuire le riz ou les pommes de terre.', 'Fais cuire le poisson à la poêle ou au four.', 'Ajoute la sauce et sers chaud.'],
    'Dessert': ['Préchauffe le four à 180°C si nécessaire.', 'Mélange les ingrédients dans l\'ordre.', 'Fais cuire selon la texture souhaitée.', 'Laisse reposer avant de déguster.'],
  };
  return stepsByCategory[category] || ['Prépare les ingrédients.', 'Fais dorer dans une poêle.', 'Ajoute la sauce et les épices.', 'Prépare l\'accompagnement et sers.'];
}
const CACHE_VERSION = 'v9.0.0';
const CACHE_NAME = `life-manager-${CACHE_VERSION}`;

const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './recipes.js',
  './manifest.webmanifest',
  './icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS_TO_CACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }
  
  event.respondWith(
    caches.match(event.request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          fetch(event.request).then((response) => {
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, response));
          }).catch(() => {});
          return cachedResponse;
        }
        return fetch(event.request)
          .then((response) => {
            if (!response || response.status !== 200 || response.type === 'error') return response;
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            return response;
          })
          .catch(() => {
            if (event.request.mode === 'navigate') {
              return caches.match('./index.html');
            }
          });
      })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
{
  "name": "Life Manager — Ton quotidien organisé",
  "short_name": "Life Manager",
  "description": "Ton assistant personnel pour organiser ta vie.",
  "start_url": "./index.html",
  "display": "standalone",
  "orientation": "portrait-primary",
  "background_color": "#faf9fd",
  "theme_color": "#7357d8",
  "lang": "fr",
  "scope": "./",
  "icons": [
    {
      "src": "icon.svg",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ],
  "categories": ["productivity", "lifestyle"]
}
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#7357d8;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#9d7ff0;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="110" fill="url(#grad)"/>
  <text x="256" y="290" font-size="220" text-anchor="middle" dominant-baseline="middle">✦</text>
  <text x="256" y="400" font-size="80" text-anchor="middle" fill="white" font-family="system-ui, sans-serif" font-weight="900">LM</text>
</svg>