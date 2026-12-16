#!/usr/bin/env node
/**
 * K-Vibe Talk 自動化教材對齊與嚴格校稿腳本
 * 依 QA_STANDARD.md 執行強制檢查：
 * 1. 台灣繁體中文＆零簡體字／大陸用語檢查
 * 2. 韓國國立國語院《標準發音法》第9條（7大收尾代表音）＆第12條（-하다 ㅎ 保留、非硬音詞誤標）檢查
 * 3. 中文說明零未翻譯韓語術語檢查
 * 4. 課綱對齊（curriculumMeta）＆文法公式精準性檢查
 * 5. 場景／保命句／題庫結構與 ID 完整性檢查
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');

function loadAllData() {
  const registryPath = path.join(DATA_DIR, 'registry.js');
  if (!fs.existsSync(registryPath)) {
    throw new Error('找不到 data/registry.js');
  }

  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(registryPath, 'utf8'), sandbox, { filename: 'registry.js' });

  const sceneFiles = fs
    .readdirSync(DATA_DIR)
    .filter(f => f.startsWith('scene_') && f.endsWith('.js'))
    .sort();

  if (sceneFiles.length === 0) {
    throw new Error('找不到任何 data/scene_*.js 檔案');
  }

  for (const file of sceneFiles) {
    const code = fs.readFileSync(path.join(DATA_DIR, file), 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }

  const builderPath = path.join(DATA_DIR, 'builder_drills.js');
  if (fs.existsSync(builderPath)) {
    vm.runInContext(fs.readFileSync(builderPath, 'utf8'), sandbox, { filename: 'builder_drills.js' });
  }

  return {
    sceneFiles,
    hasBuilder: Boolean(sandbox.window.KVIBE_BUILDER),
    scenes: sandbox.window.KVIBE_SCENES || [],
    survival: sandbox.window.KVIBE_SURVIVAL || [],
    upcoming: sandbox.window.KVIBE_UPCOMING || [],
    builder: sandbox.window.KVIBE_BUILDER || null
  };
}

// 繁體中文絕對不會出現的純簡體字集合
const STRICT_SIMPLIFIED_CHAR_SET = new Set([
  '这', '说', '请', '账', '药', '馆', '员', '买', '单', '换', '网', '热', '汤', '给', '们',
  '来', '对', '欢', '谢', '吗', '个', '还', '进', '门', '结', '钱', '烧', '饭', '鱼', '虾',
  '饮', '盘', '夹', '围', '试', '号', '双', '码', '旧', '价', '赠', '肤', '诊', '医', '长',
  '肿', '痒', '头', '经', '泻', '过', '颗', '时', '钟', '听', '问', '选', '战', '关', '词',
  '么', '为', '发', '会', '没', '样', '边', '种', '张', '实', '体', '验', '语', '连', '点',
  '书', '习', '学', '车', '东', '乐', '师', '认', '识', '讲', '读', '写', '备', '复', '总',
  '录', '条', '题', '错', '难', '简', '级', '标', '规', '范', '严', '开', '闭', '显', '隐',
  '项', '击', '钮', '页', '税'
]);

const STRICT_MAINLAND_TERMS = [
  '服务员',
  '服務員',
  '买单',
  '買單',
  '点单',
  '點單',
  '卫生间',
  '衛生間',
  '米饭',
  '米飯',
  '软件',
  '视频',
  '視頻',
  '二维码',
  '二維碼'
];

// 韓國國立國語院《표준발음법》第 9 條：7 大代表音 + 無終聲
const JONG_NAMES = [
  '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ',
  'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];
const ALLOWED_JONG = new Set([0, 1, 4, 7, 8, 16, 17, 21]);

// 常見發音錯標回歸防護清單
const LIAISON_BLACKLIST = [
  { bad: '보끔빱', right: '보끔밥', reason: '《標準國語大辭典》볶음밥 不發生硬音化' },
  { bad: '주무나시', right: '주문하시', reason: '《標準發音法》第12條：-하다 初聲 ㅎ 不脫落' },
  { bad: '계사날', right: '계산할', reason: '《標準發音法》第12條：-하다 初聲 ㅎ 不脫落' },
  { bad: '계사내', right: '계산해', reason: '《標準發音法》第12條：-하다 初聲 ㅎ 不脫落' },
  { bad: '말쓰마', right: '말씀하', reason: '《標準發音法》第12條：-하다 初聲 ㅎ 不脫落' },
  { bad: '조끔만', right: '조금만', reason: '《標準國語大辭典》조금 標準發音為 [조금]' },
  { bad: '천처니', right: '천천히', reason: '《標準國語大辭典》천천히 保留 ㅎ 為 [천천히]' },
  { bad: '예약하', right: '예야카', reason: '《標準發音法》第12條：ㄱ + ㅎ 須激音化為 ㅋ' },
  { bad: '양념짱', right: '양념장', reason: '《標準國語大辭典》양념장 不發生硬音化，標準讀音為 [양념장]' }
];

// 中文欄位不允許出現未翻譯韓語文法術語
const UNTRANSLATED_ZH_TERMS = ['고유어', '한자어', '존댓말', '반말', '받침', '띄어쓰기', '해요체', '어간', '모음조화', '불규칙'];

function checkAll() {
  const { sceneFiles, hasBuilder, scenes, survival, upcoming, builder } = loadAllData();
  const errors = [];
  const stats = {
    scenes: scenes.length,
    survival: survival.length,
    builderFormulas: builder && Array.isArray(builder.formulas) ? builder.formulas.length : 0,
    builderDrills: builder && Array.isArray(builder.drills) ? builder.drills.length : 0,
    listen: 0,
    speak: 0,
    dialogue: 0,
    vocab: 0,
    drills: 0
  };

  function addError(scopeId, location, rule, detail) {
    errors.push(`[${scopeId}] (${location}) [${rule}] ${detail}`);
  }

  function scanStrings(obj, currentPath, scopeId) {
    if (typeof obj === 'string') {
      const hitChars = [];
      for (const ch of obj) {
        if (STRICT_SIMPLIFIED_CHAR_SET.has(ch)) hitChars.push(ch);
      }
      if (hitChars.length > 0) {
        addError(
          scopeId,
          currentPath,
          '禁止簡體字',
          `偵測到簡體字元 [${[...new Set(hitChars)].join(', ')}] 於內容：「${obj}」`
        );
      }

      for (const term of STRICT_MAINLAND_TERMS) {
        if (obj.includes(term)) {
          addError(scopeId, currentPath, '禁用大陸用語', `包含「${term}」於內容：「${obj}」`);
        }
      }

      if (/(?:^|\.)(?:liaison|npcLiaison)$/.test(currentPath)) {
        for (const ch of obj) {
          const code = ch.charCodeAt(0);
          if (code >= 0xac00 && code <= 0xd7a3) {
            const jongIdx = (code - 0xac00) % 28;
            if (!ALLOWED_JONG.has(jongIdx)) {
              addError(
                scopeId,
                currentPath,
                '標準發音法第9條違規',
                `音標音節「${ch}」含有非7大代表音終聲「${JONG_NAMES[jongIdx]}」（僅允許 ㄱ,ㄴ,ㄷ,ㄹ,ㅁ,ㅂ,ㅇ）於：「${obj}」`
              );
            }
          }
        }
        for (const item of LIAISON_BLACKLIST) {
          if (obj.includes(item.bad)) {
            addError(
              scopeId,
              currentPath,
              '標準發音法／辭典違規',
              `錯標「${item.bad}」（應為「${item.right}」，${item.reason}）於：「${obj}」`
            );
          }
        }
      }

      if (
        /(?:^|\.)(?:zh|tip|keywordTip|listenTip|feedback|explanation|subtitle|label|meaning|stepHint|baseZh|zhPrompt|hintText|explain|ruleWhy)$/.test(
          currentPath
        ) ||
        currentPath.includes('.plainRules[')
      ) {
        for (const term of UNTRANSLATED_ZH_TERMS) {
          if (obj.includes(term)) {
            addError(scopeId, currentPath, '禁止未翻譯韓語術語', `中文說明包含「${term}」於：「${obj}」`);
          }
        }
      }

      if (currentPath.includes('grammarPoints') && obj.includes('(이)에요')) {
        addError(
          scopeId,
          currentPath,
          '文法公式錯誤',
          `誤寫「(이)에요」：無收尾音名詞接「예요」，應標為「이에요/예요」於：「${obj}」`
        );
      }

      if (obj.trim() === '') {
        addError(scopeId, currentPath, '空字串', '欄位不可為空字串');
      }
      return;
    }

    if (Array.isArray(obj)) {
      obj.forEach((item, idx) => scanStrings(item, `${currentPath}[${idx}]`, scopeId));
      return;
    }

    if (obj && typeof obj === 'object') {
      for (const [k, v] of Object.entries(obj)) {
        scanStrings(v, currentPath ? `${currentPath}.${k}` : k, scopeId);
      }
    }
  }

  // 檢查萬用保命句、預告卡片與半吊子造句演練
  scanStrings(survival, 'survival', 'universal');
  scanStrings(upcoming, 'upcoming', 'registry');
  if (builder) {
    scanStrings(builder, 'builder', 'builder');
  }

  const seenSceneIds = new Set();
  const globalIds = new Set();
  const recordId = (scopeId, id, loc) => {
    if (!id) addError(scopeId, loc, '缺少 ID', '項目必須有唯一 id');
    else if (globalIds.has(id)) addError(scopeId, loc, '重複 ID', `ID「${id}」重複`);
    else globalIds.add(id);
  };

  survival.forEach((s, i) => recordId('universal', s.id, `survival[${i}]`));
  if (builder) {
    (builder.formulas || []).forEach((f, i) => {
      recordId('builder', f.id, `formulas[${i}]`);
      (f.samples || []).forEach((s, si) => recordId('builder', s.id, `formulas[${i}].samples[${si}]`));
    });
    (builder.drills || []).forEach((d, i) => {
      recordId('builder', d.id, `drills[${i}]`);
      if (!Array.isArray(d.answerChunks) || d.answerChunks.length < 2) {
        addError('builder', `drills[${i}].answerChunks`, '詞塊不足', '每題至少須有 2 個 answerChunks');
      }
      if (d.verbQuiz && (!Array.isArray(d.verbQuiz.options) || !d.verbQuiz.options.includes(d.verbQuiz.answer))) {
        addError('builder', `drills[${i}].verbQuiz`, '動詞題設定錯誤', 'verbQuiz.options 必須包含 answer');
      }
    });
  }

  for (const sc of scenes) {
    const sid = sc.id || 'unknown';
    if (seenSceneIds.has(sid)) {
      addError(sid, 'id', '重複場景 ID', `場景 ID「${sid}」重複`);
    }
    seenSceneIds.add(sid);

    scanStrings(sc, '', sid);

    if (!sc.curriculumMeta || typeof sc.curriculumMeta !== 'object') {
      addError(sid, 'curriculumMeta', '缺少課綱對齊欄位', '必須填寫 curriculumMeta.level 與 grammarPoints');
    } else {
      if (!sc.curriculumMeta.level || typeof sc.curriculumMeta.level !== 'string') {
        addError(sid, 'curriculumMeta.level', '缺少課綱級數', '必須指定對齊課綱級數');
      }
      if (!Array.isArray(sc.curriculumMeta.grammarPoints) || sc.curriculumMeta.grammarPoints.length < 3) {
        addError(sid, 'curriculumMeta.grammarPoints', '文法點不足', '至少須列出 3 個對齊教材核心文法點');
      }
    }

    if (!Array.isArray(sc.listen) || sc.listen.length < 3) {
      addError(sid, 'listen', '聽力項目不足', 'Step 1 listen 至少須有 3 句');
    } else {
      stats.listen += sc.listen.length;
      sc.listen.forEach((l, i) => recordId(sid, l.id, `listen[${i}]`));
    }

    if (!sc.speak || !Array.isArray(sc.speak.core) || sc.speak.core.length < 4) {
      addError(sid, 'speak.core', '必備句型不足', 'Step 2 speak.core 至少須有 4 句');
    } else {
      stats.speak += sc.speak.core.length + (Array.isArray(sc.speak.advanced) ? sc.speak.advanced.length : 0);
      [...sc.speak.core, ...(sc.speak.advanced || [])].forEach((s, i) => {
        recordId(sid, s.id, `speak[${i}]`);
        if (!Array.isArray(s.variants) || s.variants.length === 0) {
          addError(sid, `speak[${i}].variants`, '缺少句型變體', '至少須有 1 個 variant');
        }
      });
    }

    if (!Array.isArray(sc.dialogue) || sc.dialogue.length < 4) {
      addError(sid, 'dialogue', '對話回合不足', 'Step 3 dialogue 至少須有 4 回合');
    } else {
      stats.dialogue += sc.dialogue.length;
      const hasDone = sc.dialogue.some(
        turn => Array.isArray(turn.options) && turn.options.some(o => o.nextStep === 'done')
      );
      if (!hasDone) {
        addError(sid, 'dialogue', '缺少對話結尾', '至少須有一個回合具備 nextStep: "done" 的選項');
      }
    }

    if (!Array.isArray(sc.vocab) || sc.vocab.length < 2) {
      addError(sid, 'vocab', '單字分組不足', 'Step 4 vocab 至少須有 2 組');
    } else {
      sc.vocab.forEach(g => {
        stats.vocab += Array.isArray(g.items) ? g.items.length : 0;
      });
    }

    if (!Array.isArray(sc.drills) || sc.drills.length < 4) {
      addError(sid, 'drills', '聽力快刷題庫不足', 'drills 至少須有 4 題');
    } else {
      stats.drills += sc.drills.length;
      sc.drills.forEach((d, i) => {
        recordId(sid, d.id, `drills[${i}]`);
        const correctCount = Array.isArray(d.choices) ? d.choices.filter(c => c.correct === true).length : 0;
        if (correctCount !== 1) {
          addError(sid, `drills[${i}].choices`, '測驗答案數量錯誤', `每題須恰好有 1 個正確答案，目前為 ${correctCount}`);
        }
      });
    }
  }

  console.log('====================================================');
  console.log('🔍 K-Vibe Talk 教材對齊與嚴格校稿檢查報告');
  console.log(`📂 已掃描檔案：registry.js, ${sceneFiles.join(', ')}${hasBuilder ? ', builder_drills.js' : ''}`);
  console.log(
    `📊 資料統計：${stats.scenes} 個場景｜保命句 ${stats.survival} 句｜造句骨架 ${stats.builderFormulas} 組／演練 ${stats.builderDrills} 題｜聽力 ${stats.listen} 句｜口說 ${stats.speak} 組｜對話 ${stats.dialogue} 回合｜單字 ${stats.vocab} 個｜快刷 ${stats.drills} 題`
  );
  console.log('----------------------------------------------------');

  if (errors.length > 0) {
    console.error(`❌ 檢查未通過，共發現 ${errors.length} 處錯誤：\n`);
    errors.forEach((err, i) => console.error(`  ${i + 1}. ${err}`));
    console.error('\n⛔ 請依 QA_STANDARD.md 修正所有錯誤後再執行本腳本。');
    process.exit(1);
  }

  console.log('✅ ALL PASSED (0 errors) — 全數符合國立國語院發音／拼寫／課綱與繁體中文規範！');
  console.log('====================================================');
}

checkAll();
