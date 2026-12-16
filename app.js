// ==================== K-Vibe Talk v2：場景閉環式實戰主程式 ====================

const STORAGE_KEYS = {
  PROGRESS: 'kvibe_v2_progress',
  FAVS: 'kvibe_v2_favs',
  PREFS: 'kvibe_v2_prefs'
};

const state = {
  currentTab: 'scenes',        // 'scenes' | 'sos' | 'drill'
  activeSceneId: null,         // null = 場景首頁；有值 = 進入單一場景實戰室
  activeStep: 1,               // 1:聽懂店員 | 2:必備句型 | 3:雙向對話 | 4:本店單字

  // 偏好與朗讀設定
  speechSpeed: 1.0,            // 1.0 | 1.22 | 0.8
  showLiaison: true,
  showCurriculumMeta: false,   // 預設收合教材文法框，避免嚇退初學者

  // Step 1（聽懂店員）盲聽遮罩與單卡揭曉
  listenBlindMode: false,
  listenRevealed: {},          // { [listenId]: true }

  // Step 2（必備句型）變體選擇與進階折疊
  speakVariantIdx: {},         // { [speakId]: number }
  showAdvancedSpeak: false,

  // Step 3（雙向對話 LINE 聊天室模式）
  dialogueBlindMode: false,
  dialogueRevealedNpc: {},     // { [step]: true }
  dialogueCurrentStep: 1,      // number | string | 'done'
  dialogueHistory: [],         // [{ step, npcKr, npcLiaison, npcZh, userKr, userLiaison, userZh, feedback }]

  // Tab 2（現場救急）搜尋、分類快篩與收藏篩選
  sosQuery: '',
  sosFilterKey: 'all',         // 'all' | 'rescue' | 'order' | 'table' | 'pay' | 'vocab' | 'fav'

  // Tab 3（聽力快刷）測驗狀態
  drillQueue: [],
  drillIndex: 0,
  drillScore: 0,
  drillSelectedIdx: null,
  drillRevealText: false,

  // 持久化資料
  progress: {},                // { [sceneId]: { 1: bool, 2: bool, 3: bool, 4: bool } }
  favorites: [],               // [phraseId]
  bigCardText: ''
};

// ==================== 初始化與儲存 ====================
function loadPersistedState() {
  try {
    const rawProg = localStorage.getItem(STORAGE_KEYS.PROGRESS);
    if (rawProg) state.progress = JSON.parse(rawProg) || {};

    const rawFavs = localStorage.getItem(STORAGE_KEYS.FAVS);
    if (rawFavs) state.favorites = JSON.parse(rawFavs) || [];

    const rawPrefs = localStorage.getItem(STORAGE_KEYS.PREFS);
    if (rawPrefs) {
      const prefs = JSON.parse(rawPrefs);
      if (typeof prefs.speechSpeed === 'number') state.speechSpeed = prefs.speechSpeed;
      if (typeof prefs.showLiaison === 'boolean') state.showLiaison = prefs.showLiaison;
    }
  } catch (e) {
    console.warn('讀取本機進度失敗，將使用預設值', e);
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(state.progress));
  } catch (e) {}
}

function saveFavorites() {
  try {
    localStorage.setItem(STORAGE_KEYS.FAVS, JSON.stringify(state.favorites));
  } catch (e) {}
}

function savePrefs() {
  try {
    localStorage.setItem(
      STORAGE_KEYS.PREFS,
      JSON.stringify({ speechSpeed: state.speechSpeed, showLiaison: state.showLiaison })
    );
  } catch (e) {}
}

function getScenes() {
  return Array.isArray(window.KVIBE_SCENES) ? window.KVIBE_SCENES : [];
}

function getSurvivalPhrases() {
  return Array.isArray(window.KVIBE_SURVIVAL) ? window.KVIBE_SURVIVAL : [];
}

function getUpcomingScenes() {
  return Array.isArray(window.KVIBE_UPCOMING) ? window.KVIBE_UPCOMING : [];
}

function getSceneById(sceneId) {
  return getScenes().find(s => s.id === sceneId) || null;
}

function getSceneProgressCount(sceneId) {
  const p = state.progress[sceneId] || {};
  return [1, 2, 3, 4].filter(n => Boolean(p[n])).length;
}

function markStepDone(sceneId, stepNum) {
  if (!state.progress[sceneId]) state.progress[sceneId] = {};
  state.progress[sceneId][stepNum] = true;
  saveProgress();
}

// ==================== 韓語語音朗讀 (Web Speech API + 狀態提示) ====================
let activeUtterance = null;
let toastTimer = null;

function showTtsToast(msg, duration = 1800) {
  const toast = document.getElementById('ttsStatusToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, duration);
}

function speakKorean(text, customRate = null, onEnded = null) {
  if (!('speechSynthesis' in window)) {
    alert('您的瀏覽器目前不支援語音朗讀功能');
    return;
  }

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    window.speechSynthesis.cancel();
  } catch (e) {
    console.warn('SpeechSynthesis reset warn', e);
  }

  const cleanText = String(text || '').replace(/\([^)]*\)/g, '').trim();
  if (!cleanText) return;

  const rate = customRate !== null ? customRate : (state.speechSpeed || 1.0);
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = 'ko-KR';
  utter.rate = rate;
  utter.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const krVoice =
    voices.find(
      v =>
        v.lang &&
        (v.lang === 'ko-KR' || v.lang.startsWith('ko')) &&
        (v.name.includes('Yuna') ||
          v.name.includes('Google') ||
          v.name.includes('Siri') ||
          v.name.includes('Korean'))
    ) || voices.find(v => v.lang && (v.lang === 'ko-KR' || v.lang.startsWith('ko')));

  if (krVoice) {
    utter.voice = krVoice;
  } else if (voices.length > 0) {
    showTtsToast('⚠️ 裝置未偵測到韓語語音包，若無聲請開啟系統韓語語音', 2800);
  }

  utter.onstart = () => {
    const label = rate <= 0.82 ? '🐢 慢速播放中' : rate >= 1.2 ? '⚡ 快嘴播放中' : '🔊 播放中';
    showTtsToast(label, 1400);
  };
  utter.onend = () => {
    activeUtterance = null;
    if (typeof onEnded === 'function') onEnded();
  };
  utter.onerror = () => {
    activeUtterance = null;
  };

  activeUtterance = utter;

  setTimeout(() => {
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utter);
    } catch (err) {
      console.error('Speech speak failed', err);
    }
  }, 20);
}

if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

// ==================== 頂部開關與分頁切換 ====================
function syncHeaderButtons() {
  const speedLabel = document.getElementById('speedToggleLabel');
  if (speedLabel) {
    if (state.speechSpeed === 1.22) speedLabel.textContent = '快嘴 1.2x';
    else if (state.speechSpeed === 0.8) speedLabel.textContent = '慢速 0.8x';
    else speedLabel.textContent = '正常 1.0x';
  }

  const liaisonBtn = document.getElementById('liaisonToggleBtn');
  const liaisonLabel = document.getElementById('liaisonToggleLabel');
  if (liaisonBtn && liaisonLabel) {
    if (state.showLiaison) {
      liaisonLabel.textContent = '連音 ON';
      liaisonBtn.className =
        'flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-100 text-rose-700 text-xs font-semibold transition';
    } else {
      liaisonLabel.textContent = '連音 OFF';
      liaisonBtn.className =
        'flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-oat text-mocha text-xs font-semibold transition';
    }
  }
}

function toggleSpeechSpeed() {
  if (state.speechSpeed === 1.0) state.speechSpeed = 1.22;
  else if (state.speechSpeed === 1.22) state.speechSpeed = 0.8;
  else state.speechSpeed = 1.0;

  savePrefs();
  syncHeaderButtons();
}

function toggleLiaison() {
  state.showLiaison = !state.showLiaison;
  savePrefs();
  syncHeaderButtons();
  renderCurrentTab();
}

function toggleCurriculumMeta() {
  state.showCurriculumMeta = !state.showCurriculumMeta;
  renderScenesView();
}

function goHome() {
  state.activeSceneId = null;
  switchTab('scenes');
}

function openRescueTab() {
  state.sosQuery = '';
  state.sosFilterKey = 'survival';
  switchTab('sos');
}

function switchTab(tabId) {
  state.currentTab = tabId;
  document.querySelectorAll('.view-panel').forEach(el => el.classList.add('hidden'));
  const target = document.getElementById(`view-${tabId}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('text-rose-600', 'font-bold');
    btn.classList.add('text-mocha', 'font-medium');
  });
  const activeBtn = document.getElementById(`nav-${tabId}`);
  if (activeBtn) {
    activeBtn.classList.remove('text-mocha', 'font-medium');
    activeBtn.classList.add('text-rose-600', 'font-bold');
  }

  if (tabId === 'drill' && state.drillQueue.length === 0) {
    initDrillSession();
  }

  renderCurrentTab();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCurrentTab() {
  if (state.currentTab === 'scenes') renderScenesView();
  else if (state.currentTab === 'sos') renderSosView();
  else if (state.currentTab === 'drill') renderDrillView();
}

// ==================== 橘色關鍵字螢光標亮工具 ====================
function highlightKeyword(text, keyword) {
  const safeText = escapeHtml(text || '');
  const kw = String(keyword || '').trim();
  if (!kw || !safeText.includes(escapeHtml(kw))) return safeText;
  const safeKw = escapeHtml(kw);
  return safeText.replace(
    safeKw,
    `<mark class="bg-amber-200/90 text-amber-950 px-1 py-0.5 rounded-md font-extrabold">${safeKw}</mark>`
  );
}

// ==================== 分頁 1：場景實戰（首頁 / 4 步驟實戰室） ====================
function renderScenesView() {
  const container = document.getElementById('view-scenes');
  if (!container) return;

  if (!state.activeSceneId) {
    renderSceneHome(container);
    return;
  }

  const scene = getSceneById(state.activeSceneId);
  if (!scene) {
    state.activeSceneId = null;
    renderSceneHome(container);
    return;
  }

  renderSceneWorkspace(container, scene);
}

function renderSceneHome(container) {
  const scenes = getScenes();
  const upcoming = getUpcomingScenes();

  container.innerHTML = `
    <div class="bg-gradient-to-br from-rose-50 via-cream to-oat p-5 rounded-3xl border border-rose-200/70 shadow-xs space-y-2.5">
      <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold">
        ✨ 點進一個場景，從聽懂店員到開口過招一次學完
      </div>
      <h2 class="font-bold text-lg sm:text-xl text-espresso">你想先攻略哪一個韓國場景？</h2>
      <p class="text-xs sm:text-sm text-mocha leading-relaxed">
        每個場景只走一條直線：<strong class="text-espresso">① 聽懂店員 ➔ ② 必備句型 ➔ ③ 雙向對話 ➔ ④ 本店單字</strong>。萬一在韓國真的聽不懂店員說話，隨時點下方「🆘 現場救急」拿保命句！
      </p>
      <div class="pt-1">
        <button onclick="openRescueTab()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-rose-200 text-rose-700 text-xs font-bold hover:bg-rose-50 shadow-xs transition">
          <span>👂 先學「聽不懂店員講什麼」萬用保命 7 句 ➔</span>
        </button>
      </div>
    </div>

    <div class="space-y-3">
      <div class="text-xs font-bold text-mocha uppercase tracking-wider px-1">🔥 目前可立即實戰</div>
      <div class="grid grid-cols-1 gap-3.5">
        ${scenes.map(sc => {
          const doneCount = getSceneProgressCount(sc.id);
          const pct = Math.round((doneCount / 4) * 100);
          const isCleared = doneCount === 4;
          return `
            <button onclick="openScene('${sc.id}')" class="w-full text-left bg-white hover:border-rose-400 rounded-3xl p-5 border-2 ${isCleared ? 'border-sage-600/50' : 'border-oat'} shadow-sm transition group">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-start gap-3.5">
                  <div class="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-2xl shrink-0">
                    ${sc.icon}
                  </div>
                  <div>
                    <div class="flex flex-wrap items-center gap-2">
                      <h3 class="font-bold text-base sm:text-lg text-espresso group-hover:text-rose-600 transition">${sc.title}</h3>
                      <span class="text-[11px] px-2 py-0.5 rounded-full font-bold ${isCleared ? 'bg-sage-100 text-sage-700' : 'bg-amber-100 text-amber-900'}">
                        ${isCleared ? '✓ 已通關' : `進度 ${doneCount} / 4 步`}
                      </span>
                    </div>
                    <p class="text-xs sm:text-sm text-mocha mt-1">${sc.subtitle}</p>
                    <p class="text-[11px] text-mocha/80 mt-1">📍 ${sc.place}・約 ${sc.estimatedMinutes} 分鐘</p>
                  </div>
                </div>
                <span class="shrink-0 px-3 py-1.5 rounded-xl bg-rose-500 text-white text-xs font-bold shadow-xs group-hover:bg-rose-600 transition">
                  進入實戰 ➔
                </span>
              </div>

              <div class="mt-4 h-2 w-full rounded-full bg-oat overflow-hidden">
                <div class="h-full rounded-full ${isCleared ? 'bg-sage-600' : 'bg-rose-500'} transition-all" style="width: ${pct}%"></div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>

    ${upcoming.length > 0 ? `
      <div class="pt-2 space-y-3">
        <div class="flex items-center justify-between px-1">
          <span class="text-xs font-bold text-mocha uppercase tracking-wider">🗓️ 階段二即將解鎖場景</span>
          <span class="text-[11px] text-mocha">先確定烤肉店樣板手感後依序開啟</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${upcoming.map(item => `
            <div class="bg-white/70 rounded-2xl p-4 border border-oat/90 opacity-85 flex items-start gap-3">
              <div class="w-10 h-10 rounded-xl bg-oat flex items-center justify-center text-xl shrink-0">${item.icon}</div>
              <div class="min-w-0 flex-1">
                <div class="flex items-center justify-between gap-2">
                  <h4 class="font-bold text-sm text-espresso truncate">${item.title}</h4>
                  <span class="shrink-0 text-[10px] px-2 py-0.5 rounded-full bg-oat text-mocha font-semibold">${item.badge}</span>
                </div>
                <p class="text-xs text-mocha mt-1 leading-relaxed">${item.subtitle}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : ''}
  `;
}

function openScene(sceneId) {
  state.activeSceneId = sceneId;
  state.activeStep = 1;
  state.listenBlindMode = false;
  state.listenRevealed = {};
  state.showAdvancedSpeak = false;
  state.showCurriculumMeta = false;
  resetDialogueSession();
  renderScenesView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setSceneStep(stepNum) {
  state.activeStep = stepNum;
  renderScenesView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function completeStepAndNext(sceneId, currentStep) {
  markStepDone(sceneId, currentStep);
  if (currentStep < 4) {
    state.activeStep = currentStep + 1;
    renderScenesView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    state.activeSceneId = null;
    renderScenesView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function renderSceneWorkspace(container, scene) {
  const prog = state.progress[scene.id] || {};
  const stepsMeta = [
    { num: 1, title: '1. 聽懂店員' },
    { num: 2, title: '2. 必備句型' },
    { num: 3, title: '3. 雙向對話' },
    { num: 4, title: '4. 本店單字' }
  ];

  let stepContentHtml = '';
  if (state.activeStep === 1) stepContentHtml = renderStep1Listen(scene);
  else if (state.activeStep === 2) stepContentHtml = renderStep2Speak(scene);
  else if (state.activeStep === 3) stepContentHtml = renderStep3Dialogue(scene);
  else if (state.activeStep === 4) stepContentHtml = renderStep4Vocab(scene);

  const nextBtnLabel =
    state.activeStep < 4
      ? `✅ 完成這一步，前往「${stepsMeta[state.activeStep].title}」➔`
      : '🎉 完成所有步驟，返回場景首頁';

  container.innerHTML = `
    <!-- 返回列與場景標題 -->
    <div class="bg-white rounded-3xl border border-oat p-4 sm:p-5 shadow-xs space-y-4">
      <div class="flex items-center justify-between gap-2">
        <button onclick="goHome()" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-oat hover:bg-stone-200 text-espresso text-xs font-bold transition">
          ← 返回所有場景
        </button>
        <span class="text-xs font-bold text-sage-700 bg-sage-50 border border-sage-100 px-2.5 py-1 rounded-full">
          已完成 ${getSceneProgressCount(scene.id)} / 4 步
        </span>
      </div>

      <div class="flex items-center gap-3">
        <span class="text-3xl">${scene.icon}</span>
        <div>
          <h2 class="font-bold text-lg sm:text-xl text-espresso">${scene.title}</h2>
          <p class="text-xs text-mocha">${scene.subtitle}</p>
        </div>
      </div>

      <!-- 4 步驟進度條 -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
        ${stepsMeta.map(st => {
          const isActive = state.activeStep === st.num;
          const isDone = Boolean(prog[st.num]);
          return `
            <button onclick="setSceneStep(${st.num})" class="px-3 py-2 rounded-2xl text-xs font-bold border transition flex items-center justify-center gap-1.5 ${
              isActive
                ? 'bg-espresso text-white border-espresso shadow-sm'
                : isDone
                ? 'bg-sage-50 text-sage-700 border-sage-600/30 hover:bg-sage-100'
                : 'bg-cream text-mocha border-oat hover:border-rose-300'
            }">
              <span>${isDone ? '✓' : '•'}</span>
              <span>${st.title}</span>
            </button>
          `;
        }).join('')}
      </div>

      ${scene.curriculumMeta ? `
        <div class="pt-1">
          <button onclick="toggleCurriculumMeta()" class="text-[11px] font-semibold text-mocha hover:text-espresso flex items-center gap-1 transition">
            <span>📖 想順便看懂正規教材課綱文法？</span>
            <span class="underline">${state.showCurriculumMeta ? '收合 ▲' : '點此展開 ▼'}</span>
          </button>
          ${state.showCurriculumMeta ? `
            <div class="mt-2 bg-cream/90 rounded-2xl p-3 border border-oat/80 space-y-2">
              <div class="text-[11px] font-bold text-espresso flex flex-wrap items-center gap-1.5">
                <span>📚 對齊教材級數：</span>
                <span class="text-rose-700">${escapeHtml(scene.curriculumMeta.level)}</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${(scene.curriculumMeta.grammarPoints || []).map(gp => `
                  <span class="px-2 py-0.5 rounded-lg bg-white border border-oat text-[11px] font-medium text-mocha">${escapeHtml(gp)}</span>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      ` : ''}
    </div>

    <!-- 步驟內容區 -->
    <div class="space-y-4">
      ${stepContentHtml}
    </div>

    <!-- 底部導引下一關按鈕 -->
    <div class="pt-2">
      <button onclick="completeStepAndNext('${scene.id}', ${state.activeStep})" class="w-full py-3.5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-sm transition">
        ${nextBtnLabel}
      </button>
    </div>
  `;
}

// ---------- Step 1：先聽懂店員會問什麼（關鍵字標亮＋單聽關鍵字＋現場變化球） ----------
function renderStep1Listen(scene) {
  return `
    <div class="bg-amber-50/80 border border-amber-200/70 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h3 class="font-bold text-sm sm:text-base text-espresso">👂 先聽懂店員常問的 ${scene.listen.length} 句話</h3>
        <p class="text-xs text-mocha mt-0.5">不用背整句！只要聽懂<mark class="bg-amber-200/90 text-amber-950 px-1 rounded font-bold">橘色關鍵字</mark>就能秒回。</p>
      </div>
      <button onclick="toggleListenBlindMode()" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
        state.listenBlindMode
          ? 'bg-amber-500 text-white border-amber-600'
          : 'bg-white text-amber-900 border-amber-300 hover:bg-amber-100'
      }">
        ${state.listenBlindMode ? '👀 關閉盲聽（顯示全部韓字）' : '🙈 開啟盲聽挑戰（先聽不看字）'}
      </button>
    </div>

    <div class="space-y-3.5">
      ${scene.listen.map(item => {
        const hidden = state.listenBlindMode && !state.listenRevealed[item.id];
        const kwAudio = item.keywordAudioKr || item.keyword;
        return `
          <article class="bg-white rounded-3xl border border-oat p-4 sm:p-5 shadow-xs space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-oat text-espresso">${item.stage}</span>
                <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900">關鍵字：${item.keyword}</span>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                <button onclick="speakKorean('${escapeQuotes(kwAudio)}')" class="px-2.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold transition" title="單獨先記住這個關鍵字的聲音">
                  🎯 只聽關鍵字
                </button>
                <button onclick="speakKorean('${escapeQuotes(item.kr)}')" class="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition">
                  🔊 聽整句
                </button>
                <button onclick="speakKorean('${escapeQuotes(item.kr)}', 0.78)" class="px-2.5 py-1.5 rounded-xl bg-oat hover:bg-stone-200 text-espresso text-xs font-semibold transition">
                  🐢 慢速
                </button>
              </div>
            </div>

            ${hidden ? `
              <div onclick="revealListenCard('${item.id}')" class="cursor-pointer rounded-2xl bg-cream border-2 border-dashed border-amber-300 p-4 text-center space-y-1 hover:bg-amber-50/40 transition">
                <div class="text-xs font-bold text-amber-900">🙈 盲聽挑戰中：請先按「🎯 只聽關鍵字」再聽整句</div>
                <div class="text-[11px] text-mocha">點此揭曉韓文原句與中文意思</div>
              </div>
            ` : `
              <div onclick="speakKorean('${escapeQuotes(item.kr)}')" class="cursor-pointer rounded-2xl bg-cream/80 p-3.5 border border-oat hover:border-rose-300 transition">
                <p class="font-kr font-extrabold text-lg sm:text-xl text-espresso leading-relaxed">${highlightKeyword(item.kr, item.keyword)}</p>
                ${state.showLiaison ? `<p class="font-kr text-xs text-rose-600 font-semibold mt-1">[ ${item.liaison} ]</p>` : ''}
                <p class="text-xs sm:text-sm font-semibold text-mocha mt-1">${item.zh}</p>
              </div>
            `}

            <div class="text-xs text-espresso bg-amber-50/60 border border-amber-100 rounded-xl px-3 py-2">
              💡 <strong>聽力撇步：</strong>${item.keywordTip}
            </div>

            ${Array.isArray(item.variations) && item.variations.length > 0 ? `
              <div class="rounded-2xl bg-oat/50 border border-oat px-3.5 py-2.5 space-y-1.5">
                <div class="text-[11px] font-bold text-mocha">⚠️ 店員現場也可能換這樣問（點擊預先聽過）：</div>
                <div class="space-y-1.5">
                  ${item.variations.map(v => `
                    <button onclick="speakKorean('${escapeQuotes(v.kr)}')" class="w-full flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 border border-oat text-left transition">
                      <div>
                        <span class="font-kr font-bold text-xs sm:text-sm text-espresso">${v.kr}</span>
                        ${state.showLiaison ? `<span class="font-kr text-[11px] text-rose-600 ml-1">[${v.liaison}]</span>` : ''}
                      </div>
                      <span class="text-xs text-mocha shrink-0">${v.zh} 🔊</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${item.suggestedReply ? `
              <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-sage-50/80 border border-sage-100 px-3.5 py-2.5">
                <div class="min-w-0">
                  <span class="text-[11px] font-bold text-sage-700">你可以直接回：</span>
                  <span class="font-kr font-bold text-sm text-espresso ml-1">${item.suggestedReply.kr}</span>
                  ${state.showLiaison ? `<span class="font-kr text-[11px] text-rose-600 ml-1">[${item.suggestedReply.liaison}]</span>` : ''}
                  <span class="text-xs text-mocha ml-1">（${item.suggestedReply.zh}）</span>
                </div>
                <button onclick="speakKorean('${escapeQuotes(item.suggestedReply.kr)}')" class="shrink-0 px-2.5 py-1 rounded-lg bg-white border border-sage-600/30 text-sage-700 text-xs font-bold hover:bg-sage-100">
                  🔊 跟著唸
                </button>
              </div>
            ` : ''}
          </article>
        `;
      }).join('')}
    </div>
  `;
}

function toggleListenBlindMode() {
  state.listenBlindMode = !state.listenBlindMode;
  state.listenRevealed = {};
  renderScenesView();
}

function revealListenCard(listenId) {
  state.listenRevealed[listenId] = true;
  renderScenesView();
}

// ---------- Step 2：我最常講的必備句（高頻核心 + 局部替換） ----------
function renderSpeakCard(item) {
  const activeIdx = state.speakVariantIdx[item.id] || 0;
  const v = item.variants[activeIdx] || item.variants[0];
  const favId = `${item.id}_${activeIdx}`;
  const isFav = state.favorites.includes(favId);

  return `
    <article class="bg-white rounded-3xl border border-oat p-4 sm:p-5 shadow-xs space-y-3">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700">${item.stage}</span>
          <h4 class="font-bold text-sm sm:text-base text-espresso mt-1">${item.label}</h4>
        </div>
        <button onclick="toggleFavorite('${favId}')" class="px-2.5 py-1 rounded-xl border text-xs font-bold transition ${
          isFav
            ? 'bg-amber-100 border-amber-300 text-amber-900'
            : 'bg-cream border-oat text-mocha hover:text-espresso'
        }" title="加入或移除現場救急收藏">
          ${isFav ? '★ 已收藏' : '☆ 收藏'}
        </button>
      </div>

      ${item.variants.length > 1 ? `
        <div class="flex flex-wrap gap-1.5">
          ${item.variants.map((opt, idx) => `
            <button onclick="selectSpeakVariant('${item.id}', ${idx})" class="px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              activeIdx === idx
                ? 'bg-espresso text-white border-espresso shadow-xs'
                : 'bg-cream text-mocha border-oat hover:border-rose-300 hover:text-espresso'
            }">
              ${opt.label}
            </button>
          `).join('')}
        </div>
      ` : ''}

      <div onclick="speakKorean('${escapeQuotes(v.kr)}')" class="cursor-pointer rounded-2xl bg-gradient-to-br from-cream to-oat/50 border-2 border-rose-200 hover:border-rose-400 p-4 transition">
        <p class="font-kr font-extrabold text-xl sm:text-2xl text-espresso leading-snug">${v.kr} <span class="text-base text-rose-500">🔊</span></p>
        ${state.showLiaison ? `<p class="font-kr text-xs sm:text-sm text-rose-600 font-semibold mt-1">[ ${v.liaison} ]</p>` : ''}
        <p class="text-sm font-bold text-mocha mt-1">${v.zh}</p>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <button onclick="speakKorean('${escapeQuotes(v.kr)}', 1.0)" class="px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition">
            🔊 正常朗讀
          </button>
          <button onclick="speakKorean('${escapeQuotes(v.kr)}', 0.78)" class="px-3 py-1.5 rounded-xl bg-oat hover:bg-stone-200 text-espresso text-xs font-semibold transition">
            🐢 慢速 (0.78x)
          </button>
        </div>
        <button onclick="openBigCard('${escapeQuotes(v.kr)}', '${escapeQuotes(v.zh)}', '${escapeQuotes(item.label)}')" class="px-3 py-1.5 rounded-xl bg-white border border-stone-300 hover:bg-oat text-espresso text-xs font-semibold transition">
          🔍 放大給店員看
        </button>
      </div>

      ${item.tip ? `<p class="text-xs text-mocha bg-cream rounded-xl px-3 py-2 border border-oat/70">💡 ${item.tip}</p>` : ''}
    </article>
  `;
}

function renderStep2Speak(scene) {
  const advTitle = scene.speakAdvancedSummary || '✨ 進階客製句型（選學）';
  const coreSubtitle =
    scene.speakCoreSubtitle || '按實際進店順序排好，點選卡片內的選項按鈕就能切換並發音！';
  return `
    <div class="bg-rose-50/80 border border-rose-200/70 rounded-2xl p-4 space-y-2">
      <div>
        <h3 class="font-bold text-sm sm:text-base text-espresso">🗣️ 這家店最常用的 ${scene.speak.core.length} 組必備句型</h3>
        <p class="text-xs text-mocha mt-0.5">${escapeHtml(coreSubtitle)}</p>
      </div>
    </div>

    <div class="space-y-3.5">
      ${scene.speak.core.map(item => renderSpeakCard(item)).join('')}
    </div>

    ${scene.speak.advanced && scene.speak.advanced.length > 0 ? `
      <div class="pt-2 space-y-3">
        <button onclick="toggleAdvancedSpeak()" class="w-full py-3 px-4 rounded-2xl bg-oat hover:bg-stone-200 text-espresso text-xs sm:text-sm font-bold flex items-center justify-between transition">
          <span>${escapeHtml(advTitle)}</span>
          <span>${state.showAdvancedSpeak ? '▲ 收合' : '▼ 展開'}</span>
        </button>
        ${state.showAdvancedSpeak ? `
          <div class="space-y-3">
            ${scene.speak.advanced.map(item => renderSpeakCard(item)).join('')}
          </div>
        ` : ''}
      </div>
    ` : ''}
  `;
}

function selectSpeakVariant(speakId, idx) {
  state.speakVariantIdx[speakId] = idx;
  const scene = getSceneById(state.activeSceneId);
  if (scene) {
    const all = [...scene.speak.core, ...(scene.speak.advanced || [])];
    const item = all.find(x => x.id === speakId);
    if (item && item.variants[idx]) {
      speakKorean(item.variants[idx].kr);
    }
  }
  renderScenesView();
}

function toggleAdvancedSpeak() {
  state.showAdvancedSpeak = !state.showAdvancedSpeak;
  renderScenesView();
}

// ---------- Step 3：LINE 聊天室風格雙向實戰過招 ----------
function resetDialogueSession(keepBlind = false) {
  state.dialogueCurrentStep = 1;
  state.dialogueHistory = [];
  state.dialogueRevealedNpc = {};
  if (!keepBlind) state.dialogueBlindMode = false;
}

function toggleDialogueBlindMode() {
  state.dialogueBlindMode = !state.dialogueBlindMode;
  state.dialogueRevealedNpc = {};
  renderScenesView();
}

function revealDialogueNpc(stepKey) {
  state.dialogueRevealedNpc[String(stepKey)] = true;
  renderScenesView();
}

function chooseDialogueOption(optIdx) {
  const scene = getSceneById(state.activeSceneId);
  if (!scene) return;
  const current = scene.dialogue.find(d => String(d.step) === String(state.dialogueCurrentStep));
  if (!current) return;
  const opt = current.options[optIdx];
  if (!opt) return;

  state.dialogueHistory.push({
    step: current.step,
    stage: current.stage,
    npcKr: current.npcKr,
    npcLiaison: current.npcLiaison,
    npcZh: current.npcZh,
    userKr: opt.kr,
    userLiaison: opt.liaison,
    userZh: opt.zh,
    feedback: opt.feedback
  });

  if (opt.nextStep === 'done') {
    state.dialogueCurrentStep = 'done';
    markStepDone(scene.id, 3);
    speakKorean(opt.kr);
  } else {
    state.dialogueCurrentStep = opt.nextStep;
    const nextTurn = state.dialogueBlindMode
      ? scene.dialogue.find(d => String(d.step) === String(state.dialogueCurrentStep))
      : null;
    speakKorean(
      opt.kr,
      null,
      nextTurn
        ? () => {
            setTimeout(() => speakKorean(nextTurn.npcKr), 300);
          }
        : null
    );
  }

  renderScenesView();

  setTimeout(() => {
    const anchor = document.getElementById('dialogueCurrentTurnAnchor');
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 80);
}

function restartDialogue(blind = false) {
  resetDialogueSession(blind);
  state.dialogueBlindMode = blind;
  renderScenesView();
  if (blind) {
    const scene = getSceneById(state.activeSceneId);
    const firstTurn = scene && scene.dialogue.find(d => String(d.step) === '1');
    if (firstTurn) speakKorean(firstTurn.npcKr);
  }
}

function renderStep3Dialogue(scene) {
  const isDone = state.dialogueCurrentStep === 'done';
  const current = !isDone ? scene.dialogue.find(d => String(d.step) === String(state.dialogueCurrentStep)) : null;
  const npcHidden = current && state.dialogueBlindMode && !state.dialogueRevealedNpc[String(current.step)];
  const totalStages = scene.totalStages || scene.dialogue.length;
  const doneSummary = scene.dialogueDoneSummary || `你已經順利走完「${scene.title}」的完整實戰對話流程！`;

  return `
    <div class="bg-sage-50 border border-sage-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h3 class="font-bold text-sm sm:text-base text-espresso">🎭 雙向實戰對話：從進門到結帳全程過招</h3>
        <p class="text-xs text-mocha mt-0.5">店員說一句 ➔ 你選一句回應（含「沒聽清楚」與「低消不足」真實分支）。</p>
      </div>
      <button onclick="toggleDialogueBlindMode()" class="px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
        state.dialogueBlindMode
          ? 'bg-amber-500 text-white border-amber-600'
          : 'bg-white text-espresso border-oat hover:bg-oat'
      }">
        ${state.dialogueBlindMode ? '👀 顯示店員韓字' : '🙈 盲聽實戰模式'}
      </button>
    </div>

    <div class="bg-cream rounded-3xl border border-oat p-4 sm:p-5 space-y-4">
      ${state.dialogueHistory.map(turn => `
        <div class="space-y-2.5 border-b border-oat/80 pb-3.5">
          <div class="text-[11px] font-bold text-mocha text-center">${turn.stage}</div>

          <div class="flex justify-start">
            <div class="max-w-[88%] rounded-2xl rounded-tl-sm bg-white border border-oat p-3 shadow-xs space-y-1">
              <div class="flex items-center justify-between gap-3">
                <span class="text-[11px] font-bold text-rose-600">🧑‍🍳 店員</span>
                <div class="flex gap-1">
                  <button onclick="speakKorean('${escapeQuotes(turn.npcKr)}')" class="text-[11px] px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold">🔊</button>
                  <button onclick="speakKorean('${escapeQuotes(turn.npcKr)}', 0.78)" class="text-[11px] px-2 py-0.5 rounded bg-oat text-espresso font-semibold">🐢</button>
                </div>
              </div>
              <div class="font-kr font-bold text-sm text-espresso">${turn.npcKr}</div>
              ${state.showLiaison ? `<div class="font-kr text-[11px] text-rose-600">[ ${turn.npcLiaison} ]</div>` : ''}
              <div class="text-xs text-mocha">${turn.npcZh}</div>
            </div>
          </div>

          <div class="flex justify-end">
            <div onclick="speakKorean('${escapeQuotes(turn.userKr)}')" class="cursor-pointer max-w-[88%] rounded-2xl rounded-tr-sm bg-rose-500 text-white p-3 shadow-xs space-y-1">
              <div class="text-[11px] font-bold text-rose-100">🗣️ 我 🔊</div>
              <div class="font-kr font-bold text-sm">${turn.userKr}</div>
              <div class="text-xs text-rose-50">${turn.userZh}</div>
            </div>
          </div>

          <div class="text-xs bg-sage-50 border border-sage-100 text-sage-700 rounded-xl px-3 py-2">
            ${turn.feedback}
          </div>
        </div>
      `).join('')}

      ${isDone ? `
        <div id="dialogueCurrentTurnAnchor" class="text-center py-4 space-y-3">
          <div class="text-4xl">🎉</div>
          <h4 class="font-bold text-lg text-espresso">恭喜通關「${scene.title}」全 ${totalStages} 階段實戰對話！</h4>
          <p class="text-xs sm:text-sm text-mocha">${escapeHtml(doneSummary)}</p>
          <div class="flex flex-wrap justify-center gap-2 pt-1">
            <button onclick="restartDialogue(false)" class="px-4 py-2 rounded-xl bg-white border border-oat text-espresso text-xs font-bold hover:bg-oat">
              🔄 再練一次
            </button>
            <button onclick="restartDialogue(true)" class="px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold hover:bg-amber-600 shadow-xs">
              🙈 用盲聽模式再挑戰
            </button>
          </div>
        </div>
      ` : current ? `
        <div id="dialogueCurrentTurnAnchor" class="space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700">${current.stage}</span>
            <span class="text-xs font-bold text-mocha">階段 ${current.stageNum || current.step} / ${totalStages}</span>
          </div>

          <div class="bg-white rounded-2xl rounded-tl-sm border-2 border-rose-200 p-4 shadow-xs space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-rose-600">🧑‍🍳 店員對你說：</span>
              <div class="flex items-center gap-1.5">
                <button onclick="speakKorean('${escapeQuotes(current.npcKr)}')" class="px-3 py-1 rounded-lg bg-rose-500 text-white text-xs font-bold">
                  🔊 播放店員語音
                </button>
                <button onclick="speakKorean('${escapeQuotes(current.npcKr)}', 0.78)" class="px-2 py-1 rounded-lg bg-oat text-espresso text-xs font-semibold">
                  🐢 慢
                </button>
              </div>
            </div>

            ${npcHidden ? `
              <div onclick="revealDialogueNpc('${escapeQuotes(String(current.step))}')" class="cursor-pointer rounded-xl bg-cream border border-dashed border-amber-300 p-3 text-center space-y-1">
                <div class="text-xs font-bold text-amber-900">🙈 盲聽中：先聽店員講完再選擇下方回應</div>
                <div class="text-[11px] text-mocha">點這裡可偷看店員韓字與翻譯</div>
              </div>
            ` : `
              <div>
                <p class="font-kr font-extrabold text-lg text-espresso leading-relaxed">${highlightKeyword(current.npcKr, current.keyword)}</p>
                ${state.showLiaison ? `<p class="font-kr text-xs text-rose-600 font-semibold mt-0.5">[ ${current.npcLiaison} ]</p>` : ''}
                <p class="text-xs sm:text-sm text-mocha mt-1">${current.npcZh}</p>
              </div>
            `}
          </div>

          <div class="text-xs bg-amber-50 border border-amber-200/80 text-amber-950 rounded-xl px-3 py-2">
            💡 <strong>過招提示：</strong>${current.listenTip}
          </div>

          <div class="space-y-2.5">
            <div class="text-xs font-bold text-espresso">👇 選擇你的回應（點選後自動發音並推進對話）：</div>
            ${current.options.map((opt, idx) => `
              <button onclick="chooseDialogueOption(${idx})" class="w-full text-left rounded-2xl p-4 border-2 border-oat hover:border-rose-400 bg-white transition space-y-1 shadow-xs">
                <div class="text-xs font-bold text-rose-700">${opt.label}</div>
                <div class="font-kr font-bold text-base text-espresso">${opt.kr}</div>
                ${state.showLiaison ? `<div class="font-kr text-xs text-rose-600">[ ${opt.liaison} ]</div>` : ''}
                <div class="text-xs text-mocha">${opt.zh}</div>
              </button>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

// ---------- Step 4：本店專屬單字小抄（支援發音＋放大給店員看＋收藏） ----------
function renderStep4Vocab(scene) {
  return `
    <div class="bg-oat/60 border border-oat rounded-2xl p-4">
      <h3 class="font-bold text-sm sm:text-base text-espresso">📖 ${scene.title}專屬單字表</h3>
      <p class="text-xs text-mocha mt-0.5">點左邊直接聽發音 🔊，也能點右邊「☆ 收藏」或「🔍 放大」直接秀給店員看！</p>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      ${scene.vocab.map((group, gIdx) => `
        <div class="bg-white rounded-3xl border border-oat p-4 shadow-xs space-y-2.5">
          <h4 class="font-bold text-sm text-espresso border-b border-oat pb-2">${group.groupTitle}</h4>
          <div class="space-y-1.5">
            ${group.items.map((item, iIdx) => {
              const favId = `${scene.id}_v_${gIdx}_${iIdx}`;
              const isFav = state.favorites.includes(favId);
              return `
                <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-cream hover:bg-rose-50/70 border border-transparent hover:border-rose-200 transition">
                  <button onclick="speakKorean('${escapeQuotes(item.kr)}')" class="flex-1 text-left min-w-0">
                    <div class="flex flex-wrap items-baseline gap-1.5">
                      <span class="font-kr font-bold text-sm text-espresso">${item.kr}</span>
                      <span class="text-xs font-semibold text-mocha">${item.zh}</span>
                      <span class="text-rose-500 text-xs">🔊</span>
                    </div>
                    ${state.showLiaison ? `<div class="font-kr text-[11px] text-rose-600">[ ${item.liaison} ]</div>` : ''}
                  </button>
                  <div class="flex items-center gap-1 shrink-0">
                    <button onclick="toggleFavorite('${favId}')" class="px-2 py-1 rounded-lg border text-[11px] font-bold ${
                      isFav ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-white border-oat text-mocha'
                    }" title="收藏單字">
                      ${isFav ? '★' : '☆'}
                    </button>
                    <button onclick="openBigCard('${escapeQuotes(item.kr)}', '${escapeQuotes(item.zh)}', '${escapeQuotes(scene.title + '・單字')}')" class="px-2 py-1 rounded-lg bg-white border border-oat text-[11px] font-bold text-espresso hover:bg-oat" title="放大給店員看">
                      🔍
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

// ==================== 分頁 2：現場救急（保命句＋全場景句型＋單字全文搜尋） ====================
function getAllSosEntries() {
  const entries = [];

  // 1. 最優先收入：萬用聽不懂求救／指菜單點餐／問價保命句
  getSurvivalPhrases().forEach(item => {
    entries.push({
      favId: item.id,
      isSurvival: true,
      categoryKey: item.categoryKey || 'rescue',
      sceneTitle: '🆘 萬用保命',
      stage: item.stage,
      title: item.title,
      kr: item.kr,
      liaison: item.liaison,
      zh: item.zh,
      searchTags: item.searchTags || []
    });
  });

  // 2. 各場景高頻句型（含核心與進階）
  getScenes().forEach(sc => {
    const allSpeak = [...sc.speak.core, ...(sc.speak.advanced || [])];
    allSpeak.forEach(item => {
      item.variants.forEach((v, idx) => {
        entries.push({
          favId: `${item.id}_${idx}`,
          categoryKey: item.categoryKey || 'order',
          sceneTitle: `${sc.icon} ${sc.title}`,
          stage: item.stage,
          title: `${item.label}（${v.label}）`,
          kr: v.kr,
          liaison: v.liaison,
          zh: v.zh,
          searchTags: item.searchTags || []
        });
      });
    });

    // 3. 納入 Step 4 單字表（讓搜 韓牛／水／廁所／濕紙巾／2인분 都能秒出）
    sc.vocab.forEach((group, gIdx) => {
      group.items.forEach((item, iIdx) => {
        entries.push({
          favId: `${sc.id}_v_${gIdx}_${iIdx}`,
          categoryKey: 'vocab',
          sceneTitle: `${sc.icon} ${sc.title}`,
          stage: group.groupTitle,
          title: `單字：${item.zh}`,
          kr: item.kr,
          liaison: item.liaison,
          zh: item.zh,
          searchTags: [item.kr, item.zh]
        });
      });
    });
  });

  return entries;
}

function toggleFavorite(favId) {
  const idx = state.favorites.indexOf(favId);
  if (idx >= 0) state.favorites.splice(idx, 1);
  else state.favorites.push(favId);
  saveFavorites();
  renderCurrentTab();
}

function setSosFilterKey(key) {
  state.sosFilterKey = key;
  renderSosView();
}

function updateSosQuery(val) {
  state.sosQuery = val;
  renderSosCardsOnly();
}

function getFilteredSosEntries() {
  const q = state.sosQuery.trim().toLowerCase();
  return getAllSosEntries().filter(item => {
    if (state.sosFilterKey === 'fav' && !state.favorites.includes(item.favId)) return false;
    if (state.sosFilterKey === 'survival' && !item.isSurvival) return false;
    if (
      state.sosFilterKey !== 'all' &&
      state.sosFilterKey !== 'fav' &&
      state.sosFilterKey !== 'survival' &&
      item.categoryKey !== state.sosFilterKey
    ) {
      return false;
    }
    if (!q) return true;
    const tagMatch = (item.searchTags || []).some(t => String(t).toLowerCase().includes(q));
    return (
      tagMatch ||
      item.title.toLowerCase().includes(q) ||
      item.kr.toLowerCase().includes(q) ||
      item.zh.toLowerCase().includes(q) ||
      item.stage.toLowerCase().includes(q) ||
      item.sceneTitle.toLowerCase().includes(q)
    );
  });
}

function renderSosCardsOnly() {
  const listEl = document.getElementById('sosListContainer');
  if (!listEl) return;
  const list = getFilteredSosEntries();

  if (list.length === 0) {
    listEl.innerHTML = `
      <div class="bg-white rounded-3xl border border-oat p-8 text-center text-sm text-mocha space-y-2 sm:col-span-2">
        <div class="text-2xl">${state.sosFilterKey === 'fav' ? '⭐' : '🔍'}</div>
        <div>${state.sosFilterKey === 'fav' ? '你還沒有收藏任何句子或單字！點卡片右上角「☆」就會收集在這裡。' : '找不到符合關鍵字的內容，試試看「聽不懂」「中文菜單」「水」「廁所」「加肉」「多少錢」。'}</div>
      </div>
    `;
    return;
  }

  listEl.innerHTML = list.map(item => {
    const isFav = state.favorites.includes(item.favId);
    return `
      <article class="bg-white rounded-3xl border border-oat p-4 shadow-xs space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div>
            <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-oat text-espresso">${item.sceneTitle}・${item.stage}</span>
            <h4 class="font-bold text-sm text-espresso mt-1">${item.title}</h4>
          </div>
          <button onclick="toggleFavorite('${item.favId}')" class="px-2.5 py-1 rounded-xl border text-xs font-bold transition ${
            isFav ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-cream border-oat text-mocha'
          }">
            ${isFav ? '★' : '☆'}
          </button>
        </div>

        <div onclick="speakKorean('${escapeQuotes(item.kr)}')" class="cursor-pointer rounded-2xl bg-cream p-3 border border-oat hover:border-rose-300 transition">
          <div class="font-kr font-extrabold text-lg text-espresso">${item.kr} <span class="text-sm text-rose-500">🔊</span></div>
          ${state.showLiaison ? `<div class="font-kr text-xs text-rose-600 mt-0.5">[ ${item.liaison} ]</div>` : ''}
          <div class="text-xs font-semibold text-mocha mt-1">${item.zh}</div>
        </div>

        <div class="flex items-center gap-1.5">
          <button onclick="speakKorean('${escapeQuotes(item.kr)}')" class="flex-1 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition">
            🔊 播放
          </button>
          <button onclick="speakKorean('${escapeQuotes(item.kr)}', 0.78)" class="px-3 py-2 rounded-xl bg-oat hover:bg-stone-200 text-espresso text-xs font-bold transition">
            🐢 慢速
          </button>
          <button onclick="openBigCard('${escapeQuotes(item.kr)}', '${escapeQuotes(item.zh)}', '${escapeQuotes(item.title)}')" class="flex-1 py-2 rounded-xl bg-oat hover:bg-stone-200 text-espresso text-xs font-bold transition">
            🔍 放大給店員看
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function renderSosView() {
  const container = document.getElementById('view-sos');
  if (!container) return;

  const firstScene = getScenes()[0];
  const hintText = (firstScene && firstScene.sosSearchHint) || '聽不懂、中文菜單、加點、水、廁所、多少錢';

  const filterChips = [
    { key: 'all', label: '全部' },
    { key: 'survival', label: '🆘 萬用保命 7 句' },
    { key: 'rescue', label: '👂 聽不懂求救' },
    { key: 'order', label: '🥩 點餐加點' },
    { key: 'table', label: '🥬 桌邊與廁所' },
    { key: 'pay', label: '💳 問價結帳' },
    { key: 'vocab', label: '📖 單字' },
    { key: 'fav', label: `⭐ 收藏 (${state.favorites.length})` }
  ];

  container.innerHTML = `
    <div class="bg-gradient-to-r from-rose-600 to-rose-500 text-white p-5 rounded-3xl shadow-sm space-y-3">
      <div>
        <h2 class="font-bold text-lg">🆘 韓國現場救急面板</h2>
        <p class="text-xs text-rose-100 mt-0.5">
          雙手油膩不用打字，直接點分類標籤就能秒找；或輸入關鍵字搜尋「🔊 播放」／「🔍 放大給店員看」。
        </p>
      </div>

      <input
        type="text"
        value="${escapeHtml(state.sosQuery)}"
        oninput="updateSosQuery(this.value)"
        placeholder="🔍 搜尋（例如：${escapeHtml(hintText)}）"
        class="w-full px-4 py-2.5 rounded-2xl bg-white text-espresso text-sm placeholder-mocha focus:outline-none shadow-inner"
      />

      <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5">
        ${filterChips.map(chip => `
          <button onclick="setSosFilterKey('${chip.key}')" class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
            state.sosFilterKey === chip.key ? 'bg-white text-rose-600 shadow-xs' : 'bg-white/20 text-white hover:bg-white/30'
          }">
            ${chip.label}
          </button>
        `).join('')}
      </div>
    </div>

    <div id="sosListContainer" class="grid grid-cols-1 sm:grid-cols-2 gap-3.5"></div>
  `;

  renderSosCardsOnly();
}

// ==================== 分頁 3：聽力快刷（3 分鐘盲聽反應測驗） ====================
function initDrillSession() {
  const pool = [];
  getScenes().forEach(sc => {
    if (Array.isArray(sc.drills)) {
      sc.drills.forEach(d => pool.push(d));
    }
  });
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  state.drillQueue = shuffled;
  state.drillIndex = 0;
  state.drillScore = 0;
  state.drillSelectedIdx = null;
  state.drillRevealText = false;
}

function toggleDrillRevealText() {
  state.drillRevealText = !state.drillRevealText;
  renderDrillView();
}

function selectDrillChoice(choiceIdx) {
  if (state.drillSelectedIdx !== null) return;
  const q = state.drillQueue[state.drillIndex];
  if (!q) return;

  state.drillSelectedIdx = choiceIdx;
  state.drillRevealText = true;
  const choice = q.choices[choiceIdx];
  const correctChoice = q.choices.find(c => c.correct);
  if (choice && choice.correct) {
    state.drillScore += 1;
    speakKorean(choice.kr);
  } else if (correctChoice) {
    // 答錯時改播放真正正確的回答，避免錯句洗腦耳朵
    speakKorean(correctChoice.kr);
  }
  renderDrillView();
}

function nextDrillQuestion() {
  state.drillIndex += 1;
  state.drillSelectedIdx = null;
  state.drillRevealText = false;
  renderDrillView();

  const nextQ = state.drillQueue[state.drillIndex];
  if (nextQ) {
    speakKorean(nextQ.npcKr);
  }
}

function restartDrill() {
  initDrillSession();
  renderDrillView();
  const firstQ = state.drillQueue[0];
  if (firstQ) speakKorean(firstQ.npcKr);
}

function renderDrillView() {
  const container = document.getElementById('view-drill');
  if (!container) return;

  if (state.drillQueue.length === 0) {
    initDrillSession();
  }

  const total = state.drillQueue.length;
  if (total === 0) {
    container.innerHTML = `<div class="bg-white rounded-3xl p-8 text-center text-mocha">目前尚無聽力快刷題庫。</div>`;
    return;
  }

  if (state.drillIndex >= total) {
    container.innerHTML = `
      <div class="bg-white rounded-3xl border border-oat p-6 sm:p-8 text-center space-y-4 shadow-sm">
        <div class="text-5xl">⚡</div>
        <h2 class="font-bold text-xl text-espresso">聽力快刷完成！</h2>
        <div class="text-3xl font-extrabold text-rose-600">${state.drillScore} / ${total} 題答對</div>
        <p class="text-xs sm:text-sm text-mocha max-w-md mx-auto">
          ${state.drillScore === total ? '太神啦！店員不管怎麼問，你都能第一時間聽懂抓到關鍵字並正確回應！' : '通勤或睡前多刷兩輪，把這幾句韓國店員高頻問法記到反射！'}
        </p>
        <button onclick="restartDrill()" class="px-6 py-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-sm transition">
          🔄 再隨機刷一次
        </button>
      </div>
    `;
    return;
  }

  const q = state.drillQueue[state.drillIndex];
  const answered = state.drillSelectedIdx !== null;
  const selectedChoice = answered ? q.choices[state.drillSelectedIdx] : null;
  const correctChoice = q.choices.find(c => c.correct);
  const sc = getSceneById(q.sceneId);

  container.innerHTML = `
    <div class="bg-gradient-to-r from-amber-50 to-oat p-4 rounded-2xl border border-amber-200/70 flex items-center justify-between gap-2">
      <div>
        <h2 class="font-bold text-base text-espresso">⚡ 3 分鐘聽力快刷</h2>
        <p class="text-xs text-mocha">先聽店員說什麼，再選出最合理的回應！</p>
      </div>
      <span class="px-3 py-1 rounded-full bg-white border border-amber-200 text-xs font-bold text-espresso">
        第 ${state.drillIndex + 1} / ${total} 題
      </span>
    </div>

    <div class="bg-white rounded-3xl border border-oat p-5 shadow-sm space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-oat text-espresso">${sc ? `${sc.icon} ${sc.title}` : '實戰情境'}</span>
        <button onclick="toggleDrillRevealText()" class="text-xs font-bold text-amber-800 hover:underline">
          ${state.drillRevealText ? '🙈 隱藏店員文字' : '👀 偷看韓字與中文'}
        </button>
      </div>

      <div class="text-center py-3 space-y-3 bg-cream rounded-2xl border border-oat p-4">
        <div class="flex justify-center gap-2">
          <button onclick="speakKorean('${escapeQuotes(q.npcKr)}')" class="px-5 py-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-sm transition">
            🔊 播放店員語音
          </button>
          <button onclick="speakKorean('${escapeQuotes(q.npcKr)}', 0.78)" class="px-3.5 py-3 rounded-2xl bg-white border border-stone-300 hover:bg-oat text-espresso font-semibold text-xs transition">
            🐢 慢速
          </button>
        </div>

        ${state.drillRevealText ? `
          <div class="pt-2 border-t border-oat space-y-1">
            <div class="font-kr font-extrabold text-lg text-espresso">${q.npcKr}</div>
            ${state.showLiaison ? `<div class="font-kr text-xs text-rose-600">[ ${q.npcLiaison} ]</div>` : ''}
            <div class="text-xs text-mocha">${q.npcZh}</div>
          </div>
        ` : `
          <p class="text-xs text-mocha">（盲聽模式：先點上方播放，試著聽出店員在問什麼）</p>
        `}
      </div>

      <div class="space-y-2.5">
        <div class="text-xs font-bold text-espresso">👇 你會怎麼回這句？</div>
        ${q.choices.map((c, idx) => {
          let cls = 'border-oat bg-white hover:border-rose-400';
          if (answered) {
            if (c.correct) cls = 'border-sage-600 bg-sage-50 ring-1 ring-sage-600';
            else if (idx === state.drillSelectedIdx) cls = 'border-rose-500 bg-rose-50';
            else cls = 'border-oat bg-cream/60 opacity-70';
          }
          return `
            <button onclick="selectDrillChoice(${idx})" ${answered ? 'disabled' : ''} class="w-full text-left rounded-2xl p-4 border-2 ${cls} transition space-y-1">
              <div class="font-kr font-bold text-base text-espresso">${c.kr}</div>
              ${state.showLiaison && c.liaison ? `<div class="font-kr text-xs text-rose-600">[ ${c.liaison} ]</div>` : ''}
              <div class="text-xs text-mocha">${c.zh}</div>
            </button>
          `;
        }).join('')}
      </div>

      ${answered && selectedChoice ? `
        <div class="rounded-2xl p-4 ${selectedChoice.correct ? 'bg-sage-50 border border-sage-200 text-sage-700' : 'bg-rose-50 border border-rose-200 text-rose-700'} space-y-3">
          <div class="text-xs sm:text-sm font-bold">
            ${selectedChoice.correct ? '✅ 答對了！' : '❌ 這題再聽一次：'}${selectedChoice.explanation}
          </div>
          <div class="flex flex-wrap gap-2">
            <button onclick="speakKorean('${escapeQuotes(q.npcKr)}', 0.78)" class="px-3 py-1.5 rounded-xl bg-white border border-oat text-espresso text-xs font-bold">
              🐢 重聽店員這句
            </button>
            ${correctChoice ? `
              <button onclick="speakKorean('${escapeQuotes(correctChoice.kr)}')" class="px-3 py-1.5 rounded-xl bg-white border border-sage-600/30 text-sage-700 text-xs font-bold">
                🔊 聽正確回答
              </button>
            ` : ''}
          </div>
          <button onclick="nextDrillQuestion()" class="w-full py-2.5 rounded-xl bg-espresso text-white text-xs font-bold hover:opacity-90 transition">
            ${state.drillIndex + 1 < total ? '👉 下一題' : '🎉 看測驗結果'}
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

// ==================== 放大給店員看 Modal（只顯示正確韓文正字與中文） ====================
function openBigCard(kr, zh, contextTitle) {
  state.bigCardText = kr;
  document.getElementById('bigCardContext').textContent = contextTitle || '請店員看這句';
  document.getElementById('bigCardKr').textContent = kr;
  document.getElementById('bigCardZh').textContent = zh;
  document.getElementById('bigCardModal').classList.remove('hidden');
}

function closeBigCard() {
  document.getElementById('bigCardModal').classList.add('hidden');
}

function speakBigCard() {
  if (state.bigCardText) speakKorean(state.bigCardText);
}

// ==================== 安全跳脫工具 ====================
function escapeQuotes(str = '') {
  return String(str).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==================== 啟動 ====================
document.addEventListener('DOMContentLoaded', () => {
  loadPersistedState();
  syncHeaderButtons();
  switchTab('scenes');
});
