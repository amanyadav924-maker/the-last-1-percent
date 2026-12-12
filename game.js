"use strict";

(() => {
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const elements = {
    arena: document.querySelector(".arena"),
    score: document.getElementById("score"),
    energy: document.getElementById("energy"),
    timer: document.getElementById("timer"),
    integrity: document.getElementById("integrity"),
    best: document.getElementById("best-score"),
    coinBalance: document.getElementById("coin-balance"),
    menuShopBalance: document.getElementById("menu-shop-balance"),
    shopCoinBalance: document.getElementById("shop-coin-balance"),
    shop: document.getElementById("shop-screen"),
    shopGrid: document.getElementById("shop-grid"),
    shopFeedback: document.getElementById("shop-feedback"),
    skinProgress: document.getElementById("skin-progress"),
    skinProgressLabel: document.getElementById("skin-progress-label"),
    shopBackButton: document.getElementById("shop-back-button"),
    achievements: document.getElementById("achievement-screen"),
    missions: document.getElementById("mission-screen"),
    achievementList: document.getElementById("achievement-list"),
    missionList: document.getElementById("mission-list"),
    missionDate: document.getElementById("mission-date"),
    achievementMenuProgress: document.getElementById("achievement-menu-progress"),
    missionMenuProgress: document.getElementById("mission-menu-progress"),
    achievementToast: document.getElementById("achievement-toast"),
    achievementToastKicker: document.getElementById("achievement-toast-kicker"),
    achievementToastTitle: document.getElementById("achievement-toast-title"),
    achievementToastReward: document.getElementById("achievement-toast-reward"),
    finalScore: document.getElementById("final-score"),
    finalTime: document.getElementById("final-time"),
    finalCoins: document.getElementById("final-coins"),
    runAchievementsSection: document.getElementById("run-achievements-section"),
    runAchievementList: document.getElementById("run-achievement-list"),
    newBest: document.getElementById("new-best"),
    status: document.getElementById("system-status"),
    menu: document.getElementById("menu-screen"),
    tutorial: document.getElementById("tutorial-screen"),
    tutorialFeedback: document.getElementById("tutorial-feedback"),
    tutorialStartButton: document.getElementById("tutorial-start-button"),
    countdown: document.getElementById("countdown-screen"),
    countdownValue: document.getElementById("countdown-value"),
    powerupStatus: document.getElementById("powerup-status"),
    shieldStatus: document.getElementById("shield-status"),
    freezeStatus: document.getElementById("freeze-status"),
    freezeSeconds: document.getElementById("freeze-seconds"),
    magnetStatus: document.getElementById("magnet-status"),
    pause: document.getElementById("pause-screen"),
    over: document.getElementById("over-screen"),
    pauseButton: document.getElementById("pause-button"),
    soundButton: document.getElementById("sound-button"),
    audioSettingsButton: document.getElementById("audio-settings-button"),
    audioSettings: document.getElementById("audio-settings"),
    musicVolume: document.getElementById("music-volume"),
    musicVolumeValue: document.getElementById("music-volume-value"),
    sfxVolume: document.getElementById("sfx-volume"),
    sfxVolumeValue: document.getElementById("sfx-volume-value"),
    waveBanner: document.getElementById("wave-banner"),
  };

  const STORAGE_SCORE = "the-last-1-percent-best";
  const STORAGE_MUTE = "the-last-1-percent-muted";
  const STORAGE_MUSIC_VOLUME = "the-last-1-percent-music-volume";
  const STORAGE_SFX_VOLUME = "the-last-1-percent-sfx-volume";
  const STORAGE_TUTORIAL_SEEN = "the-last-1-percent-tutorial-seen";
  const STORAGE_COINS = "the-last-1-percent-coins";
  const STORAGE_OWNED_SKINS = "the-last-1-percent-owned-skins";
  const STORAGE_EQUIPPED_SKIN = "the-last-1-percent-equipped-skin";
  const STORAGE_ACHIEVEMENTS = "the-last-1-percent-achievements";
  const STORAGE_PROGRESSION_STATS = "the-last-1-percent-progression-stats";
  const STORAGE_DAILY_MISSIONS = "the-last-1-percent-daily-missions";
  const PLAYER_RADIUS = 12;
  const ACHIEVEMENTS = [
    { id: "first-contact", title: "FIRST CONTACT", description: "Complete your first game.", metric: "completedGames", target: 1, reward: 25 },
    { id: "survivor", title: "SURVIVOR", description: "Survive for 30 seconds in a single run.", metric: "survival", target: 30, reward: 50, unit: "s" },
    { id: "unbreakable", title: "UNBREAKABLE", description: "Survive for 60 seconds in a single run.", metric: "survival", target: 60, reward: 100, unit: "s" },
    { id: "energy-hunter", title: "ENERGY HUNTER", description: "Collect 20 energy particles.", metric: "energyCollected", target: 20, reward: 75 },
    { id: "coin-collector", title: "COIN COLLECTOR", description: "Collect 50 coins from pickups.", metric: "coinsCollected", target: 50, reward: 100 },
    { id: "shield-master", title: "SHIELD MASTER", description: "Use a shield to absorb 5 hits.", metric: "shieldsUsed", target: 5, reward: 75 },
    { id: "legend", title: "LEGEND", description: "Reach 1,000 points in a single run.", metric: "score", target: 1000, reward: 150 },
  ];
  const DAILY_MISSIONS = [
    { id: "survive-60", title: "LAST THE MINUTE", description: "Survive for 60 seconds in one run.", metric: "survival", target: 60, reward: 40, unit: "s" },
    { id: "energy-10", title: "ENERGY SWEEP", description: "Collect 10 energy particles today.", metric: "energy", target: 10, reward: 25 },
    { id: "coins-15", title: "COIN SWEEP", description: "Collect 15 coins today.", metric: "coins", target: 15, reward: 30 },
  ];
  const SKINS = [
    { id: "default", name: "DEFAULT CORE", price: 0, color: "#55f6ed", glow: "#55f6ed", coreStart: "#f5ffff", coreMid: "#a3fff7", coreEnd: "#31bfc5", trailStyle: "dots" },
    { id: "phantom", name: "PHANTOM CORE", price: 300, color: "#b88aff", glow: "#a875ff", coreStart: "#fffaff", coreMid: "#d4b8ff", coreEnd: "#7542c9", trailStyle: "shards" },
    { id: "inferno", name: "INFERNO CORE", price: 600, color: "#ff6257", glow: "#ff4038", coreStart: "#fff7e9", coreMid: "#ff9870", coreEnd: "#c62937", trailStyle: "flame" },
    { id: "golden", name: "GOLDEN CORE", price: 1000, color: "#ffd166", glow: "#ffca48", coreStart: "#fffbe5", coreMid: "#ffe17e", coreEnd: "#b97920", trailStyle: "spark" },
    { id: "void", name: "VOID CORE", price: 2000, color: "#d88bff", glow: "#a855ff", coreStart: "#ffffff", coreMid: "#db8bff", coreEnd: "#5730d7", trailStyle: "void" },
  ];
  const SKIN_BY_ID = new Map(SKINS.map((skin) => [skin.id, skin]));
  const keys = { left: false, right: false };
  let activeTouchPointer = null;
  const state = {
    mode: "menu",
    width: 0,
    height: 0,
    dpr: 1,
    lastFrame: 0,
    elapsed: 0,
    score: 0,
    energy: 0,
    coins: 0,
    coinsThisRun: 0,
    runAchievements: [],
    ownedSkins: new Set(["default"]),
    equippedSkin: "default",
    unlockedAchievements: new Set(),
    progressionStats: { completedGames: 0, longestSurvival: 0, energyCollected: 0, coinsCollected: 0, shieldsUsed: 0 },
    dailyMissions: null,
    lastProgressSecond: 0,
    rewardToastQueue: [],
    rewardToastActive: false,
    best: 0,
    muted: false,
    platformMuted: false,
    sdkInitialized: false,
    sdkSettingsListener: null,
    sdkGameplayActive: false,
    sdkGameplayDesired: false,
    sdkGameplayFailedTarget: null,
    player: { x: 0, y: 0, targetX: 0 },
    obstacles: [],
    pickups: [],
    particles: [],
    trail: [],
    rings: [],
    floatingText: [],
    stars: [],
    obstacleClock: 0,
    pickupClock: 0,
    countdownRemaining: 3,
    pausedFrom: "playing",
    trailClock: 0,
    shake: 0,
    shakeDuration: 0,
    shakePower: 0,
    flash: 0,
    flashColor: "#55f6ed",
    shieldActive: false,
    freezeTimer: 0,
    magnetTimer: 0,
    shownFreezeSeconds: 0,
    audio: null,
    audioReady: false,
    sfxGain: null,
    musicGain: null,
    musicSource: null,
    musicRequested: false,
    musicVolume: 0.28,
    sfxVolume: 0.75,
    tutorialMoved: false,
    waveNumber: 0,
    waveTimer: 0,
    nextWaveAt: 30,
    waveBannerTimer: 0,
    newRecord: false,
  };

  function readStoredValue(key, fallback) {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch (error) {
      console.warn("Local storage is unavailable; this preference won't persist.", error);
      return fallback;
    }
  }

  function saveStoredValue(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn("Could not save this preference to local storage.", error);
    }
  }

  function loadOwnedSkins() {
    const stored = readStoredValue(STORAGE_OWNED_SKINS, '["default"]');
    let parsed;
    try {
      parsed = JSON.parse(stored);
    } catch (error) {
      console.warn("Saved skin collection is invalid; using the default core.", error);
      return new Set(["default"]);
    }
    if (!Array.isArray(parsed)) {
      console.warn("Saved skin collection has an invalid format; using the default core.");
      return new Set(["default"]);
    }
    return new Set(["default", ...parsed.filter((skinId) => SKIN_BY_ID.has(skinId))]);
  }

  function getTodayKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function toProgressCount(value) {
    const count = Number(value);
    return Number.isFinite(count) ? Math.max(0, Math.floor(count)) : 0;
  }

  function loadUnlockedAchievements() {
    const stored = readStoredValue(STORAGE_ACHIEVEMENTS, "[]");
    let parsed;
    try {
      parsed = JSON.parse(stored);
    } catch (error) {
      console.warn("Saved achievements are invalid; using an empty achievement record.", error);
      return new Set();
    }
    if (!Array.isArray(parsed)) {
      console.warn("Saved achievements have an invalid format; using an empty achievement record.");
      return new Set();
    }
    return new Set(parsed.filter((id) => ACHIEVEMENTS.some((achievement) => achievement.id === id)));
  }

  function loadProgressionStats() {
    const defaults = { completedGames: 0, longestSurvival: 0, energyCollected: 0, coinsCollected: 0, shieldsUsed: 0 };
    const stored = readStoredValue(STORAGE_PROGRESSION_STATS, null);
    if (!stored) return defaults;
    let parsed;
    try {
      parsed = JSON.parse(stored);
    } catch (error) {
      console.warn("Saved progression stats are invalid; using a clean progression record.", error);
      return defaults;
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      console.warn("Saved progression stats have an invalid format; using a clean progression record.");
      return defaults;
    }
    return Object.fromEntries(Object.keys(defaults).map((key) => [key, toProgressCount(parsed[key])]));
  }

  function makeDailyMissionState(date = getTodayKey()) {
    return { date, progress: { survival: 0, energy: 0, coins: 0 }, completed: [] };
  }

  function loadDailyMissionState() {
    const today = getTodayKey();
    const stored = readStoredValue(STORAGE_DAILY_MISSIONS, null);
    if (!stored) return makeDailyMissionState(today);
    let parsed;
    try {
      parsed = JSON.parse(stored);
    } catch (error) {
      console.warn("Saved daily missions are invalid; starting today's missions fresh.", error);
      return makeDailyMissionState(today);
    }
    if (!parsed || parsed.date !== today || !parsed.progress || typeof parsed.progress !== "object") {
      return makeDailyMissionState(today);
    }
    const validMissionIds = new Set(DAILY_MISSIONS.map((mission) => mission.id));
    return {
      date: today,
      progress: {
        survival: toProgressCount(parsed.progress.survival),
        energy: toProgressCount(parsed.progress.energy),
        coins: toProgressCount(parsed.progress.coins),
      },
      completed: Array.isArray(parsed.completed) ? [...new Set(parsed.completed.filter((id) => validMissionIds.has(id)))] : [],
    };
  }

  function saveProgressionStats() {
    saveStoredValue(STORAGE_PROGRESSION_STATS, JSON.stringify(state.progressionStats));
  }

  function saveUnlockedAchievements() {
    saveStoredValue(STORAGE_ACHIEVEMENTS, JSON.stringify([...state.unlockedAchievements]));
  }

  function saveDailyMissionState() {
    saveStoredValue(STORAGE_DAILY_MISSIONS, JSON.stringify(state.dailyMissions));
  }

  function getRotatedMissions() {
    const now = new Date();
    const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    const offset = dayNumber % DAILY_MISSIONS.length;
    return [...DAILY_MISSIONS.slice(offset), ...DAILY_MISSIONS.slice(0, offset)];
  }

  function createProgressCard(definition) {
    const card = document.createElement("article");
    card.className = "progress-card";
    card.dataset.progressId = definition.id;

    const top = document.createElement("div");
    top.className = "progress-card-top";
    const copy = document.createElement("div");
    copy.className = "progress-card-copy";
    const title = document.createElement("h3");
    title.textContent = definition.title;
    const description = document.createElement("p");
    description.textContent = definition.description;
    copy.append(title, description);
    const status = document.createElement("span");
    status.className = "progress-card-state";
    top.append(copy, status);

    const progress = document.createElement("progress");
    progress.className = "progress-card-meter";
    progress.max = definition.target;

    const bottom = document.createElement("div");
    bottom.className = "progress-card-bottom";
    const count = document.createElement("span");
    count.className = "progress-card-count";
    const reward = document.createElement("strong");
    reward.className = "progress-card-reward";
    reward.textContent = `+${definition.reward} COINS`;
    bottom.append(count, reward);
    card.append(top, progress, bottom);
    return { card, status, progress, count };
  }

  function getAchievementProgress(achievement) {
    const stats = state.progressionStats;
    if (achievement.metric === "survival") {
      return Math.max(stats.longestSurvival, Math.floor(state.elapsed));
    }
    if (achievement.metric === "score") return Math.max(state.best, Math.floor(state.score));
    return stats[achievement.metric] || 0;
  }

  function renderAchievementScreen() {
    elements.achievementList.replaceChildren();
    for (const achievement of ACHIEVEMENTS) {
      const row = createProgressCard(achievement);
      const unlocked = state.unlockedAchievements.has(achievement.id);
      const progress = Math.min(achievement.target, getAchievementProgress(achievement));
      row.card.classList.toggle("is-complete", unlocked);
      row.status.textContent = unlocked ? "COMPLETED" : "LOCKED";
      row.progress.value = progress;
      row.count.textContent = `${progress}${achievement.unit || ""} / ${achievement.target}${achievement.unit || ""}`;
      elements.achievementList.append(row.card);
    }
    updateProgressButtons();
  }

  function ensureDailyMissionDate() {
    const today = getTodayKey();
    if (state.dailyMissions.date !== today) {
      state.dailyMissions = makeDailyMissionState(today);
      saveDailyMissionState();
      updateProgressButtons();
    }
  }

  function renderMissionScreen() {
    ensureDailyMissionDate();
    elements.missionDate.textContent = `LOCAL RESET · ${state.dailyMissions.date}`;
    elements.missionList.replaceChildren();
    for (const mission of getRotatedMissions()) {
      const row = createProgressCard(mission);
      const completed = state.dailyMissions.completed.includes(mission.id);
      const progress = Math.min(mission.target, state.dailyMissions.progress[mission.metric]);
      row.card.classList.toggle("is-complete", completed);
      row.status.textContent = completed ? "COMPLETED" : "ACTIVE";
      row.progress.value = progress;
      row.count.textContent = `${progress}${mission.unit || ""} / ${mission.target}${mission.unit || ""}`;
      elements.missionList.append(row.card);
    }
    updateProgressButtons();
  }

  function updateProgressButtons() {
    if (!state.dailyMissions) return;
    const unlockedCount = state.unlockedAchievements.size;
    const completedMissions = state.dailyMissions.completed.length;
    elements.achievementMenuProgress.textContent = `${unlockedCount} / ${ACHIEVEMENTS.length}`;
    elements.missionMenuProgress.textContent = `${completedMissions} / ${DAILY_MISSIONS.length}`;
  }

  function awardCoins(amount) {
    state.coins += amount;
    saveStoredValue(STORAGE_COINS, String(state.coins));
    updateHud();
  }

  function showNextRewardToast() {
    if (state.rewardToastActive || state.rewardToastQueue.length === 0) return;
    const reward = state.rewardToastQueue.shift();
    state.rewardToastActive = true;
    elements.achievementToastKicker.textContent = reward.kicker;
    elements.achievementToastTitle.textContent = reward.title;
    elements.achievementToastReward.textContent = `+${reward.coins} COINS ADDED`;
    elements.achievementToast.hidden = false;
    elements.achievementToast.classList.remove("is-visible");
    window.requestAnimationFrame(() => elements.achievementToast.classList.add("is-visible"));
    window.setTimeout(() => {
      elements.achievementToast.classList.remove("is-visible");
      window.setTimeout(() => {
        elements.achievementToast.hidden = true;
        state.rewardToastActive = false;
        showNextRewardToast();
      }, 280);
    }, 2600);
  }

  function queueRewardToast(kicker, title, coins) {
    state.rewardToastQueue.push({ kicker, title, coins });
    showNextRewardToast();
  }

  function unlockAchievement(achievement) {
    if (state.unlockedAchievements.has(achievement.id)) return;
    state.unlockedAchievements.add(achievement.id);
    if (state.mode === "playing" || state.mode === "countdown" || state.mode === "gameover") {
      state.runAchievements.push(achievement.title);
    }
    saveUnlockedAchievements();
    awardCoins(achievement.reward);
    updateProgressButtons();
    queueRewardToast("ACHIEVEMENT UNLOCKED", achievement.title, achievement.reward);
  }

  function evaluateAchievements() {
    for (const achievement of ACHIEVEMENTS) {
      if (state.unlockedAchievements.has(achievement.id)) continue;
      if (getAchievementProgress(achievement) >= achievement.target) unlockAchievement(achievement);
    }
  }

  function completeDailyMission(mission) {
    if (state.dailyMissions.completed.includes(mission.id)) return;
    state.dailyMissions.completed.push(mission.id);
    saveDailyMissionState();
    awardCoins(mission.reward);
    updateProgressButtons();
    queueRewardToast("DAILY MISSION COMPLETE", mission.title, mission.reward);
  }

  function checkDailyMissionCompletion() {
    ensureDailyMissionDate();
    for (const mission of DAILY_MISSIONS) {
      if (state.dailyMissions.progress[mission.metric] >= mission.target) completeDailyMission(mission);
    }
  }

  function addDailyMissionProgress(metric, amount) {
    ensureDailyMissionDate();
    state.dailyMissions.progress[metric] = toProgressCount(state.dailyMissions.progress[metric] + amount);
    saveDailyMissionState();
    checkDailyMissionCompletion();
  }

  function recordTimedProgress(elapsedSeconds) {
    ensureDailyMissionDate();
    if (elapsedSeconds > state.progressionStats.longestSurvival) {
      state.progressionStats.longestSurvival = elapsedSeconds;
      saveProgressionStats();
    }
    const missionSeconds = Math.min(elapsedSeconds, 60);
    if (missionSeconds > state.dailyMissions.progress.survival) {
      state.dailyMissions.progress.survival = missionSeconds;
      saveDailyMissionState();
      checkDailyMissionCompletion();
    }
  }

  function formatScore(value) {
    return String(Math.max(0, Math.floor(value))).padStart(6, "0");
  }

  function loadAudioVolume(key, fallback) {
    const storedVolume = Number(readStoredValue(key, String(fallback)));
    return Number.isFinite(storedVolume) ? clamp(storedVolume, 0, 1) : fallback;
  }

  function isAudioMuted() {
    return state.muted || state.platformMuted;
  }

  function updateSoundButton() {
    const muted = isAudioMuted();
    elements.soundButton.disabled = state.platformMuted;
    elements.soundButton.classList.toggle("is-muted", muted);
    elements.soundButton.setAttribute(
      "aria-label",
      state.platformMuted ? "Audio muted by CrazyGames" : muted ? "Enable sound" : "Mute sound",
    );
    elements.soundButton.title = state.platformMuted ? "Audio muted by CrazyGames" : muted ? "Enable sound" : "Mute sound";
  }

  function syncCrazyGamesGameplay() {
    if (!state.sdkInitialized || state.sdkGameplayActive === state.sdkGameplayDesired) return;
    const target = state.sdkGameplayDesired;
    if (state.sdkGameplayFailedTarget === target) return;
    const methodName = target ? "gameplayStart" : "gameplayStop";
    try {
      const gameModule = window.CrazyGames.SDK.game;
      if (!gameModule || typeof gameModule[methodName] !== "function") {
        state.sdkGameplayFailedTarget = target;
        console.warn(`CrazyGames SDK game.${methodName} is unavailable.`);
        return;
      }
      const result = gameModule[methodName]();
      state.sdkGameplayActive = target;
      if (result && typeof result.then === "function") {
        Promise.resolve(result).catch((error) => {
          if (state.sdkGameplayDesired === target) state.sdkGameplayFailedTarget = target;
          console.warn(`CrazyGames SDK game.${methodName} failed.`, error);
        });
      }
    } catch (error) {
      state.sdkGameplayFailedTarget = target;
      console.warn(`CrazyGames SDK game.${methodName} failed.`, error);
    }
  }

  function setCrazyGamesGameplayActive(active) {
    if (state.sdkGameplayDesired !== active) state.sdkGameplayFailedTarget = null;
    state.sdkGameplayDesired = active;
    syncCrazyGamesGameplay();
  }

  function applyCrazyGamesSettings(settings) {
    if (!settings || typeof settings.muteAudio !== "boolean") return;
    const changed = state.platformMuted !== settings.muteAudio;
    state.platformMuted = settings.muteAudio;
    updateSoundButton();
    updateAudioVolumes();
    if (!changed) return;
    if (state.platformMuted) {
      stopMusic();
    } else if (!isAudioMuted() && state.musicRequested && state.musicVolume > 0) {
      startMusic();
    }
  }

  function handleCrazyGamesSettingsChange(settings) {
    applyCrazyGamesSettings(settings);
  }

  async function initializeCrazyGamesSdk() {
    if (!window.CrazyGames || !window.CrazyGames.SDK) {
      console.info("CrazyGames SDK is unavailable; continuing in standalone mode.");
      return;
    }
    try {
      await window.CrazyGames.SDK.init();
      const gameModule = window.CrazyGames.SDK.game;
      if (!gameModule) {
        console.warn("CrazyGames SDK initialized without its game module; continuing without platform events.");
        return;
      }
      state.sdkInitialized = true;
      if (typeof gameModule.addSettingsChangeListener === "function") {
        state.sdkSettingsListener = handleCrazyGamesSettingsChange;
        try {
          gameModule.addSettingsChangeListener(state.sdkSettingsListener);
        } catch (error) {
          console.warn("Could not register the CrazyGames settings listener.", error);
        }
      } else {
        console.warn("CrazyGames SDK settings listener is unavailable.");
      }
      applyCrazyGamesSettings(gameModule.settings);
      syncCrazyGamesGameplay();
    } catch (error) {
      console.warn("CrazyGames SDK initialization failed; continuing in standalone mode.", error);
    }
  }

  function setMode(mode, notifyPlatform = true) {
    state.mode = mode;
    elements.arena.classList.toggle("is-menu", mode === "menu");
    if (notifyPlatform) {
      setCrazyGamesGameplayActive(mode === "playing");
    } else if (mode === "paused" && !state.sdkGameplayActive) {
      state.sdkGameplayDesired = false;
    }
    if (mode !== "menu") {
      elements.audioSettings.hidden = true;
      elements.audioSettingsButton.setAttribute("aria-expanded", "false");
    }
    if (mode === "menu" || mode === "achievements" || mode === "missions") ensureDailyMissionDate();
    elements.menu.classList.toggle("is-visible", mode === "menu");
    elements.tutorial.classList.toggle("is-visible", mode === "tutorial");
    elements.shop.classList.toggle("is-visible", mode === "shop");
    elements.achievements.classList.toggle("is-visible", mode === "achievements");
    elements.missions.classList.toggle("is-visible", mode === "missions");
    elements.countdown.classList.toggle("is-visible", mode === "countdown");
    elements.pause.classList.toggle("is-visible", mode === "paused");
    elements.over.classList.toggle("is-visible", mode === "gameover");
    const canPause = mode === "playing" || mode === "countdown";
    const canControl = canPause || mode === "tutorial";
    elements.pauseButton.classList.toggle("is-visible", canPause);
    if (!canControl) activeTouchPointer = null;
    const focusTargets = {
      menu: document.getElementById("start-button"),
      tutorial: elements.tutorialStartButton,
      shop: elements.shopBackButton,
      achievements: document.getElementById("achievements-back-button"),
      missions: document.getElementById("missions-back-button"),
      countdown: elements.pauseButton,
      playing: elements.pauseButton,
      paused: document.getElementById("resume-button"),
      gameover: document.getElementById("restart-button"),
    };
    const focusTarget = focusTargets[mode];
    if (document.activeElement && document.activeElement !== focusTarget && typeof document.activeElement.blur === "function") {
      document.activeElement.blur();
    }
    elements.menu.setAttribute("aria-hidden", String(mode !== "menu"));
    elements.tutorial.setAttribute("aria-hidden", String(mode !== "tutorial"));
    elements.shop.setAttribute("aria-hidden", String(mode !== "shop"));
    elements.achievements.setAttribute("aria-hidden", String(mode !== "achievements"));
    elements.missions.setAttribute("aria-hidden", String(mode !== "missions"));
    elements.countdown.setAttribute("aria-hidden", String(mode !== "countdown"));
    elements.pause.setAttribute("aria-hidden", String(mode !== "paused"));
    elements.over.setAttribute("aria-hidden", String(mode !== "gameover"));
    const focusWhenVisible = () => {
      if (state.mode === mode) focusTarget.focus();
    };
    window.requestAnimationFrame(focusWhenVisible);
    window.setTimeout(focusWhenVisible, 300);
    elements.status.textContent = mode === "playing" ? "ONLINE" : mode === "countdown" ? "BOOTING" : mode === "paused" ? "PAUSED" : mode === "gameover" ? "OFFLINE" : mode === "shop" ? "SHOP" : mode === "achievements" ? "RECORDS" : mode === "missions" ? "MISSIONS" : mode === "tutorial" ? "CALIBRATION" : "STANDBY";
    if (mode !== "playing" && mode !== "countdown") elements.waveBanner.hidden = true;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const previousWidth = state.width;
    const previousHeight = state.height;
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = Math.max(1, rect.width);
    state.height = Math.max(1, rect.height);
    canvas.width = Math.round(state.width * state.dpr);
    canvas.height = Math.round(state.height * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    if (previousWidth > 0 && previousHeight > 0) {
      const scaleX = state.width / previousWidth;
      const scaleY = state.height / previousHeight;
      state.player.x *= scaleX;
      state.player.targetX *= scaleX;
      for (const obstacle of state.obstacles) {
        obstacle.y *= scaleY;
        obstacle.speed *= scaleY;
        for (const bar of obstacle.bars) {
          bar.offsetY *= scaleY;
          bar.gapWidth = Math.max(92, bar.gapWidth * scaleX);
          bar.gapX *= scaleX;
          bar.gapVelocity *= scaleX;
          const margin = Math.min(24, state.width * 0.06);
          bar.gapX = clamp(bar.gapX, bar.gapWidth / 2 + margin, state.width - bar.gapWidth / 2 - margin);
        }
      }
      for (const pickup of state.pickups) {
        pickup.x *= scaleX;
        pickup.y *= scaleY;
        pickup.speed *= scaleY;
      }
      for (const effect of [...state.particles, ...state.trail, ...state.rings, ...state.floatingText]) {
        effect.x *= scaleX;
        effect.y *= scaleY;
        if (effect.vx !== undefined) effect.vx *= scaleX;
        if (effect.vy !== undefined) effect.vy *= scaleY;
      }
    }
    state.player.y = state.height * 0.79;
    if (!state.player.x) state.player.x = state.width / 2;
    state.player.x = clamp(state.player.x, PLAYER_RADIUS + 10, state.width - PLAYER_RADIUS - 10);
    state.player.targetX = clamp(state.player.targetX || state.player.x, PLAYER_RADIUS + 10, state.width - PLAYER_RADIUS - 10);
    createStars();
  }

  function createStars() {
    const count = Math.min(90, Math.max(35, Math.floor((state.width * state.height) / 11500)));
    state.stars = Array.from({ length: count }, () => ({
      x: Math.random() * state.width,
      y: Math.random() * state.height,
      radius: Math.random() * 1.2 + 0.25,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 1.8 + 0.4,
    }));
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function clearControls() {
    keys.left = false;
    keys.right = false;
    activeTouchPointer = null;
  }

  function updatePowerupHud() {
    const freezeSeconds = Math.ceil(state.freezeTimer);
    elements.shieldStatus.hidden = !state.shieldActive;
    elements.freezeStatus.hidden = freezeSeconds <= 0;
    elements.magnetStatus.hidden = state.magnetTimer <= 0;
    elements.powerupStatus.hidden = !state.shieldActive && freezeSeconds <= 0 && state.magnetTimer <= 0;
    if (freezeSeconds > 0 && freezeSeconds !== state.shownFreezeSeconds) {
      elements.freezeSeconds.textContent = String(freezeSeconds);
      state.shownFreezeSeconds = freezeSeconds;
    } else if (freezeSeconds === 0) {
      state.shownFreezeSeconds = 0;
    }
  }

  function clearActivePowerups() {
    state.shieldActive = false;
    state.freezeTimer = 0;
    state.magnetTimer = 0;
    updatePowerupHud();
  }

  function resetRun() {
    state.elapsed = 0;
    state.score = 0;
    state.energy = 0;
    state.obstacles = [];
    state.pickups = [];
    state.particles = [];
    state.trail = [];
    state.rings = [];
    state.floatingText = [];
    state.obstacleClock = 1.15;
    state.pickupClock = 2.3;
    state.countdownRemaining = 3;
    state.trailClock = 0;
    state.shake = 0;
    state.shakeDuration = 0;
    state.shakePower = 0;
    state.flash = 0;
    state.flashColor = "#55f6ed";
    state.shieldActive = false;
    state.freezeTimer = 0;
    state.magnetTimer = 0;
    state.shownFreezeSeconds = 0;
    state.lastProgressSecond = 0;
    state.newRecord = false;
    state.coinsThisRun = 0;
    state.runAchievements = [];
    state.tutorialMoved = false;
    state.waveNumber = 0;
    state.waveTimer = 0;
    state.nextWaveAt = 30;
    state.waveBannerTimer = 0;
    state.pausedFrom = "playing";
    state.player.x = state.width / 2;
    state.player.targetX = state.player.x;
    clearControls();
    elements.newBest.hidden = true;
    updateHud();
    updatePowerupHud();
  }

  function beginGame() {
    saveStoredValue(STORAGE_TUTORIAL_SEEN, "true");
    resetRun();
    elements.countdownValue.textContent = "3";
    setMode("countdown");
    prepareAudio();
    startMusic();
  }

  function startFromMenu() {
    if (readStoredValue(STORAGE_TUTORIAL_SEEN, "false") !== "true") {
      resetRun();
      elements.tutorialFeedback.textContent = "Move left or right to test your controls.";
      setMode("tutorial");
      prepareAudio();
      return;
    }
    beginGame();
  }

  function returnToMenu() {
    resetRun();
    setMode("menu");
  }

  function openShop() {
    renderShop("Unlock new cores with coins collected in a run.", "info");
    setMode("shop");
  }

  function closeShop() {
    renderShop();
    setMode("menu");
  }

  function openAchievements() {
    renderAchievementScreen();
    setMode("achievements");
  }

  function closeAchievements() {
    setMode("menu");
  }

  function openMissions() {
    ensureDailyMissionDate();
    checkDailyMissionCompletion();
    renderMissionScreen();
    setMode("missions");
  }

  function closeMissions() {
    setMode("menu");
  }

  function finishCountdown() {
    state.obstacleClock = 1.15;
    state.pickupClock = 2.3;
    setMode("playing");
  }

  function pauseGame() {
    if (state.mode === "playing" || state.mode === "countdown") {
      state.pausedFrom = state.mode;
      clearControls();
      setMode("paused");
    } else if (state.mode === "paused") {
      setMode(state.pausedFrom);
    }
  }

  function finishGame() {
    if (state.mode === "gameover") return;
    recordTimedProgress(Math.floor(state.elapsed));
    state.progressionStats.completedGames += 1;
    saveProgressionStats();
    clearControls();
    clearActivePowerups();
    triggerScreenShake(0.42, 12);
    state.flash = 0.22;
    state.flashColor = "#ff397f";
    setMode("gameover");
    updateHud();
    elements.finalScore.textContent = formatScore(state.score);
    state.newRecord = state.score > state.best;
    if (state.newRecord) {
      state.best = state.score;
      saveStoredValue(STORAGE_SCORE, String(state.best));
      elements.best.textContent = formatScore(state.best);
      elements.newBest.hidden = false;
    } else {
      elements.newBest.hidden = true;
    }
    evaluateAchievements();
    const minutes = Math.floor(state.elapsed / 60);
    const seconds = Math.floor(state.elapsed % 60);
    elements.finalTime.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    elements.finalCoins.textContent = String(state.coinsThisRun);
    elements.runAchievementList.replaceChildren();
    for (const title of state.runAchievements) {
      const item = document.createElement("li");
      item.textContent = title;
      elements.runAchievementList.append(item);
    }
    if (state.runAchievements.length === 0) {
      const emptyItem = document.createElement("li");
      emptyItem.className = "is-empty";
      emptyItem.textContent = "NO NEW ACHIEVEMENTS THIS RUN";
      elements.runAchievementList.append(emptyItem);
    }
    elements.runAchievementsSection.hidden = false;
    playTone(110, 0.34, "sawtooth", 0.12);
  }

  function triggerScreenShake(duration, power) {
    state.shake = duration;
    state.shakeDuration = duration;
    state.shakePower = power;
  }

  function updateHud() {
    elements.score.textContent = formatScore(state.score);
    elements.energy.textContent = String(state.energy).padStart(2, "0");
    elements.coinBalance.textContent = String(state.coins).padStart(3, "0");
    elements.menuShopBalance.textContent = `${state.coins.toLocaleString("en-US")} COINS`;
    elements.shopCoinBalance.textContent = state.coins.toLocaleString("en-US");
    elements.timer.textContent = `${String(Math.floor(state.elapsed / 60)).padStart(2, "0")}:${String(Math.floor(state.elapsed % 60)).padStart(2, "0")}`;
    elements.integrity.innerHTML = `${Math.max(1, 100 - Math.floor(state.elapsed / 2))}<span>%</span>`;
  }

  function renderShop(message, tone) {
    const unlocked = state.ownedSkins.size;
    elements.skinProgress.value = unlocked;
    elements.skinProgressLabel.textContent = `${unlocked} / ${SKINS.length} UNLOCKED`;
    elements.shopCoinBalance.textContent = state.coins.toLocaleString("en-US");
    elements.menuShopBalance.textContent = `${state.coins.toLocaleString("en-US")} COINS`;
    for (const skin of SKINS) {
      const card = elements.shopGrid.querySelector(`[data-skin-card="${skin.id}"]`);
      const stateLabel = card.querySelector(".skin-state");
      const action = card.querySelector(".skin-action");
      const owned = state.ownedSkins.has(skin.id);
      const equipped = state.equippedSkin === skin.id;
      card.dataset.state = equipped ? "equipped" : owned ? "owned" : "locked";
      card.dataset.unaffordable = String(!owned && state.coins < skin.price);
      stateLabel.textContent = equipped ? "EQUIPPED" : owned ? "OWNED" : "LOCKED";
      action.disabled = equipped;
      action.textContent = equipped ? "EQUIPPED" : owned ? "EQUIP" : `BUY · ${skin.price.toLocaleString("en-US")}`;
      action.setAttribute("aria-label", equipped ? `${skin.name} equipped` : owned ? `Equip ${skin.name}` : `Buy ${skin.name} for ${skin.price.toLocaleString("en-US")} coins`);
    }
    if (message !== undefined) elements.shopFeedback.textContent = message;
    if (tone !== undefined) elements.shopFeedback.dataset.tone = tone;
  }

  function handleSkinAction(skinId) {
    const skin = SKIN_BY_ID.get(skinId);
    if (!skin || skin.id === state.equippedSkin) return;
    if (state.ownedSkins.has(skin.id)) {
      state.equippedSkin = skin.id;
      saveStoredValue(STORAGE_EQUIPPED_SKIN, skin.id);
      renderShop(`${skin.name} EQUIPPED · YOUR CORE IS READY.`, "success");
      playTone(680, 0.16, "triangle", 0.06);
      return;
    }
    if (state.coins < skin.price) {
      const shortfall = skin.price - state.coins;
      renderShop(`INSUFFICIENT COINS · COLLECT ${shortfall.toLocaleString("en-US")} MORE.`, "error");
      return;
    }
    state.coins -= skin.price;
    state.ownedSkins.add(skin.id);
    saveStoredValue(STORAGE_COINS, String(state.coins));
    saveStoredValue(STORAGE_OWNED_SKINS, JSON.stringify([...state.ownedSkins]));
    updateHud();
    renderShop(`${skin.name} UNLOCKED · EQUIP IT WHEN YOU'RE READY.`, "success");
    playTone(820, 0.22, "sine", 0.08);
  }

  function currentDifficulty() {
    return clamp((state.elapsed - 15) / 105, 0, 1);
  }

  function updateWave(dt) {
    state.waveTimer = Math.max(0, state.waveTimer - dt);
    state.waveBannerTimer = Math.max(0, state.waveBannerTimer - dt);
    if (state.elapsed >= state.nextWaveAt) {
      state.waveNumber += 1;
      state.waveTimer = 7;
      state.waveBannerTimer = 2.6;
      state.nextWaveAt = state.elapsed + 36;
      elements.waveBanner.textContent = `SURGE ${String(state.waveNumber).padStart(2, "0")} · PATTERN SHIFT`;
      elements.waveBanner.hidden = false;
      playTone(330, 0.18, "triangle", 0.045);
    }
    elements.waveBanner.hidden = state.waveBannerTimer <= 0;
  }

  function spawnObstacle() {
    const difficulty = currentDifficulty();
    const gapWidth = Math.max(92, Math.min(state.width * 0.42, 154 - difficulty * 42));
    const margin = Math.min(24, state.width * 0.06);
    const speed = 155 + difficulty * 140;
    const minGap = gapWidth / 2 + margin;
    const maxGap = state.width - minGap;
    const travelTime = (state.player.y + PLAYER_RADIUS + 24) / speed;
    const reachableDistance = 500 * Math.max(0.35, travelTime - 0.4) + gapWidth / 2 - PLAYER_RADIUS;
    const openingSafetyRange = state.elapsed < 15
      ? Math.min(35 + state.elapsed * 2, gapWidth / 2 - PLAYER_RADIUS - 6)
      : reachableDistance;
    const nearestGap = clamp(state.player.x, minGap, maxGap);
    const reachableMin = Math.max(minGap, nearestGap - Math.min(reachableDistance, openingSafetyRange));
    const reachableMax = Math.min(maxGap, nearestGap + Math.min(reachableDistance, openingSafetyRange));
    const gapX = reachableMin + Math.random() * Math.max(0, reachableMax - reachableMin);
    let type = "gate";
    if (state.waveTimer > 0) {
      type = state.waveNumber % 3 === 1 ? "surge" : state.waveNumber % 3 === 2 ? "pair" : "weave";
    } else {
      const roll = Math.random();
      if (state.elapsed >= 50 && roll < 0.18) type = "weave";
      else if (state.elapsed >= 30 && roll < 0.48) type = "pair";
      else if (state.elapsed >= 15 && roll < 0.72) type = "drifter";
    }
    const side = Math.random() < 0.5 ? -1 : 1;
    const shift = type === "surge" ? 56 : type === "pair" ? 48 : type === "weave" ? 72 : 0;
    const offsets = type === "surge" ? [0, -108] : type === "pair" ? [0, -96] : type === "weave" ? [0, -92, -184] : [0];
    const bars = offsets.map((offsetY, index) => {
      const step = type === "weave" ? side * shift * (index / (offsets.length - 1)) : type === "pair" && index ? side * shift : 0;
      return {
        offsetY,
        gapX: clamp(gapX + step, gapWidth / 2 + margin, state.width - gapWidth / 2 - margin),
        gapWidth,
        gapVelocity: type === "drifter" ? side * (34 + difficulty * 48) : 0,
        height: 12,
      };
    });
    state.obstacles.push({
      y: -24,
      type,
      bars,
      speed,
      passed: false,
    });
  }

  function spawnPickup() {
    const margin = Math.min(32, state.width * 0.08);
    const roll = Math.random();
    const type = roll < 0.58 ? "energy" : roll < 0.82 ? "coin" : roll < 0.90 ? "shield" : roll < 0.96 ? "freeze" : "magnet";
    state.pickups.push({
      type,
      x: margin + Math.random() * Math.max(1, state.width - margin * 2),
      y: -15,
      radius: type === "coin" ? 9 : 10,
      phase: Math.random() * Math.PI * 2,
      speed: 135 + currentDifficulty() * 45,
      collected: false,
    });
  }

  function burst(x, y, color, count) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 35 + Math.random() * 180;
      state.particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.35 + Math.random() * 0.55,
        maxLife: 0.9,
        size: 1.4 + Math.random() * 2.8,
        color,
      });
    }
  }

  function collectPickup(pickup) {
    if (pickup.collected) return;
    pickup.collected = true;

    const rewards = {
      energy: { points: 100, color: "#bd91ff", text: "+100", frequency: 660 },
      coin: { points: 50, color: "#ffd166", text: "+50 COIN", frequency: 920 },
      shield: { points: state.shieldActive ? 25 : 50, color: "#55f6ed", text: state.shieldActive ? "SHIELD FULL" : "SHIELD READY", frequency: 520 },
      freeze: { points: 75, color: "#a875ff", text: "TIME FREEZE", frequency: 420 },
      magnet: { points: 75, color: "#ff79c8", text: "MAGNET ON", frequency: 760 },
    };
    const reward = rewards[pickup.type] || rewards.energy;
    state.score += reward.points;

    if (pickup.type === "energy") {
      state.energy += 1;
      state.progressionStats.energyCollected += 1;
      saveProgressionStats();
      addDailyMissionProgress("energy", 1);
      evaluateAchievements();
    } else if (pickup.type === "coin") {
      state.coins += 1;
      state.coinsThisRun += 1;
      saveStoredValue(STORAGE_COINS, String(state.coins));
      state.progressionStats.coinsCollected += 1;
      saveProgressionStats();
      addDailyMissionProgress("coins", 1);
      evaluateAchievements();
    } else if (pickup.type === "shield") {
      state.shieldActive = true;
    } else if (pickup.type === "freeze") {
      state.freezeTimer = 5;
    } else if (pickup.type === "magnet") {
      state.magnetTimer = 6;
    }

    state.flash = 0.12;
    state.flashColor = reward.color;
    state.rings.push({ x: pickup.x, y: pickup.y, radius: 8, life: 0.42, maxLife: 0.42, color: reward.color });
    if (pickup.type === "coin") {
      state.rings.push({ x: pickup.x, y: pickup.y, radius: 3, life: 0.58, maxLife: 0.58, color: "#fff2be" });
      triggerScreenShake(0.09, 2.2);
    } else if (pickup.type === "energy") {
      triggerScreenShake(0.06, 1.4);
    }
    state.floatingText.push({ x: pickup.x, y: pickup.y - 8, life: 0.85, maxLife: 0.85, text: reward.text, color: reward.color });
    burst(pickup.x, pickup.y, reward.color, pickup.type === "coin" ? 38 : pickup.type === "energy" ? 28 : 30);
    playTone(reward.frequency, 0.13, "sine", 0.08);
    updateHud();
    updatePowerupHud();
  }

  function updateCountdown(dt) {
    state.countdownRemaining -= dt;
    const label = state.countdownRemaining <= 0.6 ? "GO" : String(Math.ceil(state.countdownRemaining));
    if (elements.countdownValue.textContent !== label) elements.countdownValue.textContent = label;
    if (state.countdownRemaining <= 0) finishCountdown();
  }

  function movePlayer(dt, difficulty) {
    const move = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (move) state.player.targetX += move * (500 + difficulty * 55) * dt;
    state.player.targetX = clamp(state.player.targetX, PLAYER_RADIUS + 10, state.width - PLAYER_RADIUS - 10);
    const previousX = state.player.x;
    state.player.x += (state.player.targetX - state.player.x) * (1 - Math.exp(-dt * 16));
    if (Math.abs(state.player.x - previousX) > 0.2) {
      state.trailClock -= dt;
      if (state.trailClock <= 0) {
        state.trail.push({ x: state.player.x, y: state.player.y, life: 0.28, maxLife: 0.28, size: 3 + Math.random() * 2, skinId: state.equippedSkin });
        state.trailClock = 0.025;
      }
    } else {
      state.trailClock = 0;
    }
  }

  function updateTutorial(dt) {
    movePlayer(dt, 0);
  }

  function update(dt) {
    state.elapsed += dt;
    state.score += dt * 12;
    updateWave(dt);
    const elapsedSecond = Math.floor(state.elapsed);
    if (elapsedSecond > state.lastProgressSecond) {
      state.lastProgressSecond = elapsedSecond;
      recordTimedProgress(elapsedSecond);
    }
    state.freezeTimer = Math.max(0, state.freezeTimer - dt);
    state.magnetTimer = Math.max(0, state.magnetTimer - dt);
    const obstacleScale = state.freezeTimer > 0 ? 0.38 : 1;
    updatePowerupHud();
    const difficulty = currentDifficulty();
    movePlayer(dt, difficulty);

    state.obstacleClock -= dt * obstacleScale;
    if (state.obstacleClock <= 0) {
      spawnObstacle();
      const inWave = state.waveTimer > 0;
      state.obstacleClock = Math.max(inWave ? 1.4 : 1.15, (2.2 - difficulty * 0.95) * (inWave ? 0.82 : 1)) * (0.9 + Math.random() * 0.2);
    }

    state.pickupClock -= dt;
    if (state.pickupClock <= 0) {
      spawnPickup();
      state.pickupClock = 3.1 + Math.random() * 2.1;
    }

    for (const obstacle of state.obstacles) {
      obstacle.y += obstacle.speed * dt * obstacleScale;
      for (const bar of obstacle.bars) {
        const margin = Math.min(24, state.width * 0.06);
        const minGap = bar.gapWidth / 2 + margin;
        const maxGap = state.width - minGap;
        if (bar.gapVelocity) {
          bar.gapX += bar.gapVelocity * dt * obstacleScale;
          if (bar.gapX < minGap || bar.gapX > maxGap) {
            bar.gapX = clamp(bar.gapX, minGap, maxGap);
            bar.gapVelocity *= -1;
          }
        }
        const barY = obstacle.y + bar.offsetY;
        const overlapsPlayer = barY + bar.height >= state.player.y - PLAYER_RADIUS &&
          barY <= state.player.y + PLAYER_RADIUS;
        const outsideGap = Math.abs(state.player.x - bar.gapX) > bar.gapWidth / 2 - PLAYER_RADIUS;
        if (overlapsPlayer && outsideGap && !bar.clearedByShield) {
          if (state.shieldActive) {
            state.shieldActive = false;
            bar.clearedByShield = true;
            state.progressionStats.shieldsUsed += 1;
            saveProgressionStats();
            triggerScreenShake(0.14, 3.2);
            state.flash = 0.18;
            state.flashColor = "#55f6ed";
            state.rings.push({ x: state.player.x, y: state.player.y, radius: 18, life: 0.42, maxLife: 0.42, color: "#55f6ed" });
            state.floatingText.push({ x: state.player.x, y: state.player.y - 28, life: 0.75, maxLife: 0.75, text: "SHIELD HIT", color: "#55f6ed" });
            burst(state.player.x, state.player.y, "#55f6ed", 30);
            playTone(480, 0.2, "triangle", 0.09);
            updatePowerupHud();
            evaluateAchievements();
          } else {
            burst(state.player.x, state.player.y, "#55f6ed", 32);
            finishGame();
            return;
          }
        }
      }
      if (!obstacle.passed && obstacle.y > state.player.y) {
        obstacle.passed = true;
        state.score += 25;
      }
    }
    state.obstacles = state.obstacles.filter((obstacle) => obstacle.y < state.height + 30);

    for (const pickup of state.pickups) {
      pickup.y += pickup.speed * dt;
      pickup.phase += dt * 4;
      if (state.magnetTimer > 0 && pickup.type === "energy") {
        const magnetX = state.player.x - pickup.x;
        const magnetY = state.player.y - pickup.y;
        const distance = Math.hypot(magnetX, magnetY);
        if (distance < 210 && distance > 0) {
          const pull = 1 - Math.exp(-dt * (1.5 + (1 - distance / 210) * 2.5));
          pickup.x += magnetX * pull;
          pickup.y += magnetY * pull;
        }
      }
      const dx = pickup.x - state.player.x;
      const dy = pickup.y - state.player.y;
      if (dx * dx + dy * dy < (PLAYER_RADIUS + pickup.radius + 3) ** 2) {
        collectPickup(pickup);
      }
    }
    state.pickups = state.pickups.filter((pickup) => !pickup.collected && pickup.y < state.height + 24);

    updateHud();
    updatePowerupHud();
    evaluateAchievements();
  }

  function updateVisualEffects(dt) {
    for (const particle of state.particles) {
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vx *= Math.max(0, 1 - dt * 1.8);
      particle.vy *= Math.max(0, 1 - dt * 1.8);
      particle.life -= dt;
    }
    state.particles = state.particles.filter((particle) => particle.life > 0);
    for (const trailPoint of state.trail) trailPoint.life -= dt;
    state.trail = state.trail.filter((trailPoint) => trailPoint.life > 0);
    for (const ring of state.rings) {
      ring.radius += dt * 120;
      ring.life -= dt;
    }
    state.rings = state.rings.filter((ring) => ring.life > 0);
    for (const message of state.floatingText) {
      message.y -= dt * 34;
      message.life -= dt;
    }
    state.floatingText = state.floatingText.filter((message) => message.life > 0);
    state.shake = Math.max(0, state.shake - dt);
    if (state.shake === 0) {
      state.shakeDuration = 0;
      state.shakePower = 0;
    }
    state.flash = Math.max(0, state.flash - dt);
  }

  function drawBackground(timestamp) {
    const glow = ctx.createRadialGradient(state.width / 2, state.height * 0.7, 10, state.width / 2, state.height * 0.7, state.width * 0.62);
    glow.addColorStop(0, "rgba(36, 76, 105, 0.10)");
    glow.addColorStop(1, "rgba(5, 8, 20, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, state.width, state.height);

    const scanY = (timestamp * 0.018) % state.height;
    const scan = ctx.createLinearGradient(0, scanY - 5, 0, scanY + 5);
    scan.addColorStop(0, "rgba(85, 246, 237, 0)");
    scan.addColorStop(0.5, "rgba(85, 246, 237, 0.045)");
    scan.addColorStop(1, "rgba(85, 246, 237, 0)");
    ctx.fillStyle = scan;
    ctx.fillRect(0, scanY - 5, state.width, 10);

    for (const star of state.stars) {
      const alpha = 0.18 + (Math.sin(timestamp * 0.001 * star.speed + star.phase) + 1) * 0.22;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#b8d7ff";
      ctx.fillRect(star.x, star.y, star.radius, star.radius);
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = "rgba(96, 135, 174, 0.09)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(20, state.player.y + 22);
    ctx.lineTo(state.width - 20, state.player.y + 22);
    ctx.stroke();
  }

  function drawObstacle(obstacle) {
    const color = obstacle.type === "surge" ? "#55f6ed" : obstacle.type === "drifter" ? "#b264ff" : obstacle.type === "weave" ? "#ff9d67" : "#ff397f";
    for (const bar of obstacle.bars) {
      if (bar.clearedByShield) continue;
      const y = obstacle.y + bar.offsetY;
      const leftWidth = Math.max(0, bar.gapX - bar.gapWidth / 2);
      const rightX = bar.gapX + bar.gapWidth / 2;
      const rightWidth = Math.max(0, state.width - rightX);
      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = obstacle.type === "drifter" ? 22 : 17;
      const gradient = ctx.createLinearGradient(0, y, 0, y + bar.height);
      gradient.addColorStop(0, `${color}99`);
      gradient.addColorStop(0.5, color);
      gradient.addColorStop(1, `${color}99`);
      ctx.fillStyle = gradient;
      if (leftWidth > 0) ctx.fillRect(0, y, leftWidth, bar.height);
      if (rightWidth > 0) ctx.fillRect(rightX, y, rightWidth, bar.height);
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255, 229, 244, .92)";
      if (leftWidth > 0) ctx.fillRect(0, y + 5, leftWidth, 2);
      if (rightWidth > 0) ctx.fillRect(rightX, y + 5, rightWidth, 2);
      ctx.fillStyle = color;
      ctx.fillRect(bar.gapX - bar.gapWidth / 2 - 2, y - 2, 2, bar.height + 4);
      ctx.fillRect(bar.gapX + bar.gapWidth / 2, y - 2, 2, bar.height + 4);
      ctx.restore();
    }
  }

  function drawPickup(pickup, timestamp) {
    const pulse = 1 + Math.sin(timestamp * 0.005 + pickup.phase) * 0.14;
    const color = {
      energy: "#bd91ff",
      coin: "#ffd166",
      shield: "#55f6ed",
      freeze: "#a875ff",
      magnet: "#ff79c8",
    }[pickup.type] || "#bd91ff";
    ctx.save();
    ctx.translate(pickup.x, pickup.y);
    const radius = pickup.radius * pulse;
    ctx.shadowColor = color;
    ctx.shadowBlur = 20;
    ctx.strokeStyle = color;
    ctx.fillStyle = `${color}35`;
    ctx.lineWidth = 1.8;

    if (pickup.type === "coin") {
    ctx.scale(Math.max(0.28, Math.abs(Math.cos(timestamp * 0.003 + pickup.phase))), 1);
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = "#9a641d";
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#fff2be";
      ctx.fillRect(-1, -radius * 0.45, 2, radius * 0.9);
    } else if (pickup.type === "shield") {
      ctx.beginPath();
      ctx.moveTo(0, -radius);
      ctx.lineTo(radius * 0.8, -radius * 0.55);
      ctx.lineTo(radius * 0.65, radius * 0.4);
      ctx.lineTo(0, radius);
      ctx.lineTo(-radius * 0.65, radius * 0.4);
      ctx.lineTo(-radius * 0.8, -radius * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-radius * 0.35, 0);
      ctx.lineTo(-radius * 0.05, radius * 0.3);
      ctx.lineTo(radius * 0.4, -radius * 0.3);
      ctx.stroke();
    } else if (pickup.type === "freeze") {
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.86, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -radius * 0.52);
      ctx.lineTo(0, 0);
      ctx.lineTo(radius * 0.38, radius * 0.2);
      ctx.moveTo(-radius * 0.48, 0);
      ctx.lineTo(radius * 0.48, 0);
      ctx.moveTo(0, -radius * 0.48);
      ctx.lineTo(0, radius * 0.48);
      ctx.stroke();
    } else if (pickup.type === "magnet") {
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.72, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
      ctx.fillStyle = "#fff0fa";
      ctx.fillRect(-radius * 0.85, -radius * 0.08, radius * 0.35, radius * 0.48);
      ctx.fillRect(radius * 0.5, -radius * 0.08, radius * 0.35, radius * 0.48);
    } else {
      ctx.rotate(timestamp * 0.0007 + pickup.phase);
      ctx.beginPath();
      ctx.moveTo(0, -radius);
      ctx.lineTo(radius, 0);
      ctx.lineTo(0, radius);
      ctx.lineTo(-radius, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPlayer(timestamp) {
    const { x, y } = state.player;
    const pulse = 1 + Math.sin(timestamp * 0.006) * 0.07;
    const skin = getSkinVisual(state.equippedSkin, timestamp);
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = skin.glow;
    ctx.shadowBlur = 24;
    ctx.globalAlpha = 0.12;
    ctx.fillStyle = skin.color;
    ctx.beginPath();
    ctx.arc(0, 0, 22 * pulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 18;
    ctx.strokeStyle = skin.color;
    ctx.globalAlpha = 0.65;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 16 * pulse, timestamp * 0.0008, timestamp * 0.0008 + Math.PI * 1.45);
    ctx.stroke();
    const core = ctx.createRadialGradient(-3, -4, 1, 0, 0, 12);
    core.addColorStop(0, skin.coreStart);
    core.addColorStop(0.38, skin.coreMid);
    core.addColorStop(1, skin.coreEnd);
    ctx.globalAlpha = 1;
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.arc(0, 0, PLAYER_RADIUS * pulse, 0, Math.PI * 2);
    ctx.fill();
    if (state.equippedSkin === "void") {
      ctx.save();
      ctx.rotate(timestamp * 0.0012);
      ctx.globalAlpha = 0.76;
      ctx.strokeStyle = skin.color;
      ctx.shadowColor = skin.glow;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, 23 * pulse, 9 * pulse, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#0a0618";
      ctx.beginPath();
      ctx.arc(0, 0, 4.2 * pulse, 0, Math.PI * 2);
      ctx.fill();
      ctx.rotate(-timestamp * 0.0024);
      ctx.fillStyle = skin.color;
      ctx.beginPath();
      ctx.arc(14, 0, 1.7, 0, Math.PI * 2);
      ctx.arc(-18, 0, 1.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function drawMagnetEffect(timestamp) {
    if (state.magnetTimer <= 0) return;
    const pulse = 1 + Math.sin(timestamp * 0.006) * 0.08;
    ctx.save();
    ctx.strokeStyle = "rgba(255, 121, 200, .55)";
    ctx.shadowColor = "#ff79c8";
    ctx.shadowBlur = 15;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(state.player.x, state.player.y, 37 * pulse, timestamp * 0.001, timestamp * 0.001 + Math.PI * 1.72);
    ctx.stroke();
    ctx.setLineDash([3, 6]);
    ctx.globalAlpha = 0.42;
    ctx.beginPath();
    ctx.arc(state.player.x, state.player.y, 55 * pulse, -timestamp * 0.0007, -timestamp * 0.0007 + Math.PI * 1.55);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.24;
    for (const pickup of state.pickups) {
      if (pickup.type !== "energy") continue;
      if (Math.hypot(pickup.x - state.player.x, pickup.y - state.player.y) < 210) {
        ctx.beginPath();
        ctx.moveTo(pickup.x, pickup.y);
        ctx.lineTo(state.player.x, state.player.y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawShieldEffect(timestamp) {
    if (!state.shieldActive) return;
    const pulse = 1 + Math.sin(timestamp * 0.006) * 0.04;
    ctx.save();
    ctx.translate(state.player.x, state.player.y);
    ctx.globalAlpha = 0.75;
    ctx.strokeStyle = "#55f6ed";
    ctx.shadowColor = "#55f6ed";
    ctx.shadowBlur = 18;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 29 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.rotate(-timestamp * 0.0005);
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const angle = -Math.PI / 2 + i * Math.PI / 3;
      const x = Math.cos(angle) * 33 * pulse;
      const y = Math.sin(angle) * 33 * pulse;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  function getSkinVisual(skinId, timestamp) {
    const skin = SKIN_BY_ID.get(skinId) || SKIN_BY_ID.get("default");
    if (skin.id !== "void") return skin;
    const hue = (timestamp * 0.07) % 360;
    return {
      ...skin,
      color: `hsl(${hue}, 100%, 72%)`,
      glow: `hsl(${hue}, 100%, 65%)`,
      coreMid: `hsl(${(hue + 36) % 360}, 100%, 76%)`,
    };
  }

  function drawTrail(timestamp) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const point of state.trail) {
      const alpha = Math.max(0, point.life / point.maxLife) * 0.45;
      const skin = getSkinVisual(point.skinId, timestamp);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = skin.color;
      ctx.strokeStyle = skin.color;
      ctx.shadowColor = skin.glow;
      ctx.shadowBlur = 12;
      ctx.beginPath();
      if (skin.trailStyle === "shards") {
        ctx.save();
        ctx.translate(point.x, point.y);
        ctx.rotate(timestamp * 0.003 + point.y);
        ctx.fillRect(-point.size * 0.38, -point.size * 1.15, point.size * 0.76, point.size * 2.3);
        ctx.restore();
      } else if (skin.trailStyle === "flame") {
        ctx.moveTo(point.x, point.y - point.size * 1.5);
        ctx.lineTo(point.x + point.size * 0.8, point.y + point.size);
        ctx.lineTo(point.x, point.y + point.size * 0.35);
        ctx.lineTo(point.x - point.size * 0.8, point.y + point.size);
        ctx.closePath();
        ctx.fill();
      } else if (skin.trailStyle === "spark") {
        ctx.moveTo(point.x, point.y - point.size * 1.6);
        ctx.lineTo(point.x + point.size * 0.45, point.y - point.size * 0.35);
        ctx.lineTo(point.x + point.size * 1.4, point.y);
        ctx.lineTo(point.x + point.size * 0.35, point.y + point.size * 0.35);
        ctx.lineTo(point.x, point.y + point.size * 1.5);
        ctx.lineTo(point.x - point.size * 0.35, point.y + point.size * 0.35);
        ctx.lineTo(point.x - point.size * 1.3, point.y);
        ctx.lineTo(point.x - point.size * 0.35, point.y - point.size * 0.35);
        ctx.closePath();
        ctx.fill();
      } else if (skin.trailStyle === "void") {
        ctx.arc(point.x, point.y, point.size * alpha + 1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillRect(point.x - 0.8, point.y - 0.8, 1.6, 1.6);
      } else {
        ctx.arc(point.x, point.y, point.size * alpha + 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawParticles() {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const particle of state.particles) {
      ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      ctx.fillStyle = particle.color;
      ctx.shadowColor = particle.color;
      ctx.shadowBlur = 8;
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
    }
    ctx.restore();
  }

  function drawRings() {
    for (const ring of state.rings) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, ring.life / ring.maxLife);
      ctx.strokeStyle = ring.color;
      ctx.shadowColor = ring.color;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawFloatingText() {
    for (const message of state.floatingText) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, message.life / message.maxLife);
      ctx.fillStyle = message.color || "#d4b5ff";
      ctx.shadowColor = message.color || "#a875ff";
      ctx.shadowBlur = 12;
      ctx.font = "500 12px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(message.text, message.x, message.y);
      ctx.restore();
    }
  }

  function render(timestamp) {
    ctx.clearRect(0, 0, state.width, state.height);
    ctx.save();
    const shakeRatio = state.shakeDuration > 0 ? state.shake / state.shakeDuration : 0;
    const shakeAmount = state.shakePower * shakeRatio;
    if (shakeAmount > 0) ctx.translate((Math.random() * 2 - 1) * shakeAmount, (Math.random() * 2 - 1) * shakeAmount);
    drawBackground(timestamp);
    for (const obstacle of state.obstacles) drawObstacle(obstacle);
    for (const pickup of state.pickups) drawPickup(pickup, timestamp);
    drawMagnetEffect(timestamp);
    drawTrail(timestamp);
    drawParticles();
    drawRings();
    drawFloatingText();
    if (state.mode !== "gameover" && state.mode !== "menu") {
      drawPlayer(timestamp);
      drawShieldEffect(timestamp);
    }
    if (state.flash > 0) {
      ctx.globalAlpha = Math.min(0.26, state.flash / 0.22 * 0.26);
      ctx.fillStyle = state.flashColor;
      ctx.fillRect(0, 0, state.width, state.height);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function frame(timestamp) {
    const dt = Math.min((timestamp - (state.lastFrame || timestamp)) / 1000, 0.033);
    state.lastFrame = timestamp;
    if (state.mode === "playing") update(dt);
    else if (state.mode === "countdown") updateCountdown(dt);
    else if (state.mode === "tutorial") updateTutorial(dt);
    if (state.mode !== "paused") updateVisualEffects(dt);
    render(timestamp);
    window.requestAnimationFrame(frame);
  }

  function prepareAudio() {
    if (isAudioMuted()) return;
    if (state.audioReady) {
      if (state.audio.state === "suspended") {
        state.audio.resume().catch((error) => console.warn("Audio could not be resumed.", error));
      }
      return;
    }
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    try {
      state.audio = new AudioContext();
      state.sfxGain = state.audio.createGain();
      state.musicGain = state.audio.createGain();
      state.sfxGain.connect(state.audio.destination);
      state.musicGain.connect(state.audio.destination);
      state.audioReady = true;
      updateAudioVolumes();
      if (state.audio.state === "suspended") {
        state.audio.resume().catch((error) => console.warn("Audio could not be resumed.", error));
      }
    } catch (error) {
      console.warn("Audio could not be initialized in this browser.", error);
    }
  }

  function createMusicBuffer() {
    const sampleRate = state.audio.sampleRate;
    const duration = 8;
    const buffer = state.audio.createBuffer(1, sampleRate * duration, sampleRate);
    const samples = buffer.getChannelData(0);
    const chords = [
      [110, 164.81, 220],
      [98, 146.83, 196],
      [82.41, 123.47, 164.81],
      [98, 146.83, 185],
    ];
    const notes = [220, 261.63, 329.63, 392, 329.63, 261.63, 196, 261.63];
    for (let index = 0; index < samples.length; index += 1) {
      const time = index / sampleRate;
      const chord = chords[Math.floor(time / 2) % chords.length];
      const pad = chord.reduce((sum, frequency) => sum + Math.sin(2 * Math.PI * frequency * time), 0) / chord.length;
      const noteIndex = Math.floor(time / 0.5) % notes.length;
      const noteAge = time % 0.5;
      const pluck = Math.sin(2 * Math.PI * notes[noteIndex] * time) * Math.exp(-noteAge * 5);
      const edgeFade = Math.min(1, index / (sampleRate * 0.08), (samples.length - index) / (sampleRate * 0.08));
      samples[index] = (pad * 0.045 + pluck * 0.035) * Math.max(0, edgeFade);
    }
    return buffer;
  }

  function startMusic() {
    state.musicRequested = true;
    if (isAudioMuted() || state.musicVolume <= 0) return;
    prepareAudio();
    if (!state.audio || !state.musicGain || state.musicSource) return;
    try {
      const source = state.audio.createBufferSource();
      source.buffer = createMusicBuffer();
      source.loop = true;
      source.connect(state.musicGain);
      source.start();
      state.musicSource = source;
    } catch (error) {
      console.warn("Background music could not be started.", error);
    }
  }

  function stopMusic() {
    if (!state.musicSource) return;
    state.musicSource.stop();
    state.musicSource.disconnect();
    state.musicSource = null;
  }

  function updateAudioVolumes() {
    const musicPercent = Math.round(state.musicVolume * 100);
    const sfxPercent = Math.round(state.sfxVolume * 100);
    elements.musicVolume.value = String(state.musicVolume);
    elements.musicVolumeValue.value = `${musicPercent}%`;
    elements.musicVolumeValue.textContent = `${musicPercent}%`;
    elements.sfxVolume.value = String(state.sfxVolume);
    elements.sfxVolumeValue.value = `${sfxPercent}%`;
    elements.sfxVolumeValue.textContent = `${sfxPercent}%`;
    if (state.audio && state.musicGain && state.sfxGain) {
      const now = state.audio.currentTime;
      state.musicGain.gain.setTargetAtTime(isAudioMuted() ? 0 : state.musicVolume, now, 0.025);
      state.sfxGain.gain.setTargetAtTime(isAudioMuted() ? 0 : state.sfxVolume, now, 0.025);
    }
  }

  function setAudioVolume(kind, rawValue) {
    const volume = Number(rawValue);
    if (!Number.isFinite(volume)) return;
    const clampedVolume = clamp(volume, 0, 1);
    if (kind === "music") {
      state.musicVolume = clampedVolume;
      saveStoredValue(STORAGE_MUSIC_VOLUME, String(clampedVolume));
    } else {
      state.sfxVolume = clampedVolume;
      saveStoredValue(STORAGE_SFX_VOLUME, String(clampedVolume));
    }
    updateAudioVolumes();
    if (!isAudioMuted()) {
      prepareAudio();
      if (state.musicVolume > 0) startMusic();
      else stopMusic();
    }
  }

  function playTone(frequency, duration, type, volume) {
    if (isAudioMuted()) return;
    prepareAudio();
    if (!state.audio || state.audio.state !== "running" || !state.sfxGain) return;
    const oscillator = state.audio.createOscillator();
    const gain = state.audio.createGain();
    const now = state.audio.currentTime;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(45, frequency * 0.58), now + duration);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(gain);
    gain.connect(state.sfxGain);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  function setMuted(muted, initializing = false) {
    if (state.platformMuted && !initializing) return;
    state.muted = muted;
    updateSoundButton();
    saveStoredValue(STORAGE_MUTE, String(muted));
    updateAudioVolumes();
    if (initializing) return;
    if (isAudioMuted()) {
      stopMusic();
    } else {
      prepareAudio();
      startMusic();
    }
  }

  function setDirection(direction, pressed) {
    if (pressed && state.mode !== "playing" && state.mode !== "countdown" && state.mode !== "tutorial") return;
    keys[direction] = pressed;
    if (pressed) confirmTutorialMovement();
  }

  function confirmTutorialMovement() {
    if (state.mode === "tutorial" && !state.tutorialMoved) {
      state.tutorialMoved = true;
      elements.tutorialFeedback.textContent = "CONTROL LINK CONFIRMED · YOU'RE READY.";
    }
  }

  document.getElementById("start-button").addEventListener("click", startFromMenu);
  elements.tutorialStartButton.addEventListener("click", beginGame);
  document.getElementById("shop-button").addEventListener("click", openShop);
  document.getElementById("achievements-button").addEventListener("click", openAchievements);
  document.getElementById("achievements-back-button").addEventListener("click", closeAchievements);
  document.getElementById("missions-button").addEventListener("click", openMissions);
  document.getElementById("missions-back-button").addEventListener("click", closeMissions);
  elements.shopBackButton.addEventListener("click", closeShop);
  elements.shopGrid.addEventListener("click", (event) => {
    const action = event.target.closest("[data-skin-action]");
    if (action) handleSkinAction(action.dataset.skinAction);
  });
  document.getElementById("restart-button").addEventListener("click", beginGame);
  document.getElementById("pause-restart-button").addEventListener("click", beginGame);
  document.getElementById("menu-button").addEventListener("click", returnToMenu);
  document.getElementById("resume-button").addEventListener("click", pauseGame);
  elements.pauseButton.addEventListener("click", pauseGame);
  elements.soundButton.addEventListener("click", () => setMuted(!state.muted));
  elements.audioSettingsButton.addEventListener("click", () => {
    const open = elements.audioSettings.hidden;
    elements.audioSettings.hidden = !open;
    elements.audioSettingsButton.setAttribute("aria-expanded", String(open));
  });
  elements.musicVolume.addEventListener("input", (event) => setAudioVolume("music", event.currentTarget.value));
  elements.sfxVolume.addEventListener("input", (event) => setAudioVolume("sfx", event.currentTarget.value));
  document.getElementById("gameover-menu-button").addEventListener("click", returnToMenu);

  window.addEventListener("keydown", (event) => {
    const gameInputMode = state.mode === "playing" || state.mode === "countdown" || state.mode === "tutorial";
    const isFormControl = event.target instanceof Element &&
      Boolean(event.target.closest("input, textarea, select, [contenteditable='true']"));
    const isButtonOrLink = event.target instanceof Element && Boolean(event.target.closest("button, a"));
    if (gameInputMode && !isFormControl) {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key) || (event.key === " " && !isButtonOrLink)) {
        event.preventDefault();
      }
    }
    if (gameInputMode && !isFormControl) {
      if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") setDirection("left", true);
      if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") setDirection("right", true);
    }
    if (!event.repeat && event.key === "Escape" && !elements.audioSettings.hidden) {
      elements.audioSettings.hidden = true;
      elements.audioSettingsButton.setAttribute("aria-expanded", "false");
      return;
    }
    if (!event.repeat && (event.key === "Escape" || event.key.toLowerCase() === "p")) {
      if (state.mode === "playing" || state.mode === "paused") pauseGame();
      else if (state.mode === "countdown") pauseGame();
      else if (state.mode === "tutorial") setMode("menu");
      else if (state.mode === "shop" || state.mode === "achievements" || state.mode === "missions") setMode("menu");
    }
  });

  window.addEventListener("keyup", (event) => {
    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") setDirection("left", false);
    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") setDirection("right", false);
  });

  window.addEventListener("blur", () => {
    clearControls();
    if (state.mode === "playing" || state.mode === "countdown") {
      state.pausedFrom = state.mode;
      setMode("paused", false);
    }
  });
  window.addEventListener("pagehide", stopMusic);

  function setTouchTarget(clientX) {
    const rect = elements.arena.getBoundingClientRect();
    const x = clientX - rect.left;
    state.player.targetX = clamp(x, PLAYER_RADIUS + 10, state.width - PLAYER_RADIUS - 10);
    confirmTutorialMovement();
  }

  elements.arena.addEventListener("pointerdown", (event) => {
    const playableMode = state.mode === "playing" || state.mode === "countdown" || state.mode === "tutorial";
    const startsOnControl = event.target instanceof Element && Boolean(event.target.closest("button, a, input"));
    if (event.pointerType !== "touch" || !playableMode || startsOnControl) return;
    event.preventDefault();
    activeTouchPointer = event.pointerId;
    elements.arena.setPointerCapture(event.pointerId);
    setTouchTarget(event.clientX);
  });
  elements.arena.addEventListener("pointermove", (event) => {
    if (event.pointerId !== activeTouchPointer) return;
    event.preventDefault();
    setTouchTarget(event.clientX);
  });
  const endTouchDrag = (event) => {
    if (event.pointerId === activeTouchPointer) activeTouchPointer = null;
  };
  elements.arena.addEventListener("pointerup", endTouchDrag);
  elements.arena.addEventListener("pointercancel", endTouchDrag);
  elements.arena.addEventListener("lostpointercapture", endTouchDrag);

  const coarsePointer = window.matchMedia("(pointer: coarse)");
  const updateControlHint = () => {
    document.documentElement.classList.toggle("touch-device", coarsePointer.matches);
  };
  updateControlHint();
  if (typeof coarsePointer.addEventListener === "function") {
    coarsePointer.addEventListener("change", updateControlHint);
  } else {
    coarsePointer.addListener(updateControlHint);
  }

  if (typeof ResizeObserver === "function") {
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(elements.arena);
  }
  window.addEventListener("resize", resize);
  const savedBest = Number(readStoredValue(STORAGE_SCORE, "0"));
  state.best = Number.isFinite(savedBest) ? Math.max(0, Math.floor(savedBest)) : 0;
  const savedCoins = Number(readStoredValue(STORAGE_COINS, "0"));
  state.coins = Number.isFinite(savedCoins) ? Math.max(0, Math.floor(savedCoins)) : 0;
  state.unlockedAchievements = loadUnlockedAchievements();
  state.progressionStats = loadProgressionStats();
  state.dailyMissions = loadDailyMissionState();
  saveDailyMissionState();
  state.ownedSkins = loadOwnedSkins();
  const savedEquippedSkin = readStoredValue(STORAGE_EQUIPPED_SKIN, "default");
  state.equippedSkin = state.ownedSkins.has(savedEquippedSkin) ? savedEquippedSkin : "default";
  if (state.equippedSkin !== savedEquippedSkin) saveStoredValue(STORAGE_EQUIPPED_SKIN, state.equippedSkin);
  elements.best.textContent = formatScore(state.best);
  updateHud();
  renderShop();
  updateProgressButtons();
  checkDailyMissionCompletion();
  evaluateAchievements();
  document.getElementById("year").textContent = String(new Date().getFullYear());
  state.musicVolume = loadAudioVolume(STORAGE_MUSIC_VOLUME, 0.28);
  state.sfxVolume = loadAudioVolume(STORAGE_SFX_VOLUME, 0.75);
  updateAudioVolumes();
  setMuted(readStoredValue(STORAGE_MUTE, "false") === "true", true);
  resize();
  setMode("menu");
  void initializeCrazyGamesSdk();
  window.requestAnimationFrame(frame);
})();
