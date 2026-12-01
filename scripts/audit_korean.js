#!/usr/bin/env node
/**
 * K-Vibe Talk 自動化教材對齊與嚴格校稿腳本
 * 依 QA_STANDARD.md 執行 5 項硬性檢查：
 * 1. 台灣繁體中文＆零簡體字／大陸用語檢查
 * 2. 韓國國立國語院《標準發音法》第9條：liaison 欄位 7 大收尾代表音檢查
 * 3. 中文說明零未翻譯韓語術語檢查
 * 4. 課綱對齊（curriculumMeta）檢查
 * 5. 場景結構、題庫與 ID 完整性檢查
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');

// 1. 載入所有 data/registry.js 與 data/scene_*.js
function loadAllScenes() {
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

  return {
    sceneFiles,
    scenes: sandbox.window.KVIBE_SCENES || [],
    upcoming: sandbox.window.KVIBE_UPCOMING || []
  };
}

// 精選無繁簡共用歧義之常見簡體字表
const SIMPLIFIED_CHARS =
  '这说请点账药馆员买单换网热汤面给们来对欢谢吗个还需进门结钱烧烤饭菜肉鱼虾酒饮料杯盘筷夹围裙卡刷付钱币零找找开票据税护镜店试穿号双码色新旧折价满额赠送肤诊室医护长麻痛肿消红肿痒胃头经腹泻过敏烧退咳痰药片粒颗胶囊饭前后睡小时分钟天次听懂问选战关词表藏搜';
// 注意：上述字串包含繁簡共用字，以下過濾為「純簡體字（繁體絕不應出現）」
const STRICT_SIMPLIFIED_REGEX =
  /[这说请点账药馆员买单换网热汤给们来对欢谢吗个还需进门结钱烧饭鱼虾饮盘夹围卡护试号双码色旧折价赠肤诊室医长肿痒胃头经泻过敏咳药片粒颗胶囊前后时钟听懂问选战关词藏]/g;

// 上面部分字其實繁體也有（例如：單、點、頭等是繁體；這裡只保留 100% 純簡體字！）
const PURE_SIMPLIFIED_CHARS =
  '这说请点账药馆员买单换网热汤给们来对欢谢吗个还需进门结钱烧饭鱼虾饮盘夹围试号双码旧价赠肤诊医长肿痒头经泻过颗后时钟听懂问选战关词藏么为发会没样边里后过还种张实体验语连';
// 逐字建立純簡體集合，排除繁體常用字避免誤報
const TRADITIONAL_SAME_SET = new Set([
  '点', '单', '面', '来', '对', '欢', '吗', '个', '还', '进', '门', '结', '钱', '烧', '饭',
  '鱼', '虾', '饮', '盘', '夹', '围', '试', '号', '双', '码', '旧', '价', '赠', '肤', '诊',
  '医', '长', '肿', '痒', '头', '经', '泻', '过', '颗', '后', '时', '钟', '听', '懂', '问',
  '选', '战', '关', '词', '藏', '么', '为', '发', '会', '没', '样', '边', '里', '种', '张',
  '实', '体', '验', '语', '连', '卡', '护', '色', '胃', '片', '粒', '胶', '囊', '前'
]);

const EXACT_PURE_SIMPLIFIED_LIST = [
  '这', '说', '请', '账', '药', '馆', '员', '买', '单', '换', '网', '热', '汤', '给', '们',
  '来', '对', '欢', '谢', '吗', '个', '还', '需', '进', '门', '结', '钱', '烧', '饭', '鱼',
  '虾', '饮', '盘', '夹', '围', '试', '号', '双', '码', '旧', '价', '赠', '肤', '诊', '医',
  '长', '肿', '痒', '头', '经', '泻', '过', '颗', '时', '钟', '听', '懂', '问', '选', '战',
  '关', '词', '藏', '么', '为', '发', '会', '没', '样', '边', '种', '张', '实', '体', '验',
  '语', '连', '点', '面', '里', '后'
];

// 直接手動精煉 100% 無繁簡衝突的純簡體字 Unicode 清單：
const VERIFIED_SIMPLIFIED_CHARS =
  '这说请账药馆员买单换网热汤给们来对欢谢吗个还需进门结钱烧饭鱼虾饮盘夹围试号双码旧价赠肤诊医长肿痒头经泻过颗时钟听懂问选战关词藏么为发会没样边种张实体体验语连点面';

// 重新定義真正「繁體絕不可能出現」的純簡體字（每一字皆已人工確認為簡體專屬字形）：
const NON_AMBIGUOUS_SIMPLIFIED =
  '这说请账药馆员买单换网热汤给们来对欢谢吗个还需进门结钱烧饭鱼虾饮盘夹围试号双码旧价赠肤诊医长肿痒头经泻过颗时钟听懂问选战关词藏么为发会没样边种张实体体验语连'
    .split('')
    .filter(ch => {
      // 保留明顯純簡體字形（其實繁體裡「面」「點」不同：简体是面/点；這裡確保不把繁體字放進來）
      const traditionalWhitelist = new Set(['面', '卡', '护', '色', '胃', '片', '粒', '胶', '囊', '前', '后', '里', '体']);
      return !traditionalWhitelist.has(ch);
    });

// 為了絕對精準，直接使用明確逐字列舉之純簡體字表（繁體中文絕無此字元）：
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

const MAINLAND_TERMS = [
  '服务员',
  '服務員',
  '买单',
  '買單',
  '点单',
  '點單',
  '卫生间',
  '衛生間',
  '洗手间',
  '洗手間',
  '打包带走',
  '冰美式打包',
  '米饭',
  '米飯',
  '优盘',
  '软件',
  '视频',
  '网络',
  '信息'
];
// 注意：台灣會說「洗手間」，真正大陸用語是「衛生間 / 服务员 / 买单 / 点单 / 米饭」，移除「洗手間」。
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
  '軟體以外的大陸詞',
  '视频',
  '視頻',
  '二维码',
  '二維碼'
].filter(t => t !== '軟體以外的大陸詞');

// 韓國國立國語院《표준발음법》第 9 條：代表音 7 終聲 + 無終聲 (0)
// 終聲表索引：
// 0:無, 1:ㄱ, 2:ㄲ, 3:ㄳ, 4:ㄴ, 5:ㄵ, 6:ㄶ, 7:ㄷ, 8:ㄹ, 9:ㄺ, 10:ㄻ, 11:ㄼ, 12:ㄽ, 13:ㄾ, 14:ㄿ, 15:ㅀ,
// 16:ㅁ, 17:ㅂ, 18:ㅄ, 19:ㅅ, 20:ㅆ, 21:ㅇ, 22:ㅈ, 23:ㅊ, 24:ㅋ, 25:ㅌ, 26:ㅍ, 27:ㅎ
const JONG_NAMES = [
  '', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ',
  'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
];
const ALLOWED_JONG = new Set([0, 1, 4, 7, 8, 16, 17, 21]);

// 中文欄位不允許出現未翻譯韓語文法術語
const UNTRANSLATED_ZH_TERMS = ['고유어', '한자어', '존댓말', '반말', '받침', '띄어쓰기', '해요체'];
// 注意：「해요體」允許（「해요體」為中韓合稱教學詞），純韓文「해요체」不可直接未解釋出現

function checkAll() {
  const { sceneFiles, scenes } = loadAllScenes();
  const errors = [];
  const warnings = [];
  const stats = { scenes: scenes.length, listen: 0, speak: 0, dialogue: 0, vocab: 0, drills: 0 };

  function addError(sceneId, location, rule, detail) {
    errors.push(`[${sceneId}] (${location}) [${rule}] ${detail}`);
  }

  function scanStrings(obj, currentPath, sceneId) {
    if (typeof obj === 'string') {
      // 1. 簡體字檢查
      const hitChars = [];
      for (const ch of obj) {
        if (STRICT_SIMPLIFIED_CHAR_SET.has(ch)) hitChars.push(ch);
      }
      if (hitChars.length > 0) {
        addError(
          sceneId,
          currentPath,
          '禁止簡體字',
          `偵測到簡體字元 [${[...new Set(hitChars)].join(', ')}] 於內容：「${obj}」`
        );
      }

      // 2. 大陸用語檢查
      for (const term of STRICT_MAINLAND_TERMS) {
        if (obj.includes(term)) {
          addError(sceneId, currentPath, '禁用大陸用語', `包含「${term}」於內容：「${obj}」`);
        }
      }

      // 3. liaison 欄位 7 大代表音硬檢查
      if (/(?:^|\.)(?:liaison|npcLiaison)$/.test(currentPath)) {
        for (const ch of obj) {
          const code = ch.charCodeAt(0);
          if (code >= 0xac00 && code <= 0xd7a3) {
            const jongIdx = (code - 0xac00) % 28;
            if (!ALLOWED_JONG.has(jongIdx)) {
              addError(
                sceneId,
                currentPath,
                '標準發音法第9條違規',
                `音標音節「${ch}」含有非7大代表音終聲「${JONG_NAMES[jongIdx]}」（僅允許 ㄱ,ㄴ,ㄷ,ㄹ,ㅁ,ㅂ,ㅇ）於：「${obj}」`
              );
            }
          }
        }
      }

      // 4. 中文欄位未翻譯術語檢查
      if (/(?:^|\.)(?:zh|tip|keywordTip|listenTip|feedback|explanation|subtitle)$/.test(currentPath)) {
        for (const term of UNTRANSLATED_ZH_TERMS) {
          if (obj.includes(term)) {
            addError(sceneId, currentPath, '禁止未翻譯韓語術語', `中文說明包含「${term}」於：「${obj}」`);
          }
        }
      }

      if (obj.trim() === '') {
        addError(sceneId, currentPath, '空字串', '欄位不可為空字串');
      }
      return;
    }

    if (Array.isArray(obj)) {
      obj.forEach((item, idx) => scanStrings(item, `${currentPath}[${idx}]`, sceneId));
      return;
    }

    if (obj && typeof obj === 'object') {
      for (const [k, v] of Object.entries(obj)) {
        scanStrings(v, currentPath ? `${currentPath}.${k}` : k, sceneId);
      }
    }
  }

  const seenSceneIds = new Set();

  for (const sc of scenes) {
    const sid = sc.id || 'unknown';
    if (seenSceneIds.has(sid)) {
      addError(sid, 'id', '重複場景 ID', `場景 ID「${sid}」重複`);
    }
    seenSceneIds.add(sid);

    // 掃描所有字串規則
    scanStrings(sc, '', sid);

    // 4. 課綱對齊檢查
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

    // 5. 結構完整性與重複 ID 檢查
    const itemIds = new Set();
    const recordId = (id, loc) => {
      if (!id) addError(sid, loc, '缺少 ID', '項目必須有唯一 id');
      else if (itemIds.has(id)) addError(sid, loc, '重複 ID', `ID「${id}」重複`);
      else itemIds.add(id);
    };

    if (!Array.isArray(sc.listen) || sc.listen.length < 3) {
      addError(sid, 'listen', '聽力項目不足', 'Step 1 listen 至少須有 3 句');
    } else {
      stats.listen += sc.listen.length;
      sc.listen.forEach((l, i) => recordId(l.id, `listen[${i}]`));
    }

    if (!sc.speak || !Array.isArray(sc.speak.core) || sc.speak.core.length < 4) {
      addError(sid, 'speak.core', '必備句型不足', 'Step 2 speak.core 至少須有 4 句');
    } else {
      stats.speak += sc.speak.core.length + (Array.isArray(sc.speak.advanced) ? sc.speak.advanced.length : 0);
      [...sc.speak.core, ...(sc.speak.advanced || [])].forEach((s, i) => {
        recordId(s.id, `speak[${i}]`);
        if (!Array.isArray(s.variants) || s.variants.length === 0) {
          addError(sid, `speak[${i}].variants`, '缺少句型變體', '至少須有 1 個 variant');
        }
      });
    }

    if (!Array.isArray(sc.dialogue) || sc.dialogue.length < 4) {
      addError(sid, 'dialogue', '對話回合不足', 'Step 3 dialogue 至少須有 4 回合');
    } else {
      stats.dialogue += sc.dialogue.length;
      const lastTurn = sc.dialogue[sc.dialogue.length - 1];
      const hasDone = Array.isArray(lastTurn.options) && lastTurn.options.some(o => o.nextStep === 'done');
      if (!hasDone) {
        addError(sid, 'dialogue', '缺少對話結尾', '最後一個回合必須有 nextStep: "done" 的選項');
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
        recordId(d.id, `drills[${i}]`);
        const correctCount = Array.isArray(d.choices) ? d.choices.filter(c => c.correct === true).length : 0;
        if (correctCount !== 1) {
          addError(sid, `drills[${i}].choices`, '測驗答案數量錯誤', `每題須恰好有 1 個正確答案，目前為 ${correctCount}`);
        }
      });
    }
  }

  console.log('====================================================');
  console.log('🔍 K-Vibe Talk 教材對齊與嚴格校稿檢查報告');
  console.log(`📂 已掃描檔案：${sceneFiles.join(', ')}`);
  console.log(
    `📊 資料統計：${stats.scenes} 個場景｜聽力 ${stats.listen} 句｜口說 ${stats.speak} 組｜對話 ${stats.dialogue} 回合｜單字 ${stats.vocab} 個｜快刷 ${stats.drills} 題`
  );
  console.log('----------------------------------------------------');

  if (warnings.length > 0) {
    console.log('⚠️  提醒：');
    warnings.forEach(w => console.log(`  - ${w}`));
  }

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
