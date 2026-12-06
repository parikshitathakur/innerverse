/* ==========================================================================
   Lavendula — Daily Routine Builder & Rhythm Companion
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'lavendula_routine_v1';
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const FULL_DAYS = {
    Mon: 'Monday',
    Tue: 'Tuesday',
    Wed: 'Wednesday',
    Thu: 'Thursday',
    Fri: 'Friday',
    Sat: 'Saturday',
    Sun: 'Sunday',
  };

  const CATEGORY_META = {
    eat: {
      label: 'Eat / Meal',
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3v7"/></svg>',
    },
    sleep: {
      label: 'Sleep / Rest',
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    },
    focus: {
      label: 'Focus / Work',
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    },
    wellness: {
      label: 'Wellness',
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    },
    selfcare: {
      label: 'Self-Care',
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8L12 14.6 7 18.2l1.9-5.8L4 8.8h6.1z"/></svg>',
    },
    other: {
      label: 'Other',
      icon: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/></svg>',
    },
  };

  const MOOD_EMOJIS = {
    Calm: ['😌', '🪷', '🫧', '🍃', '✨'],
    Happy: ['😊', '🌸', '☀️', '💛', '✨'],
    Energized: ['⚡', '🔥', '🚀', '✨', '💫'],
    Focused: ['🎯', '🧠', '📘', '✨', '⚡'],
    Cozy: ['☕', '🧸', '🕯️', '☁️', '💜'],
    Grateful: ['🙏', '💖', '🌷', '✨', '🌟'],
    Tired: ['😴', '💤', '🌙', '🛏️', '☁️'],
    Anxious: ['😰', '💭', '🌊', '🫧', '🫂'],
    Overwhelmed: ['😵‍💫', '🌧️', '💨', '🫂', '🪷'],
  };

  const ENERGY_EMOJIS = {
    1: { main: '🪫', pool: ['🪫', '😴', '🌙', '💤', '☁️'] },
    2: { main: '🥱', pool: ['🥱', '☕', '🌥️', '🪷', '💤'] },
    3: { main: '😌', pool: ['😌', '✨', '🌤️', '🌿', '🫧'] },
    4: { main: '💪', pool: ['💪', '⚡', '☀️', '🚀', '✨'] },
    5: { main: '🔥', pool: ['🔥', '⚡', '🌟', '🚀', '💫'] },
  };

  function uid() {
    return 't_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
  }

  function getTodayDayKey() {
    const jsDay = new Date().getDay(); // 0 = Sun, 1 = Mon...
    return DAYS[jsDay === 0 ? 6 : jsDay - 1];
  }

  function makeTemplateTasks(templateName) {
    if (templateName === 'clear') return [];
    if (templateName === 'slow') {
      return [
        { id: uid(), title: 'Slow Wake & Morning Sunlight', category: 'sleep', time: '08:00', duration: 25, notes: 'Stretch gently, open curtains', done: false, anchorKey: 'wake' },
        { id: uid(), title: 'Warm Lavender Tea & Breakfast', category: 'eat', time: '08:30', duration: 40, notes: 'Pancakes, berries & herbal tea', done: false, anchorKey: 'breakfast' },
        { id: uid(), title: 'Gentle Walk in Nature', category: 'wellness', time: '10:00', duration: 45, notes: 'Unplugged walk, fresh air', done: false },
        { id: uid(), title: 'Nourishing Lunch', category: 'eat', time: '13:00', duration: 45, notes: 'Eat slowly without screens', done: false, anchorKey: 'lunch' },
        { id: uid(), title: 'Afternoon Reading & Cozy Nap', category: 'sleep', time: '14:30', duration: 40, notes: 'Rest eyes & recharge', done: false },
        { id: uid(), title: 'Creative Hobby / Journaling', category: 'selfcare', time: '16:30', duration: 60, notes: 'Paint, write, or listen to vinyl', done: false },
        { id: uid(), title: 'Comfort Dinner', category: 'eat', time: '19:30', duration: 45, notes: 'Warm soup or home-cooked meal', done: false, anchorKey: 'dinner' },
        { id: uid(), title: 'Evening Skincare & Wind-Down', category: 'sleep', time: '22:00', duration: 45, notes: 'Dim lamps, chamomile tea', done: false },
        { id: uid(), title: 'Bedtime / Restful Sleep', category: 'sleep', time: '23:00', duration: 540, notes: 'Phone on silent across the room', done: false, anchorKey: 'sleep' },
      ];
    }
    if (templateName === 'focus') {
      return [
        { id: uid(), title: 'Wake Up & Hydration', category: 'sleep', time: '06:30', duration: 20, notes: '500ml water + light stretch', done: false, anchorKey: 'wake' },
        { id: uid(), title: 'Protein Breakfast', category: 'eat', time: '07:00', duration: 30, notes: 'Eggs or oats + green tea', done: false, anchorKey: 'breakfast' },
        { id: uid(), title: 'Deep Work Sprint I', category: 'focus', time: '08:00', duration: 90, notes: 'Single highest-priority project', done: false },
        { id: uid(), title: 'Movement & Eye Break', category: 'wellness', time: '09:45', duration: 20, notes: 'Walk around, hydrate', done: false },
        { id: uid(), title: 'Deep Work Sprint II', category: 'focus', time: '10:15', duration: 90, notes: 'Notifications off', done: false },
        { id: uid(), title: 'Balanced Lunch Break', category: 'eat', time: '12:30', duration: 45, notes: 'Step away from desk', done: false, anchorKey: 'lunch' },
        { id: uid(), title: 'Admin, Messages & Review', category: 'focus', time: '14:00', duration: 60, notes: 'Clear inbox & plan tomorrow', done: false },
        { id: uid(), title: 'Afternoon Snack & Tea', category: 'eat', time: '16:00', duration: 15, notes: 'Fruit, nuts, water', done: false },
        { id: uid(), title: 'Workout / Mobility', category: 'wellness', time: '17:30', duration: 45, notes: 'Yoga, run, or strength', done: false },
        { id: uid(), title: 'Dinner & Unwind', category: 'eat', time: '19:30', duration: 45, notes: 'Light evening meal', done: false, anchorKey: 'dinner' },
        { id: uid(), title: 'Screen-Free Wind-Down', category: 'sleep', time: '22:15', duration: 45, notes: 'Read fiction, dim lights', done: false },
        { id: uid(), title: 'Bedtime / Sleep', category: 'sleep', time: '23:00', duration: 450, notes: '7.5h sleep target', done: false, anchorKey: 'sleep' },
      ];
    }
    // Default: 'balanced'
    return [
      { id: uid(), title: 'Wake Up & Morning Light', category: 'sleep', time: '07:00', duration: 20, notes: 'Drink a glass of water, stretch', done: true, anchorKey: 'wake' },
      { id: uid(), title: 'Nourishing Breakfast', category: 'eat', time: '08:00', duration: 30, notes: 'Warm oatmeal, fruit & herbal tea', done: false, anchorKey: 'breakfast' },
      { id: uid(), title: 'Morning Focus Block', category: 'focus', time: '09:00', duration: 90, notes: 'Most important task of the day', done: false },
      { id: uid(), title: 'Mindful Lunch', category: 'eat', time: '13:00', duration: 45, notes: 'Step outside for 10 mins after eating', done: false, anchorKey: 'lunch' },
      { id: uid(), title: 'Afternoon Walk / Movement', category: 'wellness', time: '16:00', duration: 30, notes: 'Fresh air & gentle mobility', done: false },
      { id: uid(), title: 'Evening Dinner', category: 'eat', time: '19:30', duration: 45, notes: 'Warm balanced meal', done: false, anchorKey: 'dinner' },
      { id: uid(), title: 'Self-Care & Skincare', category: 'selfcare', time: '21:15', duration: 25, notes: 'Tidy space for tomorrow', done: false },
      { id: uid(), title: 'Wind-Down & Journal', category: 'sleep', time: '22:15', duration: 45, notes: 'Dim lights, soft music, no screens', done: false },
      { id: uid(), title: 'Bedtime / Sleep', category: 'sleep', time: '23:00', duration: 480, notes: '8 hours restorative sleep', done: false, anchorKey: 'sleep' },
    ];
  }

  function createDefaultDayData(template = 'balanced') {
    return {
      tasks: makeTemplateTasks(template),
      anchors: {
        wake: '07:00',
        sleep: '23:00',
        breakfast: '08:00',
        lunch: '13:00',
        dinner: '19:30',
      },
      feelings: ['Calm'],
      energy: 3,
      intention: '',
      feelingLogs: [],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.days) return parsed;
      }
    } catch (_) {
      // Fallback to fresh state
    }
    const today = getTodayDayKey();
    const days = {};
    DAYS.forEach((d) => {
      days[d] = createDefaultDayData(d === 'Sat' || d === 'Sun' ? 'slow' : 'balanced');
    });
    return {
      activeDay: today,
      theme: 'light',
      soundEnabled: true,
      streak: 1,
      days,
    };
  }

  let state = loadState();
  let activeFilter = 'all';
  let activeTaskId = null;
  let dragTaskId = null;

  // Timer state
  let timerRemainingSec = 25 * 60;
  let timerTotalSec = 25 * 60;
  let timerRunning = false;
  let timerInterval = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function getDayData() {
    if (!state.days[state.activeDay]) {
      state.days[state.activeDay] = createDefaultDayData();
    }
    return state.days[state.activeDay];
  }

  // Time helpers
  function timeToMinutes(hhmm) {
    if (!hhmm || !hhmm.includes(':')) return 0;
    const [h, m] = hhmm.split(':').map(Number);
    return (isNaN(h) ? 0 : h) * 60 + (isNaN(m) ? 0 : m);
  }

  function minutesToTime(totalMin) {
    const wrapped = ((Math.round(totalMin) % 1440) + 1440) % 1440;
    const h = Math.floor(wrapped / 60);
    const m = wrapped % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  function formatDuration(mins) {
    const m = Number(mins) || 0;
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem ? `${h}h ${rem}m` : `${h}h`;
  }

  function calcSleepHours(wakeTime, bedTime) {
    const wake = timeToMinutes(wakeTime);
    const bed = timeToMinutes(bedTime);
    let diff = wake - bed;
    if (diff <= 0) diff += 1440;
    return diff;
  }

  // Gentle Web Audio chime
  function playLavenderChime() {
    if (!state.soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5 soft triad
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const start = ctx.currentTime + idx * 0.14;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.08, start + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.7);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.75);
      });
    } catch (_) {
      // Audio unavailable
    }
  }

  // DOM References
  const el = {
    dayPills: document.getElementById('day-pills'),
    clockTime: document.getElementById('clock-time'),
    clockDate: document.getElementById('clock-date'),
    templateSelect: document.getElementById('template-select'),
    soundToggle: document.getElementById('sound-toggle'),
    themeToggle: document.getElementById('theme-toggle'),
    dayHeading: document.getElementById('day-heading'),
    streakCount: document.getElementById('streak-count'),
    summarySubtext: document.getElementById('summary-subtext'),
    progressRing: document.getElementById('daily-progress-ring'),
    progressPercent: document.getElementById('progress-percent'),
    sleepSummaryText: document.getElementById('sleep-summary-text'),
    eatSummaryText: document.getElementById('eat-summary-text'),
    addForm: document.getElementById('add-task-form'),
    newTitle: document.getElementById('new-title'),
    newCategory: document.getElementById('new-category'),
    newTime: document.getElementById('new-time'),
    newDuration: document.getElementById('new-duration'),
    newNotes: document.getElementById('new-notes'),
    quickChips: document.getElementById('quick-chips'),
    filterPills: document.getElementById('filter-pills'),
    btnSortTime: document.getElementById('btn-sort-time'),
    btnCascadeTimes: document.getElementById('btn-cascade-times'),
    btnUncheckAll: document.getElementById('btn-uncheck-all'),
    routineList: document.getElementById('routine-list'),
    // Companion
    timerStatusPill: document.getElementById('timer-status-pill'),
    activeTaskCat: document.getElementById('active-task-cat'),
    activeTaskTitle: document.getElementById('active-task-title'),
    activeTaskMeta: document.getElementById('active-task-meta'),
    focusTimerRing: document.getElementById('focus-timer-ring'),
    timerDisplay: document.getElementById('timer-display'),
    timerSublabel: document.getElementById('timer-sublabel'),
    timerStartBtn: document.getElementById('timer-start-btn'),
    timerPlus5Btn: document.getElementById('timer-plus5-btn'),
    timerDoneBtn: document.getElementById('timer-done-btn'),
    // Anchors
    anchorSleepHours: document.getElementById('anchor-sleep-hours'),
    anchorWake: document.getElementById('anchor-wake'),
    anchorSleep: document.getElementById('anchor-sleep'),
    anchorBreakfast: document.getElementById('anchor-breakfast'),
    anchorLunch: document.getElementById('anchor-lunch'),
    anchorDinner: document.getElementById('anchor-dinner'),
    btnSyncAnchors: document.getElementById('btn-sync-anchors'),
    dayBarTrack: document.getElementById('day-bar-track'),
    balanceSummary: document.getElementById('balance-summary'),
    // How You're Feeling Today
    feelingSummaryBadge: document.getElementById('feeling-summary-badge'),
    moodPills: document.getElementById('mood-pills'),
    energySlider: document.getElementById('energy-slider'),
    energyEmoji: document.getElementById('energy-emoji'),
    energyLabel: document.getElementById('energy-label'),
    feelingGuidanceText: document.getElementById('feeling-guidance-text'),
    btnFeelingReset: document.getElementById('btn-feeling-reset'),
    dailyIntention: document.getElementById('daily-intention'),
    btnSaveCheckin: document.getElementById('btn-save-checkin'),
    checkinHistory: document.getElementById('checkin-history'),
    // Modal
    editModal: document.getElementById('edit-modal'),
    closeEditModal: document.getElementById('close-edit-modal'),
    cancelEditBtn: document.getElementById('cancel-edit-btn'),
    editForm: document.getElementById('edit-task-form'),
    editId: document.getElementById('edit-id'),
    editTitle: document.getElementById('edit-title'),
    editCategory: document.getElementById('edit-category'),
    editTime: document.getElementById('edit-time'),
    editDuration: document.getElementById('edit-duration'),
    editNotes: document.getElementById('edit-notes'),
    editDeleteBtn: document.getElementById('edit-delete-btn'),
    toastContainer: document.getElementById('toast-container'),
    emojiRainLayer: document.getElementById('emoji-rain-layer'),
    appShell: document.querySelector('.app-shell'),
    // Welcome Screen
    welcomeScreen: document.getElementById('welcome-screen'),
    welcomeParticles: document.getElementById('welcome-particles'),
    welcomeGreeting: document.getElementById('welcome-greeting'),
    welcomeTitle: document.getElementById('welcome-title'),
    welcomeNoteText: document.getElementById('welcome-note-text'),
    welcomeNextNote: document.getElementById('welcome-next-note'),
    welcomeBreathCue: document.getElementById('welcome-breath-cue'),
    enterInnerverseBtn: document.getElementById('enter-innerverse-btn'),
  };

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2400);
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function isCurrentClockInsideTask(task) {
    const now = new Date();
    const nowMins = now.getHours() * 60 + now.getMinutes();
    const start = timeToMinutes(task.time);
    const end = start + (Number(task.duration) || 0);
    if (end <= 1440) {
      return nowMins >= start && nowMins < end;
    }
    return nowMins >= start || nowMins < (end % 1440);
  }

  // Renderers
  function renderDayPills() {
    const todayKey = getTodayDayKey();
    el.dayPills.innerHTML = DAYS.map((day) => {
      const isActive = day === state.activeDay;
      const label = day === todayKey ? `${day} •` : day;
      return `<button type="button" class="day-pill ${isActive ? 'active' : ''}" data-day="${day}" role="tab" aria-selected="${isActive}">${label}</button>`;
    }).join('');
  }

  function renderSummaryAndAnchors() {
    const dayData = getDayData();
    const tasks = dayData.tasks;
    const total = tasks.length;
    const doneCount = tasks.filter((t) => t.done).length;
    const pct = total === 0 ? 0 : Math.round((doneCount / total) * 100);

    const totalScheduledMins = tasks.reduce((acc, t) => acc + (Number(t.duration) || 0), 0);
    const todayKey = getTodayDayKey();
    el.dayHeading.textContent = state.activeDay === todayKey
      ? `Today's Routine (${FULL_DAYS[state.activeDay]})`
      : `${FULL_DAYS[state.activeDay]}'s Routine`;

    el.streakCount.textContent = String(state.streak || 1);
    el.summarySubtext.textContent = `${doneCount} of ${total} tasks completed · ${formatDuration(totalScheduledMins)} scheduled`;

    const circumference = 226.195;
    el.progressRing.style.strokeDashoffset = String(circumference * (1 - pct / 100));
    el.progressPercent.textContent = `${pct}%`;

    // Anchors
    const { wake, sleep, breakfast, lunch, dinner } = dayData.anchors;
    el.anchorWake.value = wake;
    el.anchorSleep.value = sleep;
    el.anchorBreakfast.value = breakfast;
    el.anchorLunch.value = lunch;
    el.anchorDinner.value = dinner;

    const sleepMins = calcSleepHours(wake, sleep);
    const sleepHrsText = (sleepMins / 60).toFixed(1).replace(/\.0$/, '');
    el.anchorSleepHours.textContent = `${sleepHrsText}h sleep`;
    el.sleepSummaryText.textContent = `${sleep} → ${wake} (${formatDuration(sleepMins)})`;

    const eatTasks = tasks.filter((t) => t.category === 'eat');
    el.eatSummaryText.textContent = `${eatTasks.length} meal${eatTasks.length === 1 ? '' : 's'} scheduled`;

    // 24-Hour Balance Bar
    const catTotals = { sleep: 0, eat: 0, focus: 0, wellness: 0, selfcare: 0, other: 0 };
    tasks.forEach((t) => {
      const c = catTotals[t.category] !== undefined ? t.category : 'other';
      catTotals[c] += Number(t.duration) || 0;
    });

    const segments = [
      { key: 'sleep', color: 'var(--cat-sleep-bar)', mins: catTotals.sleep },
      { key: 'eat', color: 'var(--cat-eat-bar)', mins: catTotals.eat },
      { key: 'focus', color: 'var(--cat-focus-bar)', mins: catTotals.focus },
      { key: 'wellness', color: 'var(--cat-wellness-bar)', mins: catTotals.wellness + catTotals.selfcare + catTotals.other },
    ];
    const barTotal = Math.max(1440, segments.reduce((a, s) => a + s.mins, 0));

    el.dayBarTrack.innerHTML = segments
      .filter((s) => s.mins > 0)
      .map((s) => {
        const w = ((s.mins / barTotal) * 100).toFixed(2);
        return `<div class="day-bar-seg" style="width:${w}%;background:${s.color}" title="${s.key}: ${formatDuration(s.mins)}"></div>`;
      })
      .join('');

    el.balanceSummary.textContent = `${formatDuration(catTotals.sleep)} sleep · ${formatDuration(catTotals.eat)} eat · ${formatDuration(catTotals.focus)} focus`;

    renderFeelingSection();
  }

  function renderFeelingSection() {
    const dayData = getDayData();
    if (!Array.isArray(dayData.feelings)) {
      dayData.feelings = dayData.mood ? [dayData.mood] : ['Calm'];
    }
    if (typeof dayData.energy !== 'number') {
      dayData.energy = 3;
    }
    if (!Array.isArray(dayData.feelingLogs)) {
      dayData.feelingLogs = [];
    }

    const feelings = dayData.feelings;
    const energy = dayData.energy;
    const energyNames = {
      1: '1 / 5 · Very Low',
      2: '2 / 5 · Low',
      3: '3 / 5 · Steady',
      4: '4 / 5 · Good',
      5: '5 / 5 · Radiant',
    };

    el.feelingSummaryBadge.textContent = feelings.length ? feelings.slice(0, 2).join(' + ') : 'Check in';
    el.moodPills.querySelectorAll('.mood-pill').forEach((btn) => {
      btn.classList.toggle('active', feelings.includes(btn.dataset.mood));
    });

    el.energySlider.value = String(energy);
    el.energyLabel.textContent = energyNames[energy] || energyNames[3];
    if (el.energyEmoji) {
      el.energyEmoji.textContent = (ENERGY_EMOJIS[energy] || ENERGY_EMOJIS[3]).main;
    }

    const needsGentleness = energy <= 2 || feelings.some((f) => ['Tired', 'Anxious', 'Overwhelmed'].includes(f));
    if (needsGentleness) {
      el.feelingGuidanceText.textContent = 'Be extra kind to yourself today — protect your meal & sleep blocks and add small breathing room.';
      el.btnFeelingReset.classList.remove('hidden');
    } else if (energy >= 4 || feelings.some((f) => ['Energized', 'Focused'].includes(f))) {
      el.feelingGuidanceText.textContent = 'Great momentum! Channel this energy into your key focus block and remember to hydrate.';
      el.btnFeelingReset.classList.add('hidden');
    } else {
      el.feelingGuidanceText.textContent = 'Steady rhythm — keep a gentle balance between focus, nourishing meals, and rest.';
      el.btnFeelingReset.classList.add('hidden');
    }

    if (document.activeElement !== el.dailyIntention) {
      el.dailyIntention.value = dayData.intention || '';
    }

    el.checkinHistory.innerHTML = dayData.feelingLogs
      .slice(0, 4)
      .map((entry) => `
        <div class="checkin-entry" data-log-id="${entry.id}">
          <div class="checkin-entry-main">
            <div class="checkin-entry-meta">${escapeHtml(entry.time)} &middot; ${escapeHtml(entry.feelings.join(', ') || 'Check-in')} (Energy ${entry.energy}/5)</div>
            ${entry.note ? `<div class="checkin-entry-note">${escapeHtml(entry.note)}</div>` : ''}
          </div>
          <button type="button" class="checkin-remove-btn" data-remove-log="${entry.id}" title="Remove check-in" aria-label="Remove check-in">&times;</button>
        </div>
      `)
      .join('');
  }

  function renderRoutineList() {
    const dayData = getDayData();
    const allTasks = dayData.tasks;
    const filtered = activeFilter === 'all'
      ? allTasks
      : allTasks.filter((t) => t.category === activeFilter);

    if (filtered.length === 0) {
      el.routineList.innerHTML = `
        <div class="empty-state">
          <h4>${allTasks.length === 0 ? 'Your routine canvas is open' : 'No tasks in this category'}</h4>
          <p>${allTasks.length === 0 ? 'Use the form or Quick Eat & Sleep chips above to shape your day.' : 'Switch back to "All" or add a new task for this category.'}</p>
        </div>`;
      return;
    }

    el.routineList.innerHTML = filtered.map((task) => {
      const realIndex = allTasks.findIndex((t) => t.id === task.id);
      const isFirst = realIndex === 0;
      const isLast = realIndex === allTasks.length - 1;
      const cat = CATEGORY_META[task.category] || CATEGORY_META.other;
      const isNow = isCurrentClockInsideTask(task) && !task.done;
      const isActive = task.id === activeTaskId;

      return `
        <article
          class="task-card ${task.done ? 'is-done' : ''} ${isActive ? 'is-active-task' : ''}"
          data-id="${task.id}"
          draggable="true"
        >
          <div class="drag-handle" title="Drag to rearrange" aria-label="Drag handle">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/>
              <circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/>
              <circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/>
            </svg>
          </div>

          <button type="button" class="task-check" data-action="toggle" aria-label="Mark ${escapeHtml(task.title)} as ${task.done ? 'incomplete' : 'complete'}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>
          </button>

          <div class="task-body">
            <div class="task-top-line">
              <button type="button" class="time-pill" data-action="edit" title="Click to change time or duration">
                ${escapeHtml(task.time)} &middot; ${formatDuration(task.duration)}
              </button>
              <span class="cat-badge cat-${task.category}">
                ${cat.icon}
                ${cat.label}
              </span>
              ${isNow ? '<span class="now-pill">Now</span>' : ''}
            </div>
            <h4 class="task-title">${escapeHtml(task.title)}</h4>
            ${task.notes ? `<p class="task-notes">${escapeHtml(task.notes)}</p>` : ''}
          </div>

          <div class="task-actions">
            <button type="button" class="task-action-btn" data-action="focus" title="Follow this task with timer" aria-label="Start timer for ${escapeHtml(task.title)}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <button type="button" class="task-action-btn" data-action="up" ${isFirst ? 'disabled' : ''} title="Move up" aria-label="Move task up">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
            </button>
            <button type="button" class="task-action-btn" data-action="down" ${isLast ? 'disabled' : ''} title="Move down" aria-label="Move task down">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
            </button>
            <button type="button" class="task-action-btn" data-action="edit" title="Edit task" aria-label="Edit task">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
            </button>
            <button type="button" class="task-action-btn btn-delete" data-action="delete" title="Delete task" aria-label="Delete task">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  function syncActiveTaskDisplay() {
    const tasks = getDayData().tasks;
    let current = tasks.find((t) => t.id === activeTaskId);
    if (!current) {
      current = tasks.find((t) => !t.done) || tasks[0] || null;
      activeTaskId = current ? current.id : null;
      if (current && !timerRunning) {
        const mins = Math.min(Number(current.duration) || 25, 180);
        timerTotalSec = mins * 60;
        timerRemainingSec = timerTotalSec;
      }
    }

    if (!current) {
      el.activeTaskCat.textContent = 'Empty';
      el.activeTaskTitle.textContent = 'Add a task to begin';
      el.activeTaskMeta.textContent = 'Your routine companion follows along here';
    } else {
      const cat = CATEGORY_META[current.category] || CATEGORY_META.other;
      el.activeTaskCat.textContent = cat.label;
      el.activeTaskTitle.textContent = current.title;
      el.activeTaskMeta.textContent = `${current.time} · ${formatDuration(current.duration)}${current.notes ? ' — ' + current.notes : ''}`;
    }
    renderTimer();
  }

  function renderTimer() {
    const mins = Math.floor(timerRemainingSec / 60);
    const secs = timerRemainingSec % 60;
    el.timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

    const circumference = 427.257;
    const progress = timerTotalSec > 0 ? timerRemainingSec / timerTotalSec : 0;
    el.focusTimerRing.style.strokeDashoffset = String(circumference * (1 - progress));

    el.timerStatusPill.textContent = timerRunning ? 'In Progress' : 'Ready';
    el.timerStartBtn.innerHTML = timerRunning
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg><span>Pause</span>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg><span>Start</span>';
  }

  function renderAll() {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
    el.soundToggle.setAttribute('aria-pressed', String(state.soundEnabled !== false));
    renderDayPills();
    renderSummaryAndAnchors();
    syncActiveTaskDisplay();
    renderRoutineList();
  }

  // Task Operations
  function addTask({ title, category, time, duration, notes, anchorKey }) {
    const cleanTitle = (title || '').trim();
    if (!cleanTitle) return;
    const dayData = getDayData();
    const task = {
      id: uid(),
      title: cleanTitle,
      category: category || 'other',
      time: time || '09:00',
      duration: Math.max(5, Math.min(720, Number(duration) || 30)),
      notes: (notes || '').trim(),
      done: false,
      anchorKey: anchorKey || null,
    };
    dayData.tasks.push(task);
    saveState();
    renderAll();
    showToast(`Added "${cleanTitle}"`);
  }

  function moveTask(taskId, direction) {
    const tasks = getDayData().tasks;
    const idx = tasks.findIndex((t) => t.id === taskId);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= tasks.length) return;
    const [item] = tasks.splice(idx, 1);
    tasks.splice(targetIdx, 0, item);
    saveState();
    renderRoutineList();
    showToast(`Moved "${item.title}" ${direction}`);
  }

  function reorderTasksById(draggedId, targetId) {
    if (!draggedId || !targetId || draggedId === targetId) return;
    const tasks = getDayData().tasks;
    const fromIdx = tasks.findIndex((t) => t.id === draggedId);
    const toIdx = tasks.findIndex((t) => t.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    const [moved] = tasks.splice(fromIdx, 1);
    tasks.splice(toIdx, 0, moved);
    saveState();
    renderRoutineList();
    showToast(`Rearranged "${moved.title}"`);
  }

  function sortTasksByTime() {
    const tasks = getDayData().tasks;
    tasks.sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
    saveState();
    renderRoutineList();
    showToast('Sorted routine chronologically');
  }

  function cascadeTimesFromWake() {
    const dayData = getDayData();
    const tasks = dayData.tasks;
    if (tasks.length === 0) return;

    let cursor = timeToMinutes(dayData.anchors.wake || tasks[0].time || '07:00');
    tasks.forEach((task) => {
      task.time = minutesToTime(cursor);
      cursor += Number(task.duration) || 30;
    });
    saveState();
    renderAll();
    showToast('Reflowed task times sequentially');
  }

  function selectTaskForTimer(taskId, autoStart = false) {
    const task = getDayData().tasks.find((t) => t.id === taskId);
    if (!task) return;
    pauseTimer();
    activeTaskId = task.id;
    const mins = Math.min(Number(task.duration) || 25, 180);
    timerTotalSec = mins * 60;
    timerRemainingSec = timerTotalSec;
    el.timerSublabel.textContent = `${formatDuration(task.duration)} block`;
    syncActiveTaskDisplay();
    renderRoutineList();
    if (autoStart) startTimer();
  }

  // Timer controls
  function startTimer() {
    if (timerRunning) return;
    timerRunning = true;
    renderTimer();
    timerInterval = setInterval(() => {
      if (timerRemainingSec > 0) {
        timerRemainingSec -= 1;
        renderTimer();
      } else {
        pauseTimer();
        playLavenderChime();
        showToast('Block complete! Ready for the next step.');
      }
    }, 1000);
  }

  function pauseTimer() {
    timerRunning = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    renderTimer();
  }

  // Edit Modal
  function openEditModal(taskId) {
    const task = getDayData().tasks.find((t) => t.id === taskId);
    if (!task) return;
    el.editId.value = task.id;
    el.editTitle.value = task.title;
    el.editCategory.value = task.category;
    el.editTime.value = task.time;
    el.editDuration.value = task.duration;
    el.editNotes.value = task.notes || '';
    el.editModal.classList.remove('hidden');
    el.editTitle.focus();
  }

  function closeEditModal() {
    el.editModal.classList.add('hidden');
  }

  // Clock Loop
  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    el.clockTime.textContent = `${hh}:${mm}`;
    el.clockDate.textContent = now.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  }

  // Event Listeners
  function bindEvents() {
    el.dayPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.day-pill');
      if (!btn) return;
      state.activeDay = btn.dataset.day;
      activeTaskId = null;
      pauseTimer();
      saveState();
      renderAll();
    });

    el.templateSelect.addEventListener('change', () => {
      const val = el.templateSelect.value;
      if (!val) return;
      getDayData().tasks = makeTemplateTasks(val);
      activeTaskId = null;
      pauseTimer();
      saveState();
      renderAll();
      el.templateSelect.value = '';
      showToast('Loaded routine template');
    });

    el.themeToggle.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      renderAll();
    });

    el.soundToggle.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      saveState();
      renderAll();
      showToast(state.soundEnabled ? 'Timer chime on' : 'Timer chime muted');
    });

    el.addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      addTask({
        title: el.newTitle.value,
        category: el.newCategory.value,
        time: el.newTime.value,
        duration: el.newDuration.value,
        notes: el.newNotes.value,
      });
      el.newTitle.value = '';
      el.newNotes.value = '';
      el.newTitle.focus();
    });

    el.quickChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.quick-chip');
      if (!chip) return;
      addTask({
        title: chip.dataset.title,
        category: chip.dataset.cat,
        time: chip.dataset.time,
        duration: Number(chip.dataset.dur),
        notes: chip.dataset.notes,
      });
    });

    el.filterPills.addEventListener('click', (e) => {
      const pill = e.target.closest('.filter-pill');
      if (!pill) return;
      activeFilter = pill.dataset.filter;
      el.filterPills.querySelectorAll('.filter-pill').forEach((p) => p.classList.toggle('active', p === pill));
      renderRoutineList();
    });

    el.btnSortTime.addEventListener('click', sortTasksByTime);
    el.btnCascadeTimes.addEventListener('click', cascadeTimesFromWake);

    el.btnUncheckAll.addEventListener('click', () => {
      getDayData().tasks.forEach((t) => { t.done = false; });
      saveState();
      renderAll();
      showToast('Checkmarks reset for a fresh run');
    });

    // Task Card Click Actions (Delegated)
    el.routineList.addEventListener('click', (e) => {
      const card = e.target.closest('.task-card');
      if (!card) return;
      const id = card.dataset.id;
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.action;

      const dayData = getDayData();
      const idx = dayData.tasks.findIndex((t) => t.id === id);
      if (idx === -1) return;

      if (action === 'toggle') {
        dayData.tasks[idx].done = !dayData.tasks[idx].done;
        if (dayData.tasks[idx].done) {
          playLavenderChime();
        }
        saveState();
        renderAll();
      } else if (action === 'focus') {
        selectTaskForTimer(id, true);
      } else if (action === 'up') {
        moveTask(id, 'up');
      } else if (action === 'down') {
        moveTask(id, 'down');
      } else if (action === 'edit') {
        openEditModal(id);
      } else if (action === 'delete') {
        const removed = dayData.tasks.splice(idx, 1)[0];
        if (activeTaskId === id) {
          activeTaskId = null;
          pauseTimer();
        }
        saveState();
        renderAll();
        showToast(`Removed "${removed.title}"`);
      }
    });

    // Drag & Drop Reordering
    el.routineList.addEventListener('dragstart', (e) => {
      const card = e.target.closest('.task-card');
      if (!card) return;
      dragTaskId = card.dataset.id;
      card.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', dragTaskId);
    });

    el.routineList.addEventListener('dragend', (e) => {
      const card = e.target.closest('.task-card');
      if (card) card.classList.remove('dragging');
      el.routineList.querySelectorAll('.drag-over').forEach((c) => c.classList.remove('drag-over'));
      dragTaskId = null;
    });

    el.routineList.addEventListener('dragover', (e) => {
      e.preventDefault();
      const card = e.target.closest('.task-card');
      if (!card || card.dataset.id === dragTaskId) return;
      el.routineList.querySelectorAll('.drag-over').forEach((c) => c.classList.remove('drag-over'));
      card.classList.add('drag-over');
    });

    el.routineList.addEventListener('drop', (e) => {
      e.preventDefault();
      const card = e.target.closest('.task-card');
      if (!card) return;
      card.classList.remove('drag-over');
      const targetId = card.dataset.id;
      const sourceId = dragTaskId || e.dataTransfer.getData('text/plain');
      reorderTasksById(sourceId, targetId);
    });

    // Timer Controls
    el.timerStartBtn.addEventListener('click', () => {
      if (timerRunning) pauseTimer();
      else startTimer();
    });

    el.timerPlus5Btn.addEventListener('click', () => {
      timerRemainingSec += 5 * 60;
      timerTotalSec += 5 * 60;
      renderTimer();
      showToast('Added 5 minutes to timer');
    });

    el.timerDoneBtn.addEventListener('click', () => {
      const tasks = getDayData().tasks;
      if (activeTaskId) {
        const current = tasks.find((t) => t.id === activeTaskId);
        if (current) current.done = true;
      }
      playLavenderChime();
      const next = tasks.find((t) => !t.done);
      activeTaskId = next ? next.id : null;
      pauseTimer();
      saveState();
      renderAll();
      if (next) {
        selectTaskForTimer(next.id, false);
        showToast(`Completed! Up next: "${next.title}"`);
      } else {
        showToast('All tasks for the day are complete!');
      }
    });

    // Sleep & Eat Anchors
    [
      ['wake', el.anchorWake],
      ['sleep', el.anchorSleep],
      ['breakfast', el.anchorBreakfast],
      ['lunch', el.anchorLunch],
      ['dinner', el.anchorDinner],
    ].forEach(([key, input]) => {
      input.addEventListener('change', () => {
        getDayData().anchors[key] = input.value;
        saveState();
        renderSummaryAndAnchors();
      });
    });

    el.btnSyncAnchors.addEventListener('click', () => {
      const dayData = getDayData();
      const { wake, sleep, breakfast, lunch, dinner } = dayData.anchors;
      const sleepDur = calcSleepHours(wake, sleep);
      const specs = [
        { anchorKey: 'wake', title: 'Wake Up & Morning Light', category: 'sleep', time: wake, duration: 20, notes: 'Hydrate & stretch gently' },
        { anchorKey: 'breakfast', title: 'Nourishing Breakfast', category: 'eat', time: breakfast, duration: 30, notes: 'Balanced morning meal' },
        { anchorKey: 'lunch', title: 'Mindful Lunch', category: 'eat', time: lunch, duration: 45, notes: 'Step away from screens' },
        { anchorKey: 'dinner', title: 'Evening Dinner', category: 'eat', time: dinner, duration: 45, notes: 'Warm nourishing meal' },
        { anchorKey: 'sleep', title: 'Bedtime / Sleep', category: 'sleep', time: sleep, duration: sleepDur, notes: `${(sleepDur / 60).toFixed(1).replace(/\.0$/, '')}h restful sleep` },
      ];

      specs.forEach((spec) => {
        const existing = dayData.tasks.find((t) => t.anchorKey === spec.anchorKey);
        if (existing) {
          existing.time = spec.time;
          if (spec.anchorKey === 'sleep') {
            existing.duration = spec.duration;
            existing.notes = spec.notes;
          }
        } else {
          dayData.tasks.push({
            id: uid(),
            ...spec,
            done: false,
          });
        }
      });

      dayData.tasks.sort((a, b) => timeToMinutes(a.time) - timeToMinutes(b.time));
      saveState();
      renderAll();
      showToast('Synced Sleep & Eat times into your routine');
    });

    // How You're Feeling Today — Emoji Rain & Energy Slider Animation
    let lastEnergyRainAt = 0;
    let lastEnergyRainLevel = null;

    function trimEmojiLayer(maxNodes = 75) {
      if (!el.emojiRainLayer) return;
      while (el.emojiRainLayer.childElementCount > maxNodes) {
        el.emojiRainLayer.removeChild(el.emojiRainLayer.firstElementChild);
      }
    }

    function getSelectedMoodEmojiPool(feelings, prioritizedMood) {
      const pool = [];
      if (prioritizedMood && MOOD_EMOJIS[prioritizedMood]) {
        pool.push(...MOOD_EMOJIS[prioritizedMood], ...MOOD_EMOJIS[prioritizedMood]);
      }
      if (Array.isArray(feelings)) {
        feelings.forEach((m) => {
          if (MOOD_EMOJIS[m]) pool.push(...MOOD_EMOJIS[m]);
        });
      }
      return pool.length ? pool : ['😌', '✨', '🫧'];
    }

    function spawnEmojiRain(emojiPool, count = 24) {
      if (!el.emojiRainLayer || !emojiPool || !emojiPool.length) return;
      trimEmojiLayer(75);
      for (let i = 0; i < count; i++) {
        const drop = document.createElement('span');
        drop.className = 'emoji-drop';
        drop.textContent = emojiPool[Math.floor(Math.random() * emojiPool.length)];
        const leftVw = 2 + Math.random() * 94;
        const sizeRem = 1.25 + Math.random() * 0.95;
        const duration = 1.7 + Math.random() * 1.15;
        const delay = Math.random() * 0.42;
        const drift = (Math.random() - 0.5) * 90;
        const rotStart = -25 + Math.random() * 50;
        const rotEnd = rotStart + (Math.random() - 0.5) * 90;

        drop.style.left = `${leftVw}vw`;
        drop.style.fontSize = `${sizeRem.toFixed(2)}rem`;
        drop.style.setProperty('--duration', `${duration.toFixed(2)}s`);
        drop.style.setProperty('--delay', `${delay.toFixed(2)}s`);
        drop.style.setProperty('--drift', `${drift.toFixed(1)}px`);
        drop.style.setProperty('--rot-start', `${rotStart.toFixed(1)}deg`);
        drop.style.setProperty('--rot-end', `${rotEnd.toFixed(1)}deg`);

        el.emojiRainLayer.appendChild(drop);
        const cleanupMs = Math.ceil((duration + delay) * 1000) + 120;
        drop.addEventListener('animationend', () => drop.remove(), { once: true });
        setTimeout(() => { if (drop.parentNode) drop.remove(); }, cleanupMs);
      }
    }

    function spawnSliderEmojiBurst(sliderEl, emojiPool, count = 7) {
      if (!el.emojiRainLayer || !sliderEl || !emojiPool || !emojiPool.length) return;
      trimEmojiLayer(75);
      const rect = sliderEl.getBoundingClientRect();
      const min = Number(sliderEl.min || 1);
      const max = Number(sliderEl.max || 5);
      const val = Number(sliderEl.value || 3);
      const ratio = max > min ? (val - min) / (max - min) : 0.5;
      const thumbPadding = 9;
      const thumbX = rect.left + thumbPadding + ratio * Math.max(0, rect.width - thumbPadding * 2);
      const thumbY = rect.top + rect.height / 2;

      for (let i = 0; i < count; i++) {
        const spark = document.createElement('span');
        spark.className = 'emoji-burst';
        spark.textContent = emojiPool[Math.floor(Math.random() * emojiPool.length)];
        const dx = (Math.random() - 0.5) * 115;
        const dy = -(42 + Math.random() * 72);
        const rot = (Math.random() - 0.5) * 44;
        const sizeRem = 1.05 + Math.random() * 0.55;
        const duration = 0.78 + Math.random() * 0.34;

        spark.style.left = `${thumbX.toFixed(1)}px`;
        spark.style.top = `${thumbY.toFixed(1)}px`;
        spark.style.fontSize = `${sizeRem.toFixed(2)}rem`;
        spark.style.setProperty('--dx', `${dx.toFixed(1)}px`);
        spark.style.setProperty('--dy', `${dy.toFixed(1)}px`);
        spark.style.setProperty('--rot', `${rot.toFixed(1)}deg`);
        spark.style.setProperty('--duration', `${duration.toFixed(2)}s`);

        el.emojiRainLayer.appendChild(spark);
        spark.addEventListener('animationend', () => spark.remove(), { once: true });
        setTimeout(() => { if (spark.parentNode) spark.remove(); }, Math.ceil(duration * 1000) + 120);
      }
    }

    function animateEnergyBadge() {
      if (!el.energyEmoji) return;
      el.energyEmoji.classList.remove('pop');
      void el.energyEmoji.offsetWidth;
      el.energyEmoji.classList.add('pop');
    }

    el.moodPills.addEventListener('click', (e) => {
      const btn = e.target.closest('.mood-pill');
      if (!btn) return;
      const dayData = getDayData();
      if (!Array.isArray(dayData.feelings)) {
        dayData.feelings = dayData.mood ? [dayData.mood] : [];
      }
      const mood = btn.dataset.mood;
      const idx = dayData.feelings.indexOf(mood);
      const isSelecting = idx === -1;
      if (isSelecting) {
        dayData.feelings.push(mood);
      } else {
        dayData.feelings.splice(idx, 1);
      }
      saveState();
      renderFeelingSection();

      if (isSelecting) {
        spawnEmojiRain(getSelectedMoodEmojiPool(dayData.feelings, mood), 26);
      } else if (dayData.feelings.length) {
        spawnEmojiRain(getSelectedMoodEmojiPool(dayData.feelings), 12);
      } else {
        spawnEmojiRain(MOOD_EMOJIS[mood] || ['🫧', '🍃'], 8);
      }
    });

    el.energySlider.addEventListener('input', () => {
      const energy = Number(el.energySlider.value) || 3;
      getDayData().energy = energy;
      saveState();
      renderFeelingSection();
      animateEnergyBadge();

      const energyPool = (ENERGY_EMOJIS[energy] || ENERGY_EMOJIS[3]).pool;
      spawnSliderEmojiBurst(el.energySlider, energyPool, 7);

      const now = Date.now();
      if (energy !== lastEnergyRainLevel || now - lastEnergyRainAt > 240) {
        lastEnergyRainLevel = energy;
        lastEnergyRainAt = now;
        spawnEmojiRain(energyPool, 10);
      }
    });

    el.btnFeelingReset.addEventListener('click', () => {
      const now = new Date();
      const nowTime = minutesToTime(now.getHours() * 60 + now.getMinutes());
      addTask({
        title: '15m Gentle Breathing & Hydration Reset',
        category: 'selfcare',
        time: nowTime,
        duration: 15,
        notes: 'Slow breathing, sip water, relax shoulders',
      });
    });

    el.dailyIntention.addEventListener('input', () => {
      getDayData().intention = el.dailyIntention.value;
      saveState();
    });

    el.btnSaveCheckin.addEventListener('click', () => {
      const dayData = getDayData();
      if (!Array.isArray(dayData.feelingLogs)) dayData.feelingLogs = [];
      const now = new Date();
      const timeLabel = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const entry = {
        id: uid(),
        time: timeLabel,
        feelings: (dayData.feelings && dayData.feelings.length) ? [...dayData.feelings] : ['Calm'],
        energy: dayData.energy || 3,
        note: (el.dailyIntention.value || '').trim(),
      };
      dayData.feelingLogs.unshift(entry);
      saveState();
      renderFeelingSection();
      const energyPool = (ENERGY_EMOJIS[entry.energy] || ENERGY_EMOJIS[3]).pool;
      spawnEmojiRain([...getSelectedMoodEmojiPool(entry.feelings), ...energyPool], 28);
      showToast('Saved today’s feeling check-in');
    });

    el.checkinHistory.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-log]');
      if (!btn) return;
      const logId = btn.dataset.removeLog;
      const dayData = getDayData();
      if (!Array.isArray(dayData.feelingLogs)) return;
      dayData.feelingLogs = dayData.feelingLogs.filter((l) => l.id !== logId);
      saveState();
      renderFeelingSection();
    });

    // Edit Modal Events
    el.closeEditModal.addEventListener('click', closeEditModal);
    el.cancelEditBtn.addEventListener('click', closeEditModal);
    el.editModal.addEventListener('click', (e) => {
      if (e.target === el.editModal) closeEditModal();
    });

    el.editModal.querySelectorAll('.dur-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        el.editDuration.value = chip.dataset.dur;
      });
    });

    el.editForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = el.editId.value;
      const task = getDayData().tasks.find((t) => t.id === id);
      if (!task) return;
      task.title = el.editTitle.value.trim() || task.title;
      task.category = el.editCategory.value;
      task.time = el.editTime.value || task.time;
      task.duration = Math.max(5, Math.min(720, Number(el.editDuration.value) || 30));
      task.notes = el.editNotes.value.trim();

      saveState();
      closeEditModal();
      renderAll();
      showToast(`Updated "${task.title}"`);
    });

    el.editDeleteBtn.addEventListener('click', () => {
      const id = el.editId.value;
      const tasks = getDayData().tasks;
      const idx = tasks.findIndex((t) => t.id === id);
      if (idx !== -1) {
        const removed = tasks.splice(idx, 1)[0];
        if (activeTaskId === id) {
          activeTaskId = null;
          pauseTimer();
        }
        saveState();
        closeEditModal();
        renderAll();
        showToast(`Deleted "${removed.title}"`);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !el.editModal.classList.contains('hidden')) {
        closeEditModal();
      }
    });
  }

  // Init
  const COMFORT_NOTES = [
    "Take a slow breath. You don't have to carry the whole week at once — just one gentle, mindful step today is more than enough.",
    "Progress isn't always loud. Quiet consistency, nourishing meals, and real rest are victories worth celebrating too.",
    "You are allowed to move at a human pace. Even small, unhurried moments move you softly forward.",
    "Drop your shoulders, unclench your jaw, and begin fresh from right where you are. Today is yours to shape gently.",
    "Your energy is precious. Protect your peace, honor your body's rhythm, and be kind to yourself as you grow.",
    "One calm block of focus at a time. You are doing better than you think, and you never have to rush your becoming.",
    "Rest is not a reward you have to earn through exhaustion — it is the soil where your clarity and strength grow.",
    "Nothing outside you deserves to steal your inner calm. Return to your breath whenever the day feels heavy.",
    "Even on low-energy days, showing up for one small act of care counts as meaningful momentum.",
    "Let go of yesterday's unfinished list. Right now, in this quiet minute, you only need to choose what feels kind and steady.",
    "Growth happens in soft rhythms: a sip of water, a short stretch, a focused hour, and an unhurried evening.",
    "Be as patient and encouraging with yourself today as you would be with someone you deeply care about.",
    "You do not need everything figured out today. Clarity arrives step by step while you keep moving gently.",
    "Slow mornings, warm meals, and peaceful pauses are part of a productive life, not interruptions to it.",
    "Every effort you plant with care — even the quiet ones nobody else sees — is quietly shaping your future.",
    "It is okay to pause, reset your pace, and start this hour anew without guilt or pressure.",
    "Calmness is a superpower. Move steadily, breathe deeply, and trust that you are capable of handling what comes.",
    "Nourish your mind with kind thoughts today; your nervous system is listening to how gently you speak to yourself.",
    "Small routines done with care build extraordinary confidence over time. Keep it simple, soft, and steady.",
    "May today bring you clear focus when you work, warmth when you eat, and deep peace when you finally rest."
  ];

  function buildShuffledNoteDeck(excludeIndex) {
    const indices = COMFORT_NOTES.map((_, i) => i);
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    if (typeof excludeIndex === 'number' && indices.length > 1 && indices[0] === excludeIndex) {
      [indices[0], indices[indices.length - 1]] = [indices[indices.length - 1], indices[0]];
    }
    return indices;
  }

  function initWelcomeScreen() {
    if (!el.welcomeScreen) return;
    document.body.classList.add('welcome-locked');

    // Time-aware soothing greeting
    const hr = new Date().getHours();
    let timeGreeting = 'Gentle Night · Welcome Back';
    let headline = 'Rest Your Mind, Unwind Gently';
    if (hr >= 5 && hr < 12) {
      timeGreeting = 'Good Morning · Welcome to Innerverse';
      headline = 'Breathe In Calm, Begin Your Day Softly';
    } else if (hr >= 12 && hr < 17) {
      timeGreeting = 'Good Afternoon · Welcome to Innerverse';
      headline = 'Pause, Reset & Move at Your Pace';
    } else if (hr >= 17 && hr < 21) {
      timeGreeting = 'Good Evening · Welcome to Innerverse';
      headline = 'Slow Down & Honor Your Rhythm';
    }
    if (el.welcomeGreeting) el.welcomeGreeting.textContent = timeGreeting;
    if (el.welcomeTitle) el.welcomeTitle.textContent = headline;

    // Non-repeating shuffled note deck persisted across refreshes
    const DECK_KEY = 'innerverse_note_deck_v1';
    const LAST_KEY = 'innerverse_last_note_v1';
    let lastIdx = null;
    let deck = [];
    try {
      const savedLast = localStorage.getItem(LAST_KEY);
      if (savedLast !== null) lastIdx = Number(savedLast);
      const savedDeck = JSON.parse(localStorage.getItem(DECK_KEY) || '[]');
      if (Array.isArray(savedDeck)) {
        deck = savedDeck.filter((n) => Number.isInteger(n) && n >= 0 && n < COMFORT_NOTES.length);
      }
    } catch (_) {}

    function drawNextNoteIndex() {
      if (!deck.length) {
        deck = buildShuffledNoteDeck(lastIdx);
      }
      const next = deck.shift();
      lastIdx = next;
      try {
        localStorage.setItem(DECK_KEY, JSON.stringify(deck));
        localStorage.setItem(LAST_KEY, String(lastIdx));
      } catch (_) {}
      return next;
    }

    const initialIdx = drawNextNoteIndex();
    if (el.welcomeNoteText) {
      el.welcomeNoteText.textContent = COMFORT_NOTES[initialIdx];
    }

    let noteSwitchTimer = null;
    function showNextNote() {
      if (!el.welcomeNoteText) return;
      clearTimeout(noteSwitchTimer);
      const nextIdx = drawNextNoteIndex();
      el.welcomeNoteText.classList.add('is-switching');
      noteSwitchTimer = setTimeout(() => {
        el.welcomeNoteText.textContent = COMFORT_NOTES[nextIdx];
        el.welcomeNoteText.classList.remove('is-switching');
      }, 220);
    }

    if (el.welcomeNextNote) {
      el.welcomeNextNote.addEventListener('click', showNextNote);
    }

    // Spawn floating serene particles
    if (el.welcomeParticles) {
      const symbols = ['✨', '🪷', '🫧', '🍃', '💜', '🌸', '✦'];
      for (let i = 0; i < 20; i++) {
        const p = document.createElement('span');
        p.className = 'welcome-particle';
        p.textContent = symbols[i % symbols.length];
        p.style.left = `${(3 + Math.random() * 94).toFixed(1)}%`;
        p.style.fontSize = `${(0.95 + Math.random() * 0.85).toFixed(2)}rem`;
        p.style.setProperty('--dur', `${(7.5 + Math.random() * 6).toFixed(2)}s`);
        p.style.setProperty('--del', `${(-Math.random() * 10).toFixed(2)}s`);
        p.style.setProperty('--sway', `${((Math.random() - 0.5) * 90).toFixed(1)}px`);
        p.style.setProperty('--spin', `${((Math.random() - 0.5) * 240).toFixed(1)}deg`);
        el.welcomeParticles.appendChild(p);
      }
    }

    // Guided breathing text synced to 10s cycle (4s in -> 2s hold -> 4s out)
    let breathTimer = null;
    function updateBreathCue(phaseIdx) {
      if (!el.welcomeBreathCue) return;
      const phases = [
        { text: 'Breathe in slowly...', ms: 4000 },
        { text: 'Hold gently...', ms: 2000 },
        { text: 'Breathe out & soften...', ms: 4000 },
      ];
      const current = phases[phaseIdx % phases.length];
      el.welcomeBreathCue.textContent = current.text;
      breathTimer = setTimeout(() => updateBreathCue((phaseIdx + 1) % phases.length), current.ms);
    }
    updateBreathCue(0);

    let dismissed = false;
    function dismissWelcome() {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(breathTimer);
      clearTimeout(noteSwitchTimer);
      document.body.classList.remove('welcome-locked');
      el.welcomeScreen.classList.add('is-leaving');
      if (el.appShell) el.appShell.classList.add('app-entering');

      // Gentle welcome shimmer shower using emoji rain
      if (el.emojiRainLayer) {
        const welcomePool = ['✨', '🪷', '🫧', '💜', '🌸', '😌'];
        for (let i = 0; i < 22; i++) {
          const drop = document.createElement('span');
          drop.className = 'emoji-drop';
          drop.textContent = welcomePool[Math.floor(Math.random() * welcomePool.length)];
          drop.style.left = `${(2 + Math.random() * 94).toFixed(1)}vw`;
          drop.style.fontSize = `${(1.2 + Math.random() * 0.8).toFixed(2)}rem`;
          const dur = 1.8 + Math.random() * 0.9;
          const del = Math.random() * 0.35;
          drop.style.setProperty('--duration', `${dur.toFixed(2)}s`);
          drop.style.setProperty('--delay', `${del.toFixed(2)}s`);
          drop.style.setProperty('--drift', `${((Math.random() - 0.5) * 80).toFixed(1)}px`);
          drop.style.setProperty('--rot-start', `${(-20 + Math.random() * 40).toFixed(1)}deg`);
          drop.style.setProperty('--rot-end', `${(-35 + Math.random() * 70).toFixed(1)}deg`);
          el.emojiRainLayer.appendChild(drop);
          drop.addEventListener('animationend', () => drop.remove(), { once: true });
          setTimeout(() => { if (drop.parentNode) drop.remove(); }, Math.ceil((dur + del) * 1000) + 120);
        }
      }

      setTimeout(() => {
        el.welcomeScreen.classList.add('is-gone');
      }, 660);
    }

    if (el.enterInnerverseBtn) {
      el.enterInnerverseBtn.addEventListener('click', dismissWelcome);
    }
    el.welcomeScreen.addEventListener('click', (e) => {
      if (e.target === el.welcomeScreen || e.target.classList.contains('welcome-aurora')) {
        dismissWelcome();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (!dismissed && (e.key === 'Enter' || e.key === 'Escape')) {
        dismissWelcome();
      }
    });
  }

  updateClock();
  setInterval(updateClock, 15000);
  bindEvents();
  renderAll();
  initWelcomeScreen();
})();
