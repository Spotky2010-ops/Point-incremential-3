const STORAGE_KEY = 'point-incremential-3-save-v2';
const THEME_KEY = 'point-incremential-3-theme';
const SAVE_VERSION = 2;
const PRESTIGE_THRESHOLD = 100;
const SUPER_PRESTIGE_THRESHOLD = 1000000;
const BASE_PER_CLICK = 1;
const BASE_PER_SECOND = 0;
const RANK_START_THRESHOLD = 1000;
const RANK_GROWTH = 1.325;
const RANK_TITLES = ['Rookie', 'Pro', 'Elite', 'Legend', 'Mythic', 'Ascendant', 'Grandmaster', 'Super', 'Ultra', 'Rank 10+', 'Rank 10+'];
const TIER_BURST_REWARDS = [500, 2000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 10000000000];
const PRESTIGE_LAYER_UNLOCKS = [0, 3, 10, 20, 30];
const PRESTIGE_LAYER_NAMES = ['Layer 1', 'Layer 2', 'Layer 3', 'Layer 4', 'Super Prestige'];

const pointsEl = document.getElementById('points');
const perClickEl = document.getElementById('per-click');
const perSecondEl = document.getElementById('per-second');
const prestigeDisplayEl = document.getElementById('prestige-display');
const rankDisplayEl = document.getElementById('rank-display');
const prestigeInfoEl = document.getElementById('prestige-info');
const rankInfoEl = document.getElementById('rank-info');
const gainButton = document.getElementById('gain-points');
const upgradesEl = document.getElementById('upgrades');
const achievementsEl = document.getElementById('achievements');
const startButton = document.getElementById('start-button');
const prestigeButton = document.getElementById('prestige-button');
const rankUpButton = document.getElementById('rank-up-button');
const resetSaveButton = document.getElementById('reset-save');
const startScreen = document.getElementById('start-screen');
const gameApp = document.getElementById('game-app');
const settingsToggle = document.getElementById('settings-toggle');
const settingsDropdown = document.getElementById('settings-dropdown');
const themeButton = document.getElementById('theme-toggle');
const themeModeButton = document.getElementById('theme-mode');
const themeStatusBadge = document.getElementById('theme-status-badge');
const shopTabs = Array.from(document.querySelectorAll('.shop-tab'));
const shopPanels = Array.from(document.querySelectorAll('.panel-content'));

let points = 0;
let pointsPerClick = BASE_PER_CLICK;
let pointsPerSecond = BASE_PER_SECOND;
let prestige = 0;
let rank = 0;
let superPrestige = 0;
let gameStarted = false;
let themePreference = 'auto';
let prestigeLayer = 0;

const achievements = [
  { id: 'first-points', title: 'First Spark', description: 'Earn your first point.', check: () => points >= 1 },
  { id: 'first-rank', title: 'Rising Rank', description: 'Reach Rank 1.', check: () => rank >= 1 },
  { id: 'rank-three', title: 'Tier 3', description: 'Unlock automated Rank Up at Tier 3.', check: () => rank >= 3 },
  { id: 'rank-ten', title: 'Rank 10', description: 'Unlock the 3rd Prestige Layer at Rank 10.', check: () => rank >= 10 },
  { id: 'prestige-one', title: 'The Rebirth', description: 'Complete your first Prestige.', check: () => prestige >= 1 },
  { id: 'prestige-layer-four', title: 'The Final Layer', description: 'Unlock Prestige Layer 4.', check: () => rank >= 20 },
  { id: 'super-prestige', title: 'Super Prestige', description: 'Reach the Super Prestige layer.', check: () => superPrestige >= 1 },
];

const upgrades = [
  {
    id: 'cursor',
    name: 'Basic Cursor',
    description: 'A stronger cursor gives +1 point per click.',
    baseCost: 10,
    costScale: 1.05,
    clickBonus: 1,
    passiveBonus: 0,
    owned: 0,
  },
  {
    id: 'manual',
    name: 'Manual Power',
    description: 'Extra hand strength adds +2 points per click.',
    baseCost: 25,
    costScale: 1.1,
    clickBonus: 2,
    passiveBonus: 0,
    owned: 0,
  },
  {
    id: 'printer',
    name: 'Point Printer',
    description: 'Printers begin producing passive points.',
    baseCost: 50,
    costScale: 1.15,
    clickBonus: 0,
    passiveBonus: 1,
    owned: 0,
  },
  {
    id: 'operator',
    name: 'Operator Crew',
    description: 'Hire a few workers for +3 per click.',
    baseCost: 100,
    costScale: 1.2,
    clickBonus: 3,
    passiveBonus: 0,
    owned: 0,
  },
  {
    id: 'factory',
    name: 'Mini Factory',
    description: 'Automated production creates +5 per second.',
    baseCost: 250,
    costScale: 1.25,
    clickBonus: 0,
    passiveBonus: 5,
    owned: 0,
  },
  {
    id: 'research',
    name: 'Research Lab',
    description: 'New science improves your click power by +5.',
    baseCost: 500,
    costScale: 1.3,
    clickBonus: 5,
    passiveBonus: 0,
    owned: 0,
  },
  {
    id: 'drone',
    name: 'Drone Squad',
    description: 'Drones add +8 per second.',
    baseCost: 750,
    costScale: 1.35,
    clickBonus: 0,
    passiveBonus: 8,
    owned: 0,
  },
  {
    id: 'orbital',
    name: 'Orbital Relay',
    description: 'Space infrastructure gives +12 per click.',
    baseCost: 1000,
    costScale: 1.4,
    clickBonus: 12,
    passiveBonus: 0,
    owned: 0,
  },
  {
    id: 'quantum',
    name: 'Quantum Engine',
    description: 'Quantum power creates +20 per second.',
    baseCost: 1500,
    costScale: 1.425,
    clickBonus: 0,
    passiveBonus: 20,
    owned: 0,
  },
  {
    id: 'legend',
    name: 'Legendary Core',
    description: 'adds +25 per click and +35 per second.',
    baseCost: 2000,
    costScale: 1.45,
    clickBonus: 25,
    passiveBonus: 35,
    owned: 0,
  },
  {
    id: 'Master',
    name: 'Master Core',
    description: 'adds +50 per click and +100 per second.',
    baseCost: 5000,
    costScale: 1.475,
    clickBonus: 50,
    passiveBonus: 100,
    owned: 0,
  },
  {
    id: 'Genius',
    name: 'Genius',
    description: 'adds +150 per click and +500 per second.',
    baseCost: 7500,
    costScale: 1.45,
    clickBonus: 150,
    passiveBonus: 500,
    owned: 0,
  },
  {
    id: 'Super Genius',
    name: ' Super Genius',
    description: 'adds +500 per click and +1000 per second.',
    baseCost: 10000,
    costScale: 1.4,
    clickBonus: 500,
    passiveBonus: 1000,
    owned: 0,
  },
  {
    id: 'Upgrade 14',
    name: 'Upgrade 14',
    description: 'adds +1.5K per click and +3K per second.',
    baseCost: 50000,
    costScale: 1.35,
    clickBonus: 1500,
    passiveBonus: 3000,
    owned: 0,
  },
  {
    id: 'Upgrade 15',
    name: ' Upgrade 15',
    description: 'adds +5K per click and +10K per second.',
    baseCost: 100000,
    costScale: 1.325,
    clickBonus: 5000,
    passiveBonus: 10000,
    owned: 0,
  },
  {
    id: 'Upgrade 16',
    name: 'Upgrade 16',
    description: 'adds +20K per click and +50K per second.',
    baseCost: 150000,
    costScale: 1.3,
    clickBonus: 20000,
    passiveBonus: 50000,
    owned: 0,
  },
  {
    id: 'Upgrade 17',
    name: 'Upgrade 17',
    description: 'adds +50K per click and +100K per second.',
    baseCost: 500000,
    costScale: 1.3,
    clickBonus: 50000,
    passiveBonus: 100000,
    owned: 0,
  },
  {
    id: 'Upgrade 18',
    name: 'Upgrade 18',
    description: 'adds +200K per click and +500K per second.',
    baseCost: 2000000,
    costScale: 1.3,
    clickBonus: 200000,
    passiveBonus: 500000,
    owned: 0,
  },
  {
    id: 'Upgrade 19',
    name: 'Upgrade 19',
    description: 'adds +500K per click and +1M per second.',
    baseCost: 10000000,
    costScale: 1.3,
    clickBonus: 500000,
    passiveBonus: 1000000,
    owned: 0,
  },
  {
    id: 'Upgrade 20',
    name: 'Upgrade 20',
    description: 'The final upgrade adds +7.5M per click and +15M per second.',
    baseCost: 25000000,
    costScale: 1.3,
    clickBonus: 7500000,
    passiveBonus: 15000000,
    owned: 0,
  },
  {
    id: 'super-prestige-1',
    name: 'Super Prestige I',
    description: 'Adds +2.5K per click and +5K per second.',
    baseCost: 1000000,
    costScale: 1.5,
    clickBonus: 2500,
    passiveBonus: 5000,
    owned: 0,
  },
  {
    id: 'super-prestige-2',
    name: 'Super Prestige II',
    description: 'Adds +5K per click and +12K per second.',
    baseCost: 2500000,
    costScale: 1.52,
    clickBonus: 5000,
    passiveBonus: 12000,
    owned: 0,
  },
  {
    id: 'super-prestige-3',
    name: 'Super Prestige III',
    description: 'Adds +12K per click and +28K per second.',
    baseCost: 7500000,
    costScale: 1.54,
    clickBonus: 12000,
    passiveBonus: 28000,
    owned: 0,
  },
  {
    id: 'super-prestige-4',
    name: 'Super Prestige IV',
    description: 'Adds +25K per click and +60K per second.',
    baseCost: 15000000,
    costScale: 1.56,
    clickBonus: 25000,
    passiveBonus: 60000,
    owned: 0,
  },
  {
    id: 'super-prestige-5',
    name: 'Super Prestige V',
    description: 'Adds +60K per click and +150K per second.',
    baseCost: 40000000,
    costScale: 1.58,
    clickBonus: 60000,
    passiveBonus: 150000,
    owned: 0,
  },
  {
    id: 'super-prestige-6',
    name: 'Super Prestige VI',
    description: 'Adds +150K per click and +375K per second.',
    baseCost: 100000000,
    costScale: 1.6,
    clickBonus: 150000,
    passiveBonus: 375000,
    owned: 0,
  },
  {
    id: 'super-prestige-7',
    name: 'Super Prestige VII',
    description: 'Adds +400K per click and +900K per second.',
    baseCost: 250000000,
    costScale: 1.62,
    clickBonus: 400000,
    passiveBonus: 900000,
    owned: 0,
  },
  {
    id: 'super-prestige-8',
    name: 'Super Prestige VIII',
    description: 'Adds +1.2M per click and +2.5M per second.',
    baseCost: 750000000,
    costScale: 1.64,
    clickBonus: 1200000,
    passiveBonus: 2500000,
    owned: 0,
  },
  {
    id: 'super-prestige-9',
    name: 'Super Prestige IX',
    description: 'Adds +3M per click and +7.5M per second.',
    baseCost: 2000000000,
    costScale: 1.66,
    clickBonus: 3000000,
    passiveBonus: 7500000,
    owned: 0,
  },
  {
    id: 'super-prestige-10',
    name: 'Super Prestige X',
    description: 'Adds +8M per click and +20M per second.',
    baseCost: 5000000000,
    costScale: 1.68,
    clickBonus: 8000000,
    passiveBonus: 20000000,
    owned: 0,
  },
];

function getRankTitle(level) {
  return RANK_TITLES[Math.min(Math.max(level, 0), RANK_TITLES.length - 1)];
}

function getRankRequirement(level) {
  return Math.floor(RANK_START_THRESHOLD * Math.pow(RANK_GROWTH, Math.max(level, 0)));
}

function getRankReward(level) {
  const burstTier = Math.min(Math.floor(level / 2), TIER_BURST_REWARDS.length - 1);
  return TIER_BURST_REWARDS[burstTier];
}

function getUnlockedPrestigeLayer() {
  let highestUnlocked = 0;
  for (let i = 1; i < PRESTIGE_LAYER_UNLOCKS.length; i += 1) {
    if (rank >= PRESTIGE_LAYER_UNLOCKS[i]) {
      highestUnlocked = i;
    }
  }
  return highestUnlocked;
}

function getPrestigeLayerGain(layerIndex) {
  const multiplier = Math.max(1, layerIndex + 1);
  const baseGain = Math.max(1, Math.floor(points / PRESTIGE_THRESHOLD) * multiplier);
  if (layerIndex === 4) {
    return Math.max(1, baseGain + Math.floor(superPrestige / 2) + 1);
  }
  return baseGain;
}

function setGameVisibility(visible) {
  if (startScreen) {
    startScreen.classList.toggle('hidden', !visible);
    startScreen.classList.toggle('visible', visible);
  }

  if (gameApp) {
    gameApp.classList.toggle('hidden', visible);
    gameApp.classList.toggle('visible', !visible);
  }
}

function formatNumber(value) {
  const safeValue = Number.isFinite(value) ? value : 0;
  return formatTieredNumber(Math.max(0, Math.floor(safeValue)));
}

function showTierBurstPopup(amount) {
  const existingPopup = document.querySelector('.tier-burst-popup');
  if (existingPopup) {
    existingPopup.remove();
  }

  const popup = document.createElement('div');
  popup.className = 'tier-burst-popup';
  popup.textContent = `Tier Burst! +${formatNumber(amount)}`;

  popup.style.position = 'fixed';
  popup.style.top = '20px';
  popup.style.right = '20px';
  popup.style.zIndex = '9999';
  popup.style.padding = '12px 18px';
  popup.style.borderRadius = '14px';
  popup.style.background = 'linear-gradient(135deg, rgba(124,58,237,0.96), rgba(34,197,94,0.96), rgba(250,204,21,0.9))';
  popup.style.color = '#fff';
  popup.style.fontWeight = '800';
  popup.style.fontSize = '1rem';
  popup.style.letterSpacing = '0.04em';
  popup.style.boxShadow = '0 0 0 2px rgba(255,255,255,0.52), 0 0 18px rgba(124,58,237,0.8), 0 0 30px rgba(250,204,21,0.6), 0 0 50px rgba(34,197,94,0.45)';
  popup.style.border = '1px solid rgba(255,255,255,0.7)';
  popup.style.opacity = '0';
  popup.style.transform = 'translateY(-18px) scale(0.92) rotate(-3deg)';
  popup.style.transition = 'opacity 0.18s ease, transform 0.18s ease';
  popup.style.filter = 'saturate(1.5)';
  popup.style.textShadow = '0 0 12px rgba(255,255,255,0.5)';

  document.body.appendChild(popup);

  requestAnimationFrame(() => {
    popup.style.opacity = '1';
    popup.style.transform = 'translateY(0) scale(1.08) rotate(0deg)';
  });

  window.setTimeout(() => {
    popup.style.opacity = '0';
    popup.style.transform = 'translateY(-8px) scale(0.98) rotate(1deg)';
    window.setTimeout(() => popup.remove(), 200);
  }, 1200);
}

function getUpgradeCost(upgrade) {
  const owned = Number.isFinite(upgrade.owned) ? Math.max(0, Math.floor(upgrade.owned)) : 0;
  return Math.floor(upgrade.baseCost * Math.pow(upgrade.costScale, owned));
}

function syncDerivedStats() {
  let clickPower = BASE_PER_CLICK + prestige + rank * 2 + superPrestige * 2;
  let passivePower = BASE_PER_SECOND + prestige + rank * 3 + superPrestige * 5;

  upgrades.forEach((upgrade) => {
    const owned = Number.isFinite(upgrade.owned) ? Math.max(0, Math.floor(upgrade.owned)) : 0;
    clickPower += owned * upgrade.clickBonus;
    passivePower += owned * upgrade.passiveBonus;
  });

  pointsPerClick = clickPower;
  pointsPerSecond = passivePower;
}

function normalizeUpgradeList(rawUpgrades) {
  const normalized = upgrades.map((upgrade) => ({
    id: upgrade.id,
    owned: 0,
  }));

  if (!Array.isArray(rawUpgrades)) return normalized;

  rawUpgrades.forEach((rawUpgrade) => {
    if (!rawUpgrade || typeof rawUpgrade.id !== 'string') return;
    const matchingUpgrade = upgrades.find((upgrade) => upgrade.id === rawUpgrade.id);
    if (!matchingUpgrade) return;

    const owned = Number(rawUpgrade.owned);
    if (Number.isFinite(owned)) {
      matchingUpgrade.owned = Math.max(0, Math.floor(owned));
    }
  });

  return upgrades.map((upgrade) => ({
    id: upgrade.id,
    owned: upgrade.owned,
  }));
}

function migrateSaveData(rawSave) {
  const fallback = {
    version: SAVE_VERSION,
    points: 0,
    prestige: 0,
    superPrestige: 0,
    rank: 0,
    prestigeLayer: 0,
    gameStarted: false,
    upgrades: normalizeUpgradeList([]),
    achievements: achievements.map((achievement) => ({ id: achievement.id, unlocked: false })),
  };

  if (!rawSave || typeof rawSave !== 'object') {
    return fallback;
  }

  const migrated = {
    ...fallback,
    ...rawSave,
    version: SAVE_VERSION,
    upgrades: normalizeUpgradeList(rawSave.upgrades),
    achievements: Array.isArray(rawSave.achievements) ? rawSave.achievements.map((entry) => ({
      id: entry && entry.id ? entry.id : null,
      unlocked: !!(entry && entry.unlocked),
    })) : fallback.achievements,
  };

  if (typeof rawSave.points === 'number' && Number.isFinite(rawSave.points)) {
    migrated.points = Math.max(0, rawSave.points);
  }

  if (typeof rawSave.prestige === 'number' && Number.isFinite(rawSave.prestige)) {
    migrated.prestige = Math.max(0, rawSave.prestige);
  }

  if (typeof rawSave.superPrestige === 'number' && Number.isFinite(rawSave.superPrestige)) {
    migrated.superPrestige = Math.max(0, rawSave.superPrestige);
  }

  if (typeof rawSave.rank === 'number' && Number.isFinite(rawSave.rank)) {
    migrated.rank = Math.max(0, rawSave.rank);
  }

  if (typeof rawSave.prestigeLayer === 'number' && Number.isFinite(rawSave.prestigeLayer)) {
    migrated.prestigeLayer = Math.max(0, Math.min(4, Math.floor(rawSave.prestigeLayer)));
  }

  if (typeof rawSave.gameStarted === 'boolean') {
    migrated.gameStarted = rawSave.gameStarted;
  }

  return migrated;
}

function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function updateThemeStatusBadge() {
  if (!themeStatusBadge) return;

  const label = themePreference === 'auto' ? 'Auto' : themePreference.charAt(0).toUpperCase() + themePreference.slice(1);
  const themeName = themePreference === 'auto' ? `${getSystemTheme()} (system)` : themePreference;
  themeStatusBadge.textContent = `Saved: ${label}`;
  themeStatusBadge.title = `Theme saved as ${themeName}`;
}

function updateThemeControls() {
  if (!themeButton || !themeModeButton) return;

  const activeTheme = themePreference === 'auto' ? getSystemTheme() : themePreference;
  const isLight = activeTheme === 'light';

  themeButton.setAttribute('aria-pressed', String(isLight));
  themeButton.innerHTML = `
    <span class="theme-toggle__icon">${isLight ? '☀️' : '🌙'}</span>
    <span class="theme-toggle__label">${isLight ? 'Light' : 'Dark'}</span>
  `;

  const modeLabel = themePreference === 'auto' ? 'Auto' : themePreference.charAt(0).toUpperCase() + themePreference.slice(1);
  themeModeButton.innerHTML = `
    <span class="theme-mode__icon">${themePreference === 'auto' ? '◐' : isLight ? '☀️' : '🌙'}</span>
    <span class="theme-mode__label">${modeLabel}</span>
  `;

  updateThemeStatusBadge();
}

function applyTheme(nextPreference) {
  const normalizedPreference = nextPreference === 'light' || nextPreference === 'dark' || nextPreference === 'auto'
    ? nextPreference
    : 'auto';

  themePreference = normalizedPreference;
  const activeTheme = normalizedPreference === 'auto' ? getSystemTheme() : normalizedPreference;

  document.body.setAttribute('data-theme', activeTheme);
  updateThemeControls();

  try {
    localStorage.setItem(THEME_KEY, normalizedPreference);
  } catch (error) {
    console.warn('Could not save theme preference:', error);
  }
}

function toggleTheme() {
  const activeTheme = themePreference === 'auto' ? getSystemTheme() : themePreference;
  const nextTheme = activeTheme === 'light' ? 'dark' : 'light';
  applyTheme(nextTheme);
}

function cycleThemeMode() {
  const modes = ['auto', 'light', 'dark'];
  const currentIndex = modes.indexOf(themePreference);
  const nextIndex = (currentIndex + 1) % modes.length;
  applyTheme(modes[nextIndex]);
}

function setDropdownOpen(isOpen) {
  if (!settingsDropdown || !settingsToggle) return;
  settingsDropdown.classList.toggle('is-open', isOpen);
  settingsToggle.setAttribute('aria-expanded', String(isOpen));
}

function toggleDropdown() {
  if (!settingsDropdown) return;
  const isOpen = settingsDropdown.classList.contains('is-open');
  setDropdownOpen(!isOpen);
}

function setShopTab(tabName) {
  shopTabs.forEach((button) => {
    const isActive = button.dataset.tab === tabName;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });

  shopPanels.forEach((panel) => {
    const isActive = panel.dataset.panel === tabName;
    panel.classList.toggle('is-active', isActive);
  });
}

function saveGame() {
  try {
    const payload = {
      version: SAVE_VERSION,
      points,
      prestige,
      superPrestige,
      rank,
      prestigeLayer,
      gameStarted,
      achievements: achievements.map((achievement) => ({
        id: achievement.id,
        unlocked: achievement.unlocked,
      })),
      upgrades: upgrades.map((upgrade) => ({
        id: upgrade.id,
        owned: Number.isFinite(upgrade.owned) ? Math.max(0, Math.floor(upgrade.owned)) : 0,
      })),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn('Could not save game state:', error);
  }
}

function resetGameState() {
  points = 0;
  prestige = 0;
  superPrestige = 0;
  rank = 0;
  prestigeLayer = 0;
  gameStarted = false;

  achievements.forEach((achievement) => {
    achievement.unlocked = false;
  });

  upgrades.forEach((upgrade) => {
    upgrade.owned = 0;
  });

  syncDerivedStats();
  setGameVisibility(true);
  renderUpgrades();
  renderAchievements();
  updateDisplay();
  saveGame();
}

function loadGame() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'auto') {
      applyTheme(savedTheme);
    } else {
      applyTheme('auto');
    }

    const saveData = localStorage.getItem(STORAGE_KEY);
    if (!saveData) {
      resetGameState();
      return;
    }

    const parsed = JSON.parse(saveData);
    const migrated = migrateSaveData(parsed);

    points = migrated.points;
    prestige = migrated.prestige;
    superPrestige = migrated.superPrestige;
    rank = migrated.rank;
    prestigeLayer = migrated.prestigeLayer;
    gameStarted = !!migrated.gameStarted;

    achievements.forEach((achievement) => {
      const savedAchievement = migrated.achievements.find((item) => item.id === achievement.id);
      achievement.unlocked = !!(savedAchievement && savedAchievement.unlocked);
    });

    upgrades.forEach((upgrade) => {
      const savedUpgrade = migrated.upgrades.find((item) => item.id === upgrade.id);
      upgrade.owned = savedUpgrade ? Math.max(0, Math.floor(savedUpgrade.owned)) : 0;
    });

    syncDerivedStats();
    renderUpgrades();
    renderAchievements();
    updateDisplay();
    setGameVisibility(!gameStarted);
    saveGame();
  } catch (error) {
    console.warn('Could not load save data:', error);
    resetGameState();
  }
}

function checkAchievements() {
  achievements.forEach((achievement) => {
    if (!achievement.unlocked && achievement.check()) {
      achievement.unlocked = true;
    }
  });
}

function renderAchievements() {
  if (!achievementsEl) return;

  achievementsEl.innerHTML = achievements
    .map((achievement) => `
      <article class="achievement ${achievement.unlocked ? 'is-unlocked' : ''}">
        <div>
          <h3>${achievement.title}</h3>
          <p>${achievement.description}</p>
        </div>
        <span class="achievement-status">${achievement.unlocked ? 'Unlocked' : 'Locked'}</span>
      </article>
    `)
    .join('');
}

function updateDisplay() {
  checkAchievements();
  renderAchievements();

  if (pointsEl) {
    pointsEl.textContent = formatNumber(points);
  }

  if (perClickEl) {
    perClickEl.textContent = formatNumber(pointsPerClick);
  }

  if (perSecondEl) {
    perSecondEl.textContent = formatNumber(pointsPerSecond);
  }

  if (prestigeDisplayEl) {
    prestigeDisplayEl.textContent = formatNumber(prestige + superPrestige);
  }

  if (rankDisplayEl) {
    rankDisplayEl.textContent = `${formatNumber(rank)} (${getRankTitle(rank)})`;
  }

  const unlockedLayer = getUnlockedPrestigeLayer();
  prestigeLayer = Math.max(0, Math.min(prestigeLayer, unlockedLayer));

  const rebirthGain = Math.floor(points / PRESTIGE_THRESHOLD);
  if (prestigeInfoEl) {
    const unlockedText = unlockedLayer > 0 ? ` Available layers: ${PRESTIGE_LAYER_NAMES.slice(1, unlockedLayer + 1).join(', ')}.` : '';
    const superPrestigeText = rank >= PRESTIGE_LAYER_UNLOCKS[4] ? ` Super Prestige is ready at ${formatNumber(SUPER_PRESTIGE_THRESHOLD)} points.` : '';
    if (points >= PRESTIGE_THRESHOLD) {
      prestigeInfoEl.textContent = `Ready to rebirth for +${formatNumber(rebirthGain)} prestige.${unlockedText}${superPrestigeText}`;
    } else {
      prestigeInfoEl.textContent = `Need ${formatNumber(PRESTIGE_THRESHOLD)} points to rebirth. ${superPrestigeText}`.trim();
    }
  }

  const nextRankRequirement = getRankRequirement(rank);
  const nextRankTitle = getRankTitle(rank + 1);
  const nextTierReward = getRankReward(rank);
  if (rankInfoEl) {
    if (points >= nextRankRequirement) {
      rankInfoEl.textContent = `Ready to rank up to ${nextRankTitle} and earn a Tier Burst bonus of +${formatNumber(nextTierReward)}.`;
    } else {
      rankInfoEl.textContent = `Need ${formatNumber(nextRankRequirement)} points to rank up to ${nextRankTitle} for +${formatNumber(nextTierReward)} bonus.`;
    }
  }

  upgrades.forEach((upgrade) => {
    const button = document.querySelector(`[data-upgrade-id="${upgrade.id}"]`);
    if (!button) return;

    const cost = getUpgradeCost(upgrade);
    button.disabled = !gameStarted || points < cost;
    button.textContent = `Buy for ${formatNumber(cost)}`;
  });

  document.querySelectorAll('[data-prestige-layer]').forEach((button) => {
    const layerIndex = Number(button.dataset.prestigeLayer);
    const unlocked = getUnlockedPrestigeLayer() >= layerIndex;
    const gain = getPrestigeLayerGain(layerIndex);
    const threshold = layerIndex === 4 ? SUPER_PRESTIGE_THRESHOLD : PRESTIGE_THRESHOLD;
    button.disabled = !gameStarted || points < threshold || !unlocked;
    button.textContent = layerIndex === 0 ? `Prestige (${formatNumber(gain)})` : layerIndex === 4 ? `Super Prestige (${formatNumber(gain)})` : `${PRESTIGE_LAYER_NAMES[layerIndex]} (${formatNumber(gain)})`;
    button.title = unlocked
      ? `Gain ${formatNumber(gain)} prestige from your current total.`
      : `Unlocks at Rank ${PRESTIGE_LAYER_UNLOCKS[layerIndex]}.`;
  });

  if (prestigeButton) {
    prestigeButton.disabled = !gameStarted || points < PRESTIGE_THRESHOLD;
  }

  if (rankUpButton) {
    rankUpButton.disabled = !gameStarted || points < nextRankRequirement;
  }
}

function gainPoints() {
  if (!gameStarted) return;

  points += pointsPerClick;
  updateDisplay();
  saveGame();
}

function buyUpgrade(upgradeId) {
  if (!gameStarted) return;

  const upgrade = upgrades.find((item) => item.id === upgradeId);
  if (!upgrade) return;

  const cost = getUpgradeCost(upgrade);
  if (points < cost) return;

  points -= cost;
  upgrade.owned += 1;
  syncDerivedStats();
  updateDisplay();
  saveGame();
}

function renderUpgrades() {
  if (!upgradesEl) return;

  upgradesEl.innerHTML = upgrades
    .map(
      (upgrade, index) => `
        <article class="upgrade">
          <h3>${index + 1}. ${upgrade.name}</h3>
          <p>${upgrade.description}</p>
          <div class="meta">
            <span class="cost">Cost: ${formatNumber(getUpgradeCost(upgrade))}</span>
            <span>Owned: ${upgrade.owned}</span>
          </div>
          <button data-upgrade-id="${upgrade.id}" type="button">Buy for ${formatNumber(getUpgradeCost(upgrade))}</button>
        </article>
      `
    )
    .join('');

  upgradesEl.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      buyUpgrade(button.dataset.upgradeId);
    });
  });

  updateDisplay();
}

function performPrestige(layerIndex = 0) {
  if (!gameStarted) return;

  const maxUnlockedLayer = getUnlockedPrestigeLayer();
  if (layerIndex > maxUnlockedLayer) return;

  if (layerIndex === 4) {
    if (rank < PRESTIGE_LAYER_UNLOCKS[4] || points < SUPER_PRESTIGE_THRESHOLD) return;
    const gain = getPrestigeLayerGain(layerIndex);
    superPrestige += gain;
    points = 0;
    prestige = 0;
    rank = 0;
    upgrades.forEach((upgrade) => {
      upgrade.owned = 0;
    });
    prestigeLayer = 0;
    syncDerivedStats();
    renderUpgrades();
    updateDisplay();
    saveGame();
    return;
  }

  if (points < PRESTIGE_THRESHOLD) return;

  const gain = getPrestigeLayerGain(layerIndex);
  prestige += gain;
  points = 0;

  upgrades.forEach((upgrade) => {
    upgrade.owned = 0;
  });

  prestigeLayer = Math.max(prestigeLayer, layerIndex);

  syncDerivedStats();
  renderUpgrades();
  updateDisplay();
  saveGame();
}

function performRankUp() {
  if (!gameStarted) return;

  const nextRequirement = getRankRequirement(rank);
  if (points < nextRequirement) return;

  const reward = getRankReward(rank);
  rank += 1;
  points += reward;

  if (rank < 3) {
    prestige = 0;
    upgrades.forEach((upgrade) => {
      upgrade.owned = 0;
    });
  }

  showTierBurstPopup(reward);

  if (rank >= 3) {
    prestigeLayer = Math.max(prestigeLayer, 1);
  }
  if (rank >= 10) {
    prestigeLayer = Math.max(prestigeLayer, 2);
  }
  if (rank >= 20) {
    prestigeLayer = Math.max(prestigeLayer, 3);
  }
  if (rank >= 30) {
    prestigeLayer = Math.max(prestigeLayer, 4);
  }

  syncDerivedStats();
  renderUpgrades();
  updateDisplay();
  saveGame();
}

function startGame() {
  gameStarted = true;
  setGameVisibility(false);
  renderUpgrades();
  updateDisplay();
  saveGame();
}

function resetSave() {
  const confirmed = window.confirm('Reset your save and start over?');
  if (!confirmed) return;

  localStorage.removeItem(STORAGE_KEY);
  resetGameState();
}

function autoRankUpIfReady() {
  if (!gameStarted) return;
  if (rank >= 3 && points >= getRankRequirement(rank)) {
    performRankUp();
  }
}

function gameLoop() {
  if (!gameStarted) return;

  points += pointsPerSecond;
  autoRankUpIfReady();
  updateDisplay();
  saveGame();
}

if (gainButton) {
  gainButton.addEventListener('click', gainPoints);
}

if (startButton) {
  startButton.addEventListener('click', startGame);
}

if (prestigeButton) {
  prestigeButton.addEventListener('click', () => performPrestige(0));
}

document.querySelectorAll('[data-prestige-layer]').forEach((button) => {
  button.addEventListener('click', () => {
    performPrestige(Number(button.dataset.prestigeLayer));
  });
});

if (rankUpButton) {
  rankUpButton.addEventListener('click', performRankUp);
}

if (resetSaveButton) {
  resetSaveButton.addEventListener('click', resetSave);
}

if (settingsToggle) {
  settingsToggle.addEventListener('click', toggleDropdown);
}

if (themeButton) {
  themeButton.addEventListener('click', () => {
    toggleTheme();
    setDropdownOpen(false);
  });
}

if (themeModeButton) {
  themeModeButton.addEventListener('click', () => {
    cycleThemeMode();
    setDropdownOpen(false);
  });
}

document.addEventListener('click', (event) => {
  if (!settingsDropdown || !settingsToggle) return;

  const clickedInside = settingsDropdown.contains(event.target) || settingsToggle.contains(event.target);
  if (!clickedInside) {
    setDropdownOpen(false);
  }
});

shopTabs.forEach((button) => {
  button.addEventListener('click', () => {
    setShopTab(button.dataset.tab);
  });
});

const prefersColorScheme = window.matchMedia('(prefers-color-scheme: light)');
if (typeof prefersColorScheme.addEventListener === 'function') {
  prefersColorScheme.addEventListener('change', () => {
    if (themePreference === 'auto') {
      applyTheme('auto');
    }
  });
} else if (typeof prefersColorScheme.addListener === 'function') {
  prefersColorScheme.addListener(() => {
    if (themePreference === 'auto') {
      applyTheme('auto');
    }
  });
}

renderUpgrades();
renderAchievements();
loadGame();
setInterval(gameLoop, 1000);
