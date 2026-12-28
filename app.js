/* ==========================================================================
   LIFE MANAGER — Application principale
   Version optimisée et restructurée
   ========================================================================== */

'use strict';

/* ==========================================================================
   CONSTANTES & CONFIGURATION
   ========================================================================== */

const STORAGE_KEY = 'life-manager-local-v1';
const THEME_KEY = 'life-manager-theme';
const APP_VERSION = '9.1.0';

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
  fridgeItems: [],
};

/* ==========================================================================
   UTILITAIRES GÉNÉRAUX
   ========================================================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const fmtCurrency = (n) =>
  new Intl.NumberFormat('fr-BE', { style: 'currency', currency: 'EUR' }).format(Number(n) || 0);

const fmtDate = (dateStr) => {
  if (!dateStr) return 'Date non définie';
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('fr-BE', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const generateId = () => Math.random().toString(36).slice(2, 10);

const escapeHtml = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));

const normalizeText = (str) =>
  String(str || '')
    .toLocaleLowerCase('fr')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/s$/, '');

const debounce = (fn, delay = 150) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

/* ==========================================================================
   GESTION DES DONNÉES (localStorage)
   ========================================================================== */

const DataStore = {
  data: { ...DEFAULT_DATA },

  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      this.data = { ...DEFAULT_DATA, ...saved };
    } catch (e) {
      console.warn('Erreur de lecture des données, utilisation des valeurs par défaut.', e);
      this.data = { ...DEFAULT_DATA };
    }
    return this.data;
  },

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      return true;
    } catch (e) {
      console.error('Erreur de sauvegarde des données.', e);
      UI.toast('Erreur de sauvegarde !');
      return false;
    }
  },

  reset() {
    this.data = { ...DEFAULT_DATA };
    this.save();
  },

  export() {
    const exportData = {
      ...this.data,
      _exportDate: new Date().toISOString(),
      _appVersion: APP_VERSION,
    };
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
      // Validation basique
      if (typeof imported !== 'object' || imported === null) {
        throw new Error('Format de fichier invalide');
      }
      this.data = { ...DEFAULT_DATA, ...imported };
      // Retirer les métadonnées d'export
      delete this.data._exportDate;
      delete this.data._appVersion;
      this.save();
      UI.toast('Données importées avec succès !');
      return true;
    } catch (e) {
      console.error('Erreur d\'import:', e);
      UI.toast('Erreur : fichier invalide');
      return false;
    }
  },
};

/* ==========================================================================
   GESTION DU THÈME
   ========================================================================== */

const ThemeManager = {
  init() {
    const toggle = $('#themeToggle');
    const icon = toggle?.querySelector('.theme-icon');
    
    // Appliquer le thème sauvegardé
    const saved = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    this.setTheme(theme);
    
    // Écouter les changements
    toggle?.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme;
      const next = current === 'dark' ? 'light' : 'dark';
      this.setTheme(next);
      localStorage.setItem(THEME_KEY, next);
    });
    
    // Écouter les changements système
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem(THEME_KEY)) {
        this.setTheme(e.matches ? 'dark' : 'light');
      }
    });
  },

  setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const icon = $('#themeToggle .theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
    
    // Mettre à jour la meta theme-color
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = theme === 'dark' ? '#16141f' : '#7357d8';
    }
  },
};

/* ==========================================================================
   GESTION DE L'INTERFACE (UI)
   ========================================================================== */

const UI = {
  toastTimer: null,
  currentTab: 'home',

  toast(message, duration = 2000) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
  },

  showTab(tab) {
    this.currentTab = tab;
    
    // Gérer le menu "Plus"
    const moreTabs = ['bills', 'savings', 'tasks', 'settings'];
    const isMoreTab = moreTabs.includes(tab);
    
    // Masquer toutes les vues
    $$('.view').forEach((v) => v.classList.add('hidden'));
    
    // Afficher la vue demandée
    if (tab === 'home') {
      $$('main > section:not(.view)').forEach((v) => v.classList.remove('hidden'));
    } else {
      $$('main > section:not(.view)').forEach((v) => v.classList.add('hidden'));
      const view = $(`#view-${tab}`);
      if (view) view.classList.remove('hidden');
    }
    
    // Mettre à jour la navigation
    $$('.nav-item').forEach((item) => {
      item.classList.toggle('active', item.dataset.tab === tab || 
        (tab === 'home' && item.dataset.tab === 'home') ||
        (isMoreTab && item.dataset.tab === 'more')
      );
    });
    
    // Fermer le menu "Plus" si ouvert
    this.closeMoreMenu();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  openMoreMenu() {
    $('#moreMenu')?.classList.remove('hidden');
  },

  closeMoreMenu() {
    $('#moreMenu')?.classList.add('hidden');
  },
};

/* ==========================================================================
   CALCULS MÉTIERS
   ========================================================================== */

const Calculations = {
  getBudgetRemaining() {
    return DataStore.data.budget - DataStore.data.spent;
  },

  getUnpaidBills() {
    return DataStore.data.bills.filter((b) => !b.paid);
  },

  getMonthlyBillsTotal() {
    return DataStore.data.bills
      .filter((b) => b.recurrence === 'monthly' && (!b.paid || !b.nextCreated))
      .reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
  },

  getUnpaidBillsTotal() {
    return this.getUnpaidBills().reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
  },

  getActiveGroceries() {
    return DataStore.data.groceries.filter((g) => !g.done);
  },

  getBoughtGroceries() {
    return DataStore.data.groceries.filter((g) => g.done);
  },

  getPendingTasks() {
    return DataStore.data.tasks.filter((t) => !t.done);
  },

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

/* ==========================================================================
   RENDU DE L'INTERFACE
   ========================================================================== */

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
    this.renderFridge();
  },

  renderDashboard() {
    const data = DataStore.data;
    
    // Date du jour
    const today = new Date();
    const dateLabel = today.toLocaleDateString('fr-BE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
    $('#todayLabel').textContent = dateLabel.charAt(0).toUpperCase() + dateLabel.slice(1);
    
    // Emoji de bienvenue selon l'heure
    const hour = today.getHours();
    const emoji = hour < 12 ? '☀️' : hour < 18 ? '🌤️' : '🌙';
    $('#welcomeEmoji').textContent = emoji;
    
    // Cartes résumé
    $('#budgetLeft').textContent = fmtCurrency(Calculations.getBudgetRemaining());
    $('#budgetHint').textContent = data.budget
      ? `sur ${fmtCurrency(data.budget)}`
      : 'Définis ton budget';
    
    $('#billCount').textContent = Calculations.getUnpaidBills().length;
    $('#groceryCount').textContent = Calculations.getActiveGroceries().length;
    $('#taskCount').textContent = Calculations.getPendingTasks().length;
    
    // Aperçu des repas
    const mealsHtml = data.meals.slice(0, 4).map((m) => `
      <div class="meal-row">
        <div class="meal-emoji">${escapeHtml(m.emoji || '🍽️')}</div>
        <div>
          <strong>${escapeHtml(m.day)} · ${escapeHtml(m.name)}</strong>
          <small>${escapeHtml(m.note || '')}</small>
        </div>
      </div>
    `).join('') || '<p class="muted">Ton menu attend ses premières idées. Ajoute un repas dans l\'onglet Repas.</p>';
    $('#mealPreview').innerHTML = mealsHtml;
    
    // Aperçu des tâches
    const tasksHtml = Calculations.getPendingTasks().slice(0, 4).map((t) => `
      <label class="task-row">
        <input type="checkbox" data-task="${t.id}">
        <span>${escapeHtml(t.name)}</span>
      </label>
    `).join('') || '<p class="muted">Rien d\'urgent. Profite de ce moment ! 🌼</p>';
    $('#taskPreview').innerHTML = tasksHtml;
  },

  renderTasks() {
    const tasks = DataStore.data.tasks;
    const html = tasks.map((t) => `
      <label class="task-row ${t.done ? 'done' : ''}">
        <input type="checkbox" data-task="${t.id}" ${t.done ? 'checked' : ''}>
        <span>${escapeHtml(t.name)}</span>
        <button type="button" class="edit-btn" data-edit-task="${t.id}" aria-label="Modifier">✎</button>
        <button type="button" class="delete-btn" data-delete-task="${t.id}" aria-label="Supprimer">×</button>
      </label>
    `).join('') || '<p class="muted">Aucune tâche pour le moment.</p>';
    $('#taskList').innerHTML = html;
  },

  renderMeals() {
    const meals = DataStore.data.meals;
    const html = meals.map((m) => `
      <div class="list-row">
        <div class="meal-emoji">${escapeHtml(m.emoji || '🍽️')}</div>
        <div class="row-main">
          <strong>${escapeHtml(m.day)} · ${escapeHtml(m.name)}</strong>
          <small>${escapeHtml(m.note || '')}</small>
        </div>
        <button type="button" class="edit-btn" data-edit-meal="${m.id}" aria-label="Modifier">✎</button>
        <button type="button" class="delete-btn" data-delete-meal="${m.id}" aria-label="Supprimer">×</button>
      </div>
    `).join('') || '<p class="muted">Ajoute tes repas de la semaine.</p>';
    $('#mealList').innerHTML = html;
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
      html = '<p class="muted">Ta liste de courses est vide. Ajoute un article ou sélectionne une recette ! 🛒</p>';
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
        <button type="button" class="edit-btn" data-edit-grocery="${g.id}" aria-label="Modifier">✎</button>
        <button type="button" class="delete-btn" data-delete-grocery="${g.id}" aria-label="Supprimer">×</button>
      </div>
    `;
  },

  renderBills() {
    const data = DataStore.data;
    
    // Totaux
    $('#billMonthlyTotal').textContent = fmtCurrency(Calculations.getMonthlyBillsTotal());
    $('#billAnnualTotal').textContent = fmtCurrency(Calculations.getMonthlyBillsTotal() * 12);
    $('#billUnpaidTotal').textContent = fmtCurrency(Calculations.getUnpaidBillsTotal());
    
    const unpaidCount = Calculations.getUnpaidBills().length;
    $('#billUnpaidCount').textContent = `${unpaidCount} facture${unpaidCount > 1 ? 's' : ''} à régler`;
    
    // Liste
    const html = data.bills.map((b) => {
      const daysLeft = Calculations.daysUntil(b.date);
      const reminderDays = Number(b.reminderDays ?? 5);
      let statusText = '';
      
      if (b.paid) {
        statusText = 'Payée ✓';
      } else if (daysLeft === null) {
        statusText = 'Date non définie';
      } else if (daysLeft < 0) {
        statusText = `En retard de ${Math.abs(daysLeft)} jour(s)`;
      } else if (daysLeft === 0) {
        statusText = 'À payer aujourd\'hui !';
      } else if (daysLeft <= reminderDays) {
        statusText = `Dans ${daysLeft} jour(s) · rappel`;
      } else {
        statusText = `Dans ${daysLeft} jour(s)`;
      }
      
      return `
        <div class="list-row">
          <label class="checkline">
            <input type="checkbox" data-bill="${b.id}" ${b.paid ? 'checked' : ''}>
            <span>
              <strong>${escapeHtml(b.name)}</strong>
              <small>
                ${b.date ? fmtDate(b.date) : 'Sans date'} · ${fmtCurrency(b.amount)} · ${statusText}
                ${b.recurrence === 'monthly' ? ' · ↻ Mensuelle' : ''}
              </small>
            </span>
          </label>
          <button type="button" class="edit-btn" data-edit-bill="${b.id}" aria-label="Modifier">✎</button>
          <button type="button" class="delete-btn" data-delete-bill="${b.id}" aria-label="Supprimer">×</button>
        </div>
      `;
    }).join('') || '<p class="muted">Aucune facture enregistrée.</p>';
    
    $('#billList').innerHTML = html;
  },

  renderExpenses() {
    const expenses = DataStore.data.expenses;
    const html = expenses.map((e) => `
      <div class="list-row">
        <div class="row-main">
          <strong>${escapeHtml(e.name)}</strong>
        </div>
        <strong style="color: var(--danger)">− ${fmtCurrency(e.amount)}</strong>
        <button type="button" class="edit-btn" data-edit-expense="${e.id}" aria-label="Modifier">✎</button>
        <button type="button" class="delete-btn" data-delete-expense="${e.id}" aria-label="Supprimer">×</button>
      </div>
    `).join('') || '<p class="muted">Aucune dépense enregistrée.</p>';
    
    $('#expenseList').innerHTML = html;
    
    // Mise à jour du budget
    $('#budgetResult').textContent = fmtCurrency(Calculations.getBudgetRemaining());
    $('#monthlyBudget').value = DataStore.data.budget || '';
    $('#spentAmount').value = DataStore.data.spent || '';
  },

  renderSavings() {
    const entries = DataStore.data.savings;
    const now = new Date();
    
    // Totaux
    $('#savingsTotal').textContent = fmtCurrency(Calculations.getSavingsTotal());
    $('#savingsMonthTotal').textContent = fmtCurrency(
      Calculations.getSavingsForMonth(now.getFullYear(), now.getMonth())
    );
    $('#savingsMonthLabel').textContent = now.toLocaleDateString('fr-BE', {
      month: 'long',
      year: 'numeric',
    });
    
    // Graphique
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
    
    // Historique
    const sorted = [...entries].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    $('#savingsEntryCount').textContent = `${entries.length} versement${entries.length > 1 ? 's' : ''}`;
    
    $('#savingsList').innerHTML = sorted.map((s) => `
      <div class="list-row savings-row">
        <div class="row-main">
          <strong>+ ${fmtCurrency(s.amount)}</strong>
          <small>
            ${s.date ? fmtDate(s.date) : 'Sans date'}
            ${s.note ? ' · ' + escapeHtml(s.note) : ''}
          </small>
        </div>
        <button type="button" class="edit-btn" data-edit-saving="${s.id}" aria-label="Modifier">✎</button>
        <button type="button" class="delete-btn" data-delete-saving="${s.id}" aria-label="Supprimer">×</button>
      </div>
    `).join('') || '<p class="muted">Aucune somme enregistrée. Ajoute ton premier versement ! 🌱</p>';
  },

  getFridgeExpiryInfo(item) {
    const days = Calculations.daysUntil(item.expiryDate);
    if (days === null) return { days: null, label: 'Sans date de péremption', className: '' };
    if (days < 0) return { days, label: `Expiré depuis ${Math.abs(days)} j`, className: 'expired' };
    if (days === 0) return { days, label: "Expire aujourd'hui !", className: 'today' };
    if (days <= 3) return { days, label: `Expire dans ${days} j`, className: 'soon' };
    return { days, label: `Expire le ${fmtDate(item.expiryDate)}`, className: 'ok' };
  },

  renderFridge() {
    const items = DataStore.data.fridgeItems || [];
    const withInfo = items.map((item) => ({ item, info: this.getFridgeExpiryInfo(item) }));
    
    // Tri : par date de péremption croissante, sans date à la fin
    withInfo.sort((a, b) => {
      if (a.info.days === null && b.info.days === null) return 0;
      if (a.info.days === null) return 1;
      if (b.info.days === null) return -1;
      return a.info.days - b.info.days;
    });
    
    const expiringSoon = withInfo.filter((x) => x.info.days !== null && x.info.days <= 3).length;
    $('#fridgeTotal').textContent = items.length;
    $('#fridgeExpiring').textContent = expiringSoon;
    
    $('#fridgeList').innerHTML = withInfo.map(({ item, info }) => `
      <div class="list-row fridge-row">
        <div class="meal-emoji">${escapeHtml(item.emoji || '🧊')}</div>
        <div class="row-main">
          <strong>${escapeHtml(item.name)}</strong>
          <small>
            ${item.qty ? escapeHtml(item.qty) + ' · ' : ''}
            <span class="expiry-badge ${info.className}">${escapeHtml(info.label)}</span>
          </small>
        </div>
        <button type="button" class="edit-btn" data-edit-fridge="${item.id}" aria-label="Modifier">✎</button>
        <button type="button" class="delete-btn" data-delete-fridge="${item.id}" aria-label="Supprimer">×</button>
      </div>
    `).join('') || '<p class="muted">Ton frigo est vide. Ajoute tes premiers articles ! 🧊</p>';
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
      const matchesCategory = category === 'all' || r.category === category;
      const matchesTime = maxTime === 'all' || r.time <= Number(maxTime);
      const matchesFav = !favOnly || DataStore.data.favoriteRecipes.includes(r.id);
      const matchesQuery = !query || normalizeText(r.name + ' ' + r.ingredients.join(' ')).includes(query);
      return matchesCategory && matchesTime && matchesFav && matchesQuery;
    });
    
    // Tri par ingrédients du frigo
    if (fridgeItems.length) {
      recipes.sort((a, b) => {
        const matchA = RecipeLibrary.matchWithFridge(a, fridgeItems);
        const matchB = RecipeLibrary.matchWithFridge(b, fridgeItems);
        return (matchB.present - matchA.present) ||
               (matchA.missing.length - matchB.missing.length) ||
               (a.time - b.time);
      });
    }
    
    $('#recipeCount').textContent = `${recipes.length} recette${recipes.length > 1 ? 's' : ''}`;
    
    host.innerHTML = recipes.map((r) => {
      const match = fridgeItems.length ? RecipeLibrary.matchWithFridge(r, fridgeItems) : null;
      const isFav = DataStore.data.favoriteRecipes.includes(r.id);
      const missing = match ? match.missing : [];
      
      let statusText = `${r.ingredients.length} ingrédients`;
      if (match) {
        statusText = missing.length
          ? `${match.present}/${r.ingredients.length} ingrédients · ${missing.length} manquant(s)`
          : '✓ Tous les ingrédients disponibles';
      }
      
      return `
        <article class="recipe-card">
          <button type="button" class="recipe-fav ${isFav ? 'is-fav' : ''}" 
                  data-recipe-fav="${escapeHtml(r.id)}" aria-label="Favori">
            ${isFav ? '♥' : '♡'}
          </button>
          <button type="button" class="recipe-card-main" data-recipe-open="${escapeHtml(r.id)}">
            <span class="recipe-emoji">${RecipeLibrary.getEmoji(r.category)}</span>
            <strong>${escapeHtml(r.name)}</strong>
            <small>${escapeHtml(r.category)} · ${r.time} min</small>
            <span class="recipe-status ${match && !missing.length ? 'ready' : ''}">${escapeHtml(statusText)}</span>
          </button>
          ${match && missing.length ? `
            <button type="button" class="add-missing" data-recipe-add="${escapeHtml(r.id)}">
              + Courses (${missing.length})
            </button>
          ` : ''}
        </article>
      `;
    }).join('') || '<p class="muted" style="grid-column: 1/-1; padding: 20px; text-align: center;">Aucune recette ne correspond. Essaie d\'autres filtres.</p>';
  },

  getFridgeItems() {
    return $('#fridgeIngredients').value
      .split(/[,;\n]+/)
      .map((x) => normalizeText(x))
      .filter(Boolean);
  },
};

/* ==========================================================================
   BIBLIOTHÈQUE DE RECETTES
   ========================================================================== */

const RecipeLibrary = {
  getAll() {
    return [...(window.RECIPE_LIBRARY || []), ...(DataStore.data.customRecipes || [])];
  },

  getById(id) {
    return this.getAll().find((r) => r.id === id);
  },

  getEmoji(category) {
    const emojis = {
      'Dessert': '🍰',
      'Poisson': '🐟',
      'Soupe': '🥣',
      'Pâtes': '🍝',
      'Riz': '🍚',
      'Asiatique': '🥢',
      'Four': '🧀',
      'Wraps': '🌯',
      'Œufs': '🥚',
      'Personnelle': '✍️',
    };
    return emojis[category] || '🍲';
  },

  matchWithFridge(recipe, fridgeItems) {
    const present = [];
    const missing = [];
    
    recipe.ingredients.forEach((ing) => {
      const normalized = normalizeText(ing);
      const available = fridgeItems.some((item) =>
        item === normalized || item.includes(normalized) || normalized.includes(item)
      );
      if (available) present.push(ing);
      else missing.push(ing);
    });
    
    return { present, missing };
  },

  toggleFavorite(recipeId) {
    const favorites = DataStore.data.favoriteRecipes;
    const index = favorites.indexOf(recipeId);
    if (index >= 0) {
      favorites.splice(index, 1);
    } else {
      favorites.push(recipeId);
    }
    DataStore.save();
    Renderer.renderRecipes();
  },

  addMissingToGroceries(recipe, missing) {
    let added = 0;
    missing.forEach((name) => {
      const exists = DataStore.data.groceries.some((g) =>
        normalizeText(g.name) === normalizeText(name) && !g.done
      );
      if (!exists) {
        DataStore.data.groceries.push({
          id: generateId(),
          name,
          qty: `Pour : ${recipe.name}`,
          done: false,
        });
        added++;
      }
    });
    DataStore.save();
    Renderer.renderGroceries();
    Renderer.renderDashboard();
    UI.toast(added ? `${added} ingrédient(s) ajouté(s) aux courses 🛒` : 'Déjà dans tes courses');
  },
};

/* ==========================================================================
   DIALOGUES
   ========================================================================== */

const DialogManager = {
  currentHandler: null,
  
  open(kind, itemId = null) {
    const collections = {
      meal: 'meals',
      grocery: 'groceries',
      bill: 'bills',
      task: 'tasks',
      expense: 'expenses',
      saving: 'savings',
    };
    
    const collection = collections[kind];
    const existing = itemId && collection 
      ? DataStore.data[collection].find((x) => x.id === itemId) 
      : null;
    
    let title = '';
    let fieldsHtml = '';
    let handler = null;
    
    switch (kind) {
      case 'task':
        title = existing ? 'Modifier la tâche' : 'Ajouter une tâche';
        fieldsHtml = this.fieldHtml('Tâche', 'name', 'text', 'Ex. appeler le propriétaire', true, existing?.name);
        handler = (values) => {
          if (existing) existing.name = values.name;
          else DataStore.data.tasks.push({ id: generateId(), name: values.name, done: false });
        };
        break;
      
      case 'grocery':
        title = existing ? 'Modifier l\'article' : 'Ajouter un article';
        fieldsHtml = this.fieldHtml('Article', 'name', 'text', 'Ex. tomates', true, existing?.name) +
                     this.fieldHtml('Quantité (facultatif)', 'qty', 'text', 'Ex. 4 pièces', false, existing?.qty);
        handler = (values) => {
          if (existing) Object.assign(existing, values);
          else DataStore.data.groceries.push({ id: generateId(), ...values, done: false });
        };
        break;
      
      case 'meal':
        title = existing ? 'Modifier le repas' : 'Ajouter un repas';
        fieldsHtml = this.fieldHtml('Jour', 'day', 'text', 'Lundi', true, existing?.day) +
                     this.fieldHtml('Repas', 'name', 'text', 'Ex. curry de légumes', true, existing?.name) +
                     this.fieldHtml('Note (facultatif)', 'note', 'text', 'Ingrédients ou idée', false, existing?.note) +
                     this.fieldHtml('Emoji', 'emoji', 'text', '🍝', false, existing?.emoji);
        handler = (values) => {
          if (existing) Object.assign(existing, values);
          else DataStore.data.meals.push({ id: generateId(), ...values });
        };
        break;
      
      case 'bill':
        title = existing ? 'Modifier la facture' : 'Ajouter une facture';
        fieldsHtml = this.fieldHtml('Nom', 'name', 'text', 'Ex. loyer', true, existing?.name) +
                     this.fieldHtml('Montant (€)', 'amount', 'number', '85', true, existing?.amount) +
                     this.fieldHtml('Prochaine échéance', 'date', 'date', '', false, existing?.date) +
                     `<label class="dialog-field">Récurrence
                        <select name="recurrence">
                          <option value="monthly" ${!existing || existing.recurrence === 'monthly' ? 'selected' : ''}>Mensuelle</option>
                          <option value="none" ${existing?.recurrence === 'none' ? 'selected' : ''}>Ponctuelle</option>
                        </select>
                      </label>` +
                     `<label class="dialog-field">Rappel avant
                        <select name="reminderDays">
                          <option value="1" ${Number(existing?.reminderDays) === 1 ? 'selected' : ''}>1 jour</option>
                          <option value="5" ${!existing || Number(existing?.reminderDays || 5) === 5 ? 'selected' : ''}>5 jours</option>
                          <option value="7" ${Number(existing?.reminderDays) === 7 ? 'selected' : ''}>7 jours</option>
                        </select>
                      </label>`;
        handler = (values) => {
          const billData = {
            name: values.name,
            amount: Number(values.amount),
            date: values.date,
            recurrence: values.recurrence || 'monthly',
            reminderDays: Number(values.reminderDays || 5),
          };
          if (existing) Object.assign(existing, billData, { nextCreated: false });
          else DataStore.data.bills.push({ id: generateId(), ...billData, paid: false, nextCreated: false });
        };
        break;
      
      case 'expense':
        title = existing ? 'Modifier la dépense' : 'Ajouter une dépense';
        fieldsHtml = this.fieldHtml('Nom', 'name', 'text', 'Ex. courses', true, existing?.name) +
                     this.fieldHtml('Montant (€)', 'amount', 'number', '25', true, existing?.amount);
        handler = (values) => {
          const amount = Number(values.amount);
          if (existing) {
            DataStore.data.spent += amount - Number(existing.amount);
            Object.assign(existing, { name: values.name, amount });
          } else {
            DataStore.data.expenses.unshift({ id: generateId(), name: values.name, amount });
            DataStore.data.spent += amount;
          }
        };
        break;
      
      case 'fridge':
        title = existing ? "Modifier l'article du frigo" : 'Ajouter un article au frigo';
        fieldsHtml = this.fieldHtml('Article', 'name', 'text', 'Ex. yaourts', true, existing?.name) +
                     this.fieldHtml('Quantité (facultatif)', 'qty', 'text', 'Ex. 4 pièces', false, existing?.qty) +
                     this.fieldHtml('Date de péremption (facultatif)', 'expiryDate', 'date', '', false, existing?.expiryDate) +
                     this.fieldHtml('Emoji', 'emoji', 'text', '🧊', false, existing?.emoji);
        handler = (v) => {
          const fridgeData = { name: v.name, qty: v.qty || '', expiryDate: v.expiryDate || '', emoji: v.emoji || '🧊' };
          if (existing) Object.assign(existing, fridgeData);
          else DataStore.data.fridgeItems.push({ id: generateId(), ...fridgeData });
        };
        break;
      
      case 'saving':
        title = existing ? 'Modifier le versement' : 'Ajouter une épargne';
        fieldsHtml = this.fieldHtml('Montant (€)', 'amount', 'number', '100', true, existing?.amount) +
                     this.fieldHtml('Date', 'date', 'date', '', true, existing?.date || new Date().toISOString().slice(0, 10)) +
                     this.fieldHtml('Note (facultatif)', 'note', 'text', 'Ex. épargne du mois', false, existing?.note);
        handler = (values) => {
          const savingData = {
            amount: Number(values.amount),
            date: values.date,
            note: values.note || '',
          };
          if (existing) Object.assign(existing, savingData);
          else DataStore.data.savings.push({ id: generateId(), ...savingData });
        };
        break;
    }
    
    $('#dialogTitle').textContent = title;
    $('#dialogFields').innerHTML = fieldsHtml;
    this.currentHandler = handler;
    
    const dialog = $('#itemDialog');
    dialog.showModal();
  },
  
  fieldHtml(label, name, type = 'text', placeholder = '', required = true, value = '') {
    const numberAttrs = type === 'number' ? 'min="0" step="0.01"' : '';
    return `
      <label class="dialog-field">
        ${label}
        <input name="${name}" type="${type}" placeholder="${placeholder}" 
               value="${escapeHtml(value ?? '')}" ${required ? 'required' : ''} ${numberAttrs}>
      </label>
    `;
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

/* ==========================================================================
   DIALOG RECETTE
   ========================================================================== */

const RecipeDialog = {
  open(recipeId) {
    const recipe = RecipeLibrary.getById(recipeId);
    if (!recipe) return;
    
    const fridgeItems = Renderer.getFridgeItems();
    const match = fridgeItems.length ? RecipeLibrary.matchWithFridge(recipe, fridgeItems) : null;
    const missing = match ? match.missing : [];
    const isFav = DataStore.data.favoriteRecipes.includes(recipe.id);
    
    // Recettes similaires
    const similar = RecipeLibrary.getAll()
      .filter((r) => r.id !== recipe.id)
      .map((r) => ({
        recipe: r,
        score: (r.category === recipe.category ? 3 : 0) +
               r.ingredients.filter((i) =>
                 recipe.ingredients.some((j) => normalizeText(i) === normalizeText(j))
               ).length,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
    
    $('#recipeDialogTitle').textContent = recipe.name;
    
    $('#recipeDialogBody').innerHTML = `
      <p class="recipe-meta">${escapeHtml(recipe.category)} · ⏱ ${recipe.time} min</p>
      <p class="muted">${escapeHtml(recipe.note || 'Recette à adapter selon tes goûts.')}</p>
      
      <h4>Ingrédients</h4>
      <ul class="recipe-ingredients">
        ${recipe.ingredients.map((ing) => {
          const isMissing = match && !match.present.includes(ing);
          return `<li>${escapeHtml(ing)} ${isMissing ? '<span class="missing-label">· à acheter</span>' : ''}</li>`;
        }).join('')}
      </ul>
      
      ${missing.length ? `
        <button type="button" class="secondary-btn" id="recipeAddMissing" style="width: 100%; margin: 10px 0;">
          + Ajouter les ${missing.length} ingrédient(s) manquant(s) aux courses
        </button>
      ` : ''}
      
      <h4>Préparation</h4>
      <ol class="recipe-steps">
        ${(recipe.steps || ['Prépare les ingrédients.']).map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
      </ol>
      
      <div class="recipe-dialog-actions">
        <button type="button" class="secondary-btn" id="recipePlan">📅 Ajouter au menu</button>
        <button type="button" class="primary-btn" id="recipeFavorite">
          ${isFav ? '♥ En favori' : '♡ Ajouter aux favoris'}
        </button>
      </div>
      
      ${similar.length ? `
        <div class="similar-recipes">
          <h4>Dans le même esprit</h4>
          ${similar.map((s) => `
            <button type="button" data-related-recipe="${escapeHtml(s.recipe.id)}">
              ${RecipeLibrary.getEmoji(s.recipe.category)} ${escapeHtml(s.recipe.name)}
            </button>
          `).join('')}
        </div>
      ` : ''}
    `;
    
    const dialog = $('#recipeDialog');
    dialog.showModal();
    
    // Événements
    $('#recipeFavorite').onclick = () => {
      RecipeLibrary.toggleFavorite(recipe.id);
      this.open(recipe.id); // Refaire le rendu
    };
    
    $('#recipePlan').onclick = () => {
      const day = prompt('Pour quel jour ? (ex. Lundi soir)');
      if (day?.trim()) {
        DataStore.data.meals.push({
          id: generateId(),
          day: day.trim(),
          name: recipe.name,
          note: `${recipe.time} min · recette Life Manager`,
          emoji: RecipeLibrary.getEmoji(recipe.category),
        });
        DataStore.save();
        Renderer.renderMeals();
        Renderer.renderDashboard();
        dialog.close();
        UI.toast('Recette ajoutée au menu ✨');
      }
    };
    
    const addMissingBtn = $('#recipeAddMissing');
    if (addMissingBtn) {
      addMissingBtn.onclick = () => {
        RecipeLibrary.addMissingToGroceries(recipe, missing);
        dialog.close();
      };
    }
    
    $$('[data-related-recipe]').forEach((btn) => {
      btn.addEventListener('click', () => this.open(btn.dataset.relatedRecipe));
    });
  },
  
  close() {
    $('#recipeDialog').close();
  },
};

/* ==========================================================================
   ACTIONS UTILISATEUR
   ========================================================================== */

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
    if (task) {
      task.done = done;
      DataStore.save();
      Renderer.renderTasks();
      Renderer.renderDashboard();
    }
  },
  
  deleteItem(collection, id) {
    const item = DataStore.data[collection].find((x) => x.id === id);
    if (!item) return;
    
    // Ajuster le budget si c'est une dépense
    if (collection === 'expenses') {
      DataStore.data.spent = Math.max(0, DataStore.data.spent - Number(item.amount || 0));
    }
    
    DataStore.data[collection] = DataStore.data[collection].filter((x) => x.id !== id);
    DataStore.save();
    Renderer.renderAll();
    UI.toast('Supprimé');
  },
  
  toggleGrocery(groceryId, done) {
    const grocery = DataStore.data.groceries.find((g) => g.id === groceryId);
    if (grocery) {
      grocery.done = done;
      DataStore.save();
      Renderer.renderGroceries();
      Renderer.renderDashboard();
    }
  },
  
  toggleBill(billId, paid) {
    const bill = DataStore.data.bills.find((b) => b.id === billId);
    if (!bill) return;
    
    bill.paid = paid;
    
    // Créer la facture suivante si mensuelle
    if (paid && bill.recurrence === 'monthly' && !bill.nextCreated) {
      const nextDate = Calculations.getNextMonthDate(bill.date);
      if (nextDate) {
        DataStore.data.bills.push({
          id: generateId(),
          name: bill.name,
          amount: Number(bill.amount) || 0,
          date: nextDate,
          paid: false,
          recurrence: 'monthly',
          reminderDays: Number(bill.reminderDays || 5),
          nextCreated: false,
        });
        bill.nextCreated = true;
        UI.toast('Facture suivante créée automatiquement ✨');
      }
    } else if (!paid) {
      bill.nextCreated = false;
    }
    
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
    
    DataStore.data.savings.push({
      id: generateId(),
      amount: numAmount,
      date,
      note: note?.trim() || '',
    });
    DataStore.save();
    Renderer.renderSavings();
    Renderer.renderDashboard();
    UI.toast('Épargne enregistrée 💰');
  },
  
  clearBoughtGroceries() {
    const count = Calculations.getBoughtGroceries().length;
    if (!count) {
      UI.toast('Aucun article coché');
      return;
    }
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
    if (success) {
      Renderer.renderAll();
    }
  },
  
  confirmClearAll() {
    if (confirm('⚠️ Êtes-vous sûr de vouloir effacer TOUTES vos données ?\n\nCette action est irréversible. Pensez à exporter avant !')) {
      if (confirm('Dernière confirmation : effacer définitivement ?')) {
        DataStore.reset();
        Renderer.renderAll();
        UI.toast('Toutes les données ont été effacées');
      }
    }
  },
};

/* ==========================================================================
   INITIALISATION & ÉVÉNEMENTS
   ========================================================================== */

const App = {
  init() {
    // Charger les données
    DataStore.load();
    
    // Initialiser le thème
    ThemeManager.init();
    
    // Rendre l'interface
    Renderer.renderAll();
    
    // Attacher les événements
    this.attachEvents();
    
    // Vérifier les rappels de factures
    this.checkBillReminders();
    
    // Vérifier les péremptions du frigo
    this.checkFridgeExpiries();
    
    // Enregistrer le service worker
    this.registerServiceWorker();
    
    console.log(`Life Manager v${APP_VERSION} initialisé`);
  },
  
  attachEvents() {
    // ===== NAVIGATION =====
    $$('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        if (tab === 'more') {
          UI.openMoreMenu();
        } else {
          UI.showTab(tab);
        }
      });
    });
    
    $('#closeMoreMenu')?.addEventListener('click', () => UI.closeMoreMenu());
    $('.more-menu-backdrop')?.addEventListener('click', () => UI.closeMoreMenu());
    
    // ===== THÈME =====
    // (géré par ThemeManager)
    
    // ===== TÂCHES =====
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
    
    // ===== BUDGET =====
    $('#saveBudget')?.addEventListener('click', () => Actions.saveBudget());
    
    $('#expenseForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      Actions.addExpense($('#expenseName').value, $('#expenseValue').value);
      e.target.reset();
    });
    
    // ===== ÉPARGNE =====
    $('#savingsForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      Actions.addSavings(
        $('#savingsAmount').value,
        $('#savingsDate').value,
        $('#savingsNote').value
      );
      e.target.reset();
      $('#savingsDate').value = new Date().toISOString().slice(0, 10);
    });
    
    // Date par défaut pour épargne
    const savingsDateInput = $('#savingsDate');
    if (savingsDateInput) {
      savingsDateInput.value = new Date().toISOString().slice(0, 10);
    }
    
    // ===== COURSES =====
    $('#addGroceryBtn')?.addEventListener('click', () => DialogManager.open('grocery'));
    $('#clearBought')?.addEventListener('click', () => Actions.clearBoughtGroceries());
    
    // ===== FACTURES =====
    $('#addBillBtn')?.addEventListener('click', () => DialogManager.open('bill'));
    
    // ===== REPAS =====
    $('#addMealBtn')?.addEventListener('click', () => DialogManager.open('meal'));
    
    // ===== FRIGO =====
    $('#addFridgeBtn')?.addEventListener('click', () => DialogManager.open('fridge'));
    
    $('#useFridgeInRecipes')?.addEventListener('click', () => {
      const items = DataStore.data.fridgeItems || [];
      if (!items.length) {
        UI.toast('Ajoute d\'abord des articles à ton frigo 🧊');
        return;
      }
      $('#fridgeIngredients').value = items.map((i) => i.name).join(', ');
      UI.showTab('meals');
      Renderer.renderRecipes();
      UI.toast('Articles du frigo envoyés dans la recherche ! 🍳');
    });
    
    // ===== RECETTES =====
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
    
    // Clics dans la grille de recettes (délégation d'événements)
    $('#recipeResults')?.addEventListener('click', (e) => {
      const favBtn = e.target.closest('[data-recipe-fav]');
      const openBtn = e.target.closest('[data-recipe-open]');
      const addBtn = e.target.closest('[data-recipe-add]');
      
      if (favBtn) {
        RecipeLibrary.toggleFavorite(favBtn.dataset.recipeFav);
      } else if (openBtn) {
        RecipeDialog.open(openBtn.dataset.recipeOpen);
      } else if (addBtn) {
        const recipe = RecipeLibrary.getById(addBtn.dataset.recipeAdd);
        if (recipe) {
          const match = RecipeLibrary.matchWithFridge(recipe, Renderer.getFridgeItems());
          RecipeLibrary.addMissingToGroceries(recipe, match.missing);
        }
      }
    });
    
    $('#recipeDialogClose')?.addEventListener('click', () => RecipeDialog.close());
    $('#recipeDialog')?.addEventListener('cancel', (e) => {
      e.preventDefault();
      RecipeDialog.close();
    });
    
    // Formulaire recette personnalisée
    $('#customRecipeForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#customRecipeName').value.trim();
      const ingredients = $('#customRecipeIngredients').value
        .split(/[,;\n]+/)
        .map((x) => x.trim())
        .filter(Boolean);
      const stepsText = $('#customRecipeSteps').value.trim();
      
      if (!name || !ingredients.length) return;
      
      DataStore.data.customRecipes.push({
        id: 'custom-' + generateId(),
        name,
        category: 'Personnelle',
        time: 30,
        ingredients,
        steps: stepsText ? stepsText.split(/\n+/).filter(Boolean) : ['Prépare selon tes habitudes.'],
        note: 'Ta recette personnelle',
      });
      
      DataStore.save();
      Renderer.renderRecipes();
      e.target.reset();
      UI.toast('Recette enregistrée 💜');
    });
    
    // ===== DIALOG GENÉRIQUE =====
    $('#dialogClose')?.addEventListener('click', () => DialogManager.close());
    $('#dialogCancel')?.addEventListener('click', () => DialogManager.close());
    $('#itemDialog')?.addEventListener('cancel', (e) => {
      e.preventDefault();
      DialogManager.close();
    });
    $('#dialogForm')?.addEventListener('submit', (e) => DialogManager.submit(e));
    
    // ===== BOUTONS D'ÉDITION/SUPPRESSION (délégation) =====
    document.addEventListener('click', (e) => {
      const target = e.target.closest('button') || e.target;
      
      // Édition
      const editMap = {
        editTask: ['task', 'tasks'],
        editGrocery: ['grocery', 'groceries'],
        editBill: ['bill', 'bills'],
        editMeal: ['meal', 'meals'],
        editExpense: ['expense', 'expenses'],
        editSaving: ['saving', 'savings'],
        editFridge: ['fridge', 'fridgeItems'],
      };
      
      for (const [dataAttr, [kind, collection]] of Object.entries(editMap)) {
        const id = target.dataset[dataAttr];
        if (id) {
          DialogManager.open(kind, id);
          return;
        }
      }
      
      // Suppression
      const deleteMap = {
        deleteTask: 'tasks',
        deleteGrocery: 'groceries',
        deleteBill: 'bills',
        deleteMeal: 'meals',
        deleteExpense: 'expenses',
        deleteSaving: 'savings',
        deleteFridge: 'fridgeItems',
      };
      
      for (const [dataAttr, collection] of Object.entries(deleteMap)) {
        const id = target.dataset[dataAttr];
        if (id) {
          Actions.deleteItem(collection, id);
          return;
        }
      }
    });
    
    // ===== CHANGES (cases à cocher) =====
    document.addEventListener('change', (e) => {
      const target = e.target;
      
      if (target.dataset.task) {
        Actions.toggleTask(target.dataset.task, target.checked);
      }
      
      if (target.dataset.grocery) {
        Actions.toggleGrocery(target.dataset.grocery, target.checked);
      }
      
      if (target.dataset.bill) {
        Actions.toggleBill(target.dataset.bill, target.checked);
      }
    });
    
    // ===== RÉGLAGES / DONNÉES =====
    $('#exportDataBtn')?.addEventListener('click', () => Actions.exportData());
    
    $('#importFileInput')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        Actions.importData(file);
        e.target.value = ''; // Reset pour permettre de réimporter le même fichier
      }
    });
    
    $('#clearAllDataBtn')?.addEventListener('click', () => Actions.confirmClearAll());
  },
  
  checkBillReminders() {
    const dueSoon = DataStore.data.bills.filter((b) => {
      if (b.paid) return false;
      const days = Calculations.daysUntil(b.date);
      if (days === null) return false;
      const reminderDays = Number(b.reminderDays ?? 5);
      return days >= 0 && days <= reminderDays;
    });
    
    if (dueSoon.length) {
      setTimeout(() => {
        UI.toast(`🧾 Rappel : ${dueSoon.length} facture(s) bientôt à échéance`, 4000);
      }, 1000);
    }
  },
  
  checkFridgeExpiries() {
    const items = DataStore.data.fridgeItems || [];
    const urgent = items.filter((item) => {
      const days = Calculations.daysUntil(item.expiryDate);
      return days !== null && days <= 3;
    });
    if (urgent.length) {
      setTimeout(() => {
        UI.toast(`🧊 Frigo : ${urgent.length} article(s) à consommer vite (péremption proche ou expirée)`, 4000);
      }, 2500);
    }
  },
  
  registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service worker non enregistré:', err);
      });
    }
  },
};

/* ==========================================================================
   DÉMARRAGE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => App.init());
