window.KVIBE_BUILDER = {
  title: '🧠 半吊子自救實戰演練',
  subtitle: '不用背 200 句！先搞懂 4 條核心骨架＋各場景 7～8 個必記單字，再用「蓋牌逼講」不看稿直接造句。',

  // 場景分組包（切換場景一次只看一個，不產生背單字海的壓力）
  scenePacks: [
    {
      id: 'bbq',
      icon: '🥩',
      name: '烤肉＆核心 4 骨架',
      badge: '必修地基・4 條打通 80%',
      intro: '先把這 4 條全韓國通用的造句骨架看懂，後面 6 個場景幾乎都是拿這 4 條直接換單字！',
      formulaIds: ['f_give', 'f_have', 'f_please', 'f_will'],
      miniVocab: [] // 核心 4 骨架本身已內建積木點選示範
    },
    {
      id: 'pharmacy',
      icon: '💊',
      name: '藥局買藥',
      badge: '沿用骨架 ①② ＋ 1 個小技巧',
      intro: '先用中文翻牌記熟下面 8 個症狀／買藥詞，馬上直接套進骨架造句！',
      formulaIds: ['f_hurt'],
      miniVocab: [
        { id: 'mv_ph_1', role: 'noun', zh: '頭', kr: '머리', liaison: '머리' },
        { id: 'mv_ph_2', role: 'noun', zh: '胃（胃部不適）', kr: '속', liaison: '속' },
        { id: 'mv_ph_3', role: 'noun', zh: '肚子', kr: '배', liaison: '배' },
        { id: 'mv_ph_4', role: 'noun', zh: '生理痛', kr: '생리통', liaison: '생니통' },
        { id: 'mv_ph_5', role: 'noun', zh: '感冒藥', kr: '감기약', liaison: '감기약' },
        { id: 'mv_ph_6', role: 'noun', zh: '止痛藥', kr: '진통제', liaison: '진통제' },
        { id: 'mv_ph_7', role: 'noun', zh: '胃藥（助消化）', kr: '소화제', liaison: '소화제' },
        { id: 'mv_ph_8', role: 'noun', zh: '不嗜睡的藥', kr: '안 졸린 약', liaison: '안 졸린 약' }
      ]
    },
    {
      id: 'cafe',
      icon: '☕',
      name: '咖啡廳',
      badge: '沿用骨架 ①④ ＋ 1 個小技巧',
      intro: '美式、拿鐵英文直接點就好！這裡只學最常卡關的 7 個點餐客製詞。',
      formulaIds: ['f_choice'],
      miniVocab: [
        { id: 'mv_cf_1', role: 'noun', zh: '冰的', kr: '아이스', liaison: '아이스' },
        { id: 'mv_cf_2', role: 'noun', zh: '熱的', kr: '따뜻한 거', liaison: '따뜨탄 거' },
        { id: 'mv_cf_3', role: 'noun', zh: '低咖啡因', kr: '디카페인', liaison: '디카페인' },
        { id: 'mv_cf_4', role: 'noun', zh: '燕麥奶', kr: '오트 밀크', liaison: '오트 밀크' },
        { id: 'mv_cf_5', role: 'noun', zh: '少冰', kr: '얼음 적게', liaison: '어름 적께' },
        { id: 'mv_cf_6', role: 'noun', zh: '加濃縮', kr: '샷 추가', liaison: '샫 추가' },
        { id: 'mv_cf_7', role: 'noun', zh: '外帶', kr: '테이크아웃', liaison: '테이크아욷' }
      ]
    },
    {
      id: 'soup',
      icon: '🍲',
      name: '湯飯＆醒酒湯',
      badge: '沿用骨架 ①③④ ＋ 1 個小技巧',
      intro: '韓國湯飯不放香菜！記這 7 個真正會跟阿姨喊出口的調味與加湯詞。',
      formulaIds: ['f_custom'],
      miniVocab: [
        { id: 'mv_sp_1', role: 'noun', zh: '辣醬（口語常聽 다대기）', kr: '양념장', liaison: '양념장' },
        { id: 'mv_sp_2', role: 'noun', zh: '蔥', kr: '파', liaison: '파' },
        { id: 'mv_sp_3', role: 'noun', zh: '紫蘇粉', kr: '들깨가루', liaison: '들깨까루' },
        { id: 'mv_sp_4', role: 'glue', zh: '分開', kr: '따로', liaison: '따로' },
        { id: 'mv_sp_5', role: 'noun', zh: '只要肉（不要內臟）', kr: '고기만', liaison: '고기만' },
        { id: 'mv_sp_6', role: 'noun', zh: '湯頭', kr: '국물', liaison: '궁물' },
        { id: 'mv_sp_7', role: 'noun', zh: '白飯（一碗）', kr: '공깃밥', liaison: '공기빱' }
      ]
    },
    {
      id: 'shopping',
      icon: '👗',
      name: '服飾＆鞋店',
      badge: '沿用骨架 ② ＋ 骨架 ③ 變形',
      intro: '只要把骨架 ③ 的「주세요」換成「도 돼요?」，馬上就能問試穿跟拍照！',
      formulaIds: ['f_may'],
      miniVocab: [
        { id: 'mv_sh_1', role: 'verb', zh: '試穿（衣服）', kr: '입어 보다', liaison: '이버 보다' },
        { id: 'mv_sh_2', role: 'verb', zh: '試穿（鞋子）', kr: '신어 보다', liaison: '시너 보다' },
        { id: 'mv_sh_3', role: 'noun', zh: '試衣間（탈의실）', kr: '피팅룸', liaison: '피팅룸' },
        { id: 'mv_sh_4', role: 'noun', zh: '別的顏色', kr: '다른 색', liaison: '다른 색' },
        { id: 'mv_sh_5', role: 'noun', zh: '大一號的', kr: '더 큰 거', liaison: '더 큰 거' },
        { id: 'mv_sh_6', role: 'noun', zh: '全新品（未拆封）', kr: '새 상품', liaison: '새 상품' },
        { id: 'mv_sh_7', role: 'noun', zh: '退稅', kr: '택스프리', liaison: '택쓰프리' }
      ]
    },
    {
      id: 'olive',
      icon: '🧴',
      name: 'Olive Young',
      badge: '沿用骨架 ②③ ＋ 1 個小技巧',
      intro: '不用背上千種商品韓文名！指著手機截圖，靠這 7 個掃貨詞問庫存、買一送一與退稅。',
      formulaIds: ['f_where'],
      miniVocab: [
        { id: 'mv_ol_1', role: 'noun', zh: '庫存', kr: '재고', liaison: '재고' },
        { id: 'mv_ol_2', role: 'glue', zh: '哪裡', kr: '어디', liaison: '어디' },
        { id: 'mv_ol_3', role: 'noun', zh: '買一送一（1+1）', kr: '원 플러스 원', liaison: '원 플러스 원' },
        { id: 'mv_ol_4', role: 'noun', zh: '混搭（可混搭嗎）', kr: '교차', liaison: '교차' },
        { id: 'mv_ol_5', role: 'noun', zh: '最熱賣的款', kr: '인기 많은 거', liaison: '인기 마는 거' },
        { id: 'mv_ol_6', role: 'noun', zh: '護照', kr: '여권', liaison: '여꿘' },
        { id: 'mv_ol_7', role: 'noun', zh: '現場退稅', kr: '택스프리', liaison: '택쓰프리' }
      ]
    },
    {
      id: 'clinic',
      icon: '👩‍⚕️',
      name: '江南皮膚科',
      badge: '沿用骨架 ②④ ＋ 實戰防禦句',
      intro: '進醫美診所不靠硬背長句，這 7 個詞幫你守住預算、麻藥敷厚、問清楚術後照護！',
      formulaIds: ['f_only'],
      miniVocab: [
        { id: 'mv_cl_1', role: 'noun', zh: '預約', kr: '예약', liaison: '예약' },
        { id: 'mv_cl_2', role: 'noun', zh: '預算', kr: '예산', liaison: '예산' },
        { id: 'mv_cl_3', role: 'noun', zh: '只做這個', kr: '이것만', liaison: '이건만' },
        { id: 'mv_cl_4', role: 'noun', zh: '麻藥膏', kr: '마취크림', liaison: '마취크림' },
        { id: 'mv_cl_5', role: 'verb', zh: '厚厚地', kr: '두껍게', liaison: '두껍께' },
        { id: 'mv_cl_6', role: 'noun', zh: '腫脹／消腫', kr: '부기', liaison: '부기' },
        { id: 'mv_cl_7', role: 'noun', zh: '化妝', kr: '화장', liaison: '화장' }
      ]
    }
  ],

  formulas: [
    // ==================== 🥩 烤肉＆通用：核心 4 大萬用骨架 ====================
    {
      id: 'f_give',
      packId: 'bbq',
      badge: '核心骨架 ①・萬能要東西',
      patternTitle: '🟦 [東西] + 주세요',
      meaning: '請給我…（點餐、拿用品、續小菜 1 條打通）',
      formulaParts: [
        { role: 'noun', label: '🟦 東西／數量', example: '물 / 상추랑 마늘' },
        { role: 'glue', label: '🟩 萬用尾句', example: '좀 (더) 주세요' }
      ],
      plainRules: [
        '名詞完全不用變形，直接貼「주세요」就能講。想語氣更柔和就在「주세요」前面加「좀（稍微）」。',
        '要點兩樣東西講「A 和 B」時，看 A 最後一個字有沒有收尾音：有收尾音接「이랑」（삼겹살이랑），沒有收尾音接「랑」（상추랑）。',
        '順帶記「是…」：有收尾音接「이에요」（두 명이에요），沒收尾音接「예요」（셀프예요）。'
      ],
      samples: [
        {
          id: 'f_give_s1',
          base: '물',
          baseZh: '水',
          stepHint: '名詞「물（水）」＋ 柔和語氣「좀」＋「주세요」',
          kr: '물 좀 주세요.',
          liaison: '물 좀 주세요.',
          zh: '請給我一點水。',
          chunks: [
            { role: 'noun', kr: '물', zh: '水' },
            { role: 'glue', kr: '좀 주세요', zh: '請給我一點' }
          ]
        },
        {
          id: 'f_give_s2',
          base: '앞치마',
          baseZh: '圍裙',
          stepHint: '名詞「앞치마（圍裙）」＋ 數量「하나（一個）」＋「주세요」',
          kr: '앞치마 하나 주세요.',
          liaison: '압치마 하나 주세요.',
          zh: '請給我一件圍裙。',
          chunks: [
            { role: 'noun', kr: '앞치마 하나', zh: '圍裙一件' },
            { role: 'glue', kr: '주세요', zh: '請給我' }
          ]
        },
        {
          id: 'f_give_s3',
          base: '삼겹살 + 목살',
          baseZh: '豬五花肉和豬頸肉',
          stepHint: '「살」有收尾音 ㄹ ➔ 必須接「이랑」再接下一個名詞',
          kr: '삼겹살이랑 목살 주세요.',
          liaison: '삼겹싸리랑 목쌀 주세요.',
          zh: '請給我豬五花肉和豬頸肉。',
          chunks: [
            { role: 'noun', kr: '삼겹살이랑 목살', zh: '五花肉和豬頸肉' },
            { role: 'glue', kr: '주세요', zh: '請給我' }
          ]
        },
        {
          id: 'f_give_s4',
          base: '상추 + 마늘',
          baseZh: '生菜和大蒜',
          stepHint: '「추」沒有收尾音 ➔ 直接貼「랑」，再加「더（更多）」',
          kr: '상추랑 마늘 더 주세요.',
          liaison: '상추랑 마늘 더 주세요.',
          zh: '請再多給我生菜和大蒜。',
          chunks: [
            { role: 'noun', kr: '상추랑 마늘', zh: '生菜和大蒜' },
            { role: 'glue', kr: '더 주세요', zh: '請再多給我' }
          ]
        }
      ]
    },
    {
      id: 'f_have',
      packId: 'bbq',
      badge: '核心骨架 ②・禮貌問有沒有',
      patternTitle: '혹시 🟦 [東西] + 있어요?',
      meaning: '請問有…嗎？（問菜單、物品、座位、尺寸萬用）',
      formulaParts: [
        { role: 'glue', label: '🟩 禮貌緩衝', example: '혹시（請問）' },
        { role: 'noun', label: '🟦 想問的東西', example: '가위 / 중국어 메뉴판' },
        { role: 'glue', label: '🟩 有嗎尾句', example: '있어요?' }
      ],
      plainRules: [
        '想問店員有沒有某樣東西，名詞完全不用變形，直接夾在「혹시 … 있어요?」中間就行。',
        '口語上刻意省略主格助詞（이/가）最自然，也能避免想「要接 이 還是 가」卡住 5 秒！'
      ],
      samples: [
        {
          id: 'f_have_s1',
          base: '가위',
          baseZh: '剪刀',
          stepHint: '直接放進骨架：혹시 + 가위 + 있어요?',
          kr: '혹시 가위 있어요?',
          liaison: '혹씨 가위 이써요?',
          zh: '請問有剪刀嗎？',
          chunks: [
            { role: 'glue', kr: '혹시', zh: '請問' },
            { role: 'noun', kr: '가위', zh: '剪刀' },
            { role: 'glue', kr: '있어요?', zh: '有嗎？' }
          ]
        },
        {
          id: 'f_have_s2',
          base: '물티슈',
          baseZh: '濕紙巾',
          stepHint: '直接放進骨架：혹시 + 물티슈 + 있어요?',
          kr: '혹시 물티슈 있어요?',
          liaison: '혹씨 물티슈 이써요?',
          zh: '請問有濕紙巾嗎？',
          chunks: [
            { role: 'glue', kr: '혹시', zh: '請問' },
            { role: 'noun', kr: '물티슈', zh: '濕紙巾' },
            { role: 'glue', kr: '있어요?', zh: '有嗎？' }
          ]
        },
        {
          id: 'f_have_s3',
          base: '중국어 메뉴판',
          baseZh: '中文菜單',
          stepHint: '整組名詞放進中間：혹시 + 중국어 메뉴판 + 있어요?',
          kr: '혹시 중국어 메뉴판 있어요?',
          liaison: '혹씨 중구거 메뉴판 이써요?',
          zh: '請問有中文菜單嗎？',
          chunks: [
            { role: 'glue', kr: '혹시', zh: '請問' },
            { role: 'noun', kr: '중국어 메뉴판', zh: '中文菜單' },
            { role: 'glue', kr: '있어요?', zh: '有嗎？' }
          ]
        },
        {
          id: 'f_have_s4',
          base: '새 상품',
          baseZh: '全新品（未拆封）',
          stepHint: '逛 Olive Young 或服飾店超好用：새 상품（新商品）',
          kr: '혹시 새 상품 있어요?',
          liaison: '혹씨 새 상품 이써요?',
          zh: '請問有全新的商品嗎？',
          chunks: [
            { role: 'glue', kr: '혹시', zh: '請問' },
            { role: 'noun', kr: '새 상품', zh: '全新商品' },
            { role: 'glue', kr: '있어요?', zh: '有嗎？' }
          ]
        }
      ]
    },
    {
      id: 'f_please',
      packId: 'bbq',
      badge: '核心骨架 ③・請店員幫我做',
      patternTitle: '🟧 [動作] + 아/어 주세요',
      meaning: '請幫我…（換烤網、炒飯、分開結、拍照、打包一招搞定）',
      formulaParts: [
        { role: 'noun', label: '🟦 對象（選填）', example: '불판 / 사진' },
        { role: 'verb', label: '🟧 動作變形', example: '갈아 / 볶아 / 찍어' },
        { role: 'glue', label: '🟩 請幫我尾句', example: '주세요' }
      ],
      plainRules: [
        '拔掉動詞原形的「-다」後，只看最後一個字的母音：① 看到 ㅏ 或 ㅗ ➔ 加 아（갈다 ➔ 갈아、볶다 ➔ 볶아）。',
        '② 看到「-하다」動詞 ➔ 直接變成 해（계산하다 ➔ 계산해、포장하다 ➔ 포장해）。',
        '③ 其他母音全部 ➔ 加 어（찍다 ➔ 찍어）。烤肉 1 顆星特例：굽다（烤）遇母音軟化成「구워 주세요」。'
      ],
      samples: [
        {
          id: 'f_please_s1',
          base: '갈다（換）',
          baseZh: '換烤網',
          stepHint: '拔掉 -다 剩「갈」，母音是 ㅏ ➔ 變「갈아」＋ 주세요',
          kr: '불판 좀 갈아 주세요.',
          liaison: '불판 좀 가라 주세요.',
          zh: '請幫我換一下烤網。',
          chunks: [
            { role: 'noun', kr: '불판 좀', zh: '烤網稍微' },
            { role: 'verb', kr: '갈아', zh: '換' },
            { role: 'glue', kr: '주세요', zh: '請幫我' }
          ]
        },
        {
          id: 'f_please_s2',
          base: '볶다（炒）',
          baseZh: '炒炒飯',
          stepHint: '拔掉 -다 剩「볶」，母音是 ㅗ ➔ 變「볶아」＋ 주세요',
          kr: '볶음밥 볶아 주세요.',
          liaison: '보끔밥 보까 주세요.',
          zh: '請幫我炒炒飯。',
          chunks: [
            { role: 'noun', kr: '볶음밥', zh: '炒飯' },
            { role: 'verb', kr: '볶아', zh: '炒' },
            { role: 'glue', kr: '주세요', zh: '請幫我' }
          ]
        },
        {
          id: 'f_please_s3',
          base: '계산하다（結帳）',
          baseZh: '分開結帳',
          stepHint: '「-하다」動詞直接把 하다 變 해 ➔ 계산해 주세요',
          kr: '따로 계산해 주세요.',
          liaison: '따로 계산해 주세요.',
          zh: '請幫我們分開結帳。',
          chunks: [
            { role: 'noun', kr: '따로', zh: '分開' },
            { role: 'verb', kr: '계산해', zh: '結帳' },
            { role: 'glue', kr: '주세요', zh: '請幫我' }
          ]
        },
        {
          id: 'f_please_s4',
          base: '굽다（烤・★特例）',
          baseZh: '幫忙烤肉',
          stepHint: '★不規則特例：「굽다」的 ㅂ 遇到母音軟化成 ㅜ ➔ 구워 주세요',
          kr: '맛있게 구워 주세요.',
          liaison: '마싣께 구워 주세요.',
          zh: '請幫我們烤得好吃一點。',
          chunks: [
            { role: 'noun', kr: '맛있게', zh: '美味地' },
            { role: 'verb', kr: '구워', zh: '烤' },
            { role: 'glue', kr: '주세요', zh: '請幫我' }
          ]
        },
        {
          id: 'f_please_s5',
          base: '찍다（拍）',
          baseZh: '幫忙拍照',
          stepHint: '拔掉 -다 剩「찍」，母音是 ㅣ（非 ㅏ/ㅗ）➔ 變「찍어」＋ 주세요',
          kr: '사진 좀 찍어 주세요.',
          liaison: '사진 좀 찌거 주세요.',
          zh: '請幫我拍一下照。',
          chunks: [
            { role: 'noun', kr: '사진 좀', zh: '照片稍微' },
            { role: 'verb', kr: '찍어', zh: '拍' },
            { role: 'glue', kr: '주세요', zh: '請幫我' }
          ]
        }
      ]
    },
    {
      id: 'f_will',
      packId: 'bbq',
      badge: '核心骨架 ④・主動說我要',
      patternTitle: '🟧 [動作] + (으)ㄹ게요',
      meaning: '我要／我來…（宣告自己要結帳、加點、內用、自己帶走）',
      formulaParts: [
        { role: 'noun', label: '🟦 補充（選填）', example: '카드로 / 여기서' },
        { role: 'verb', label: '🟧 動作詞幹', example: '계산하 / 먹' },
        { role: 'glue', label: '🟩 我要尾句', example: 'ㄹ게요 / 을게요' }
      ],
      plainRules: [
        '拔掉「-다」後，只看最後一個字有沒有收尾音：① 沒有收尾音（或收尾音本身就是 ㄹ）：直接貼「ㄹ게요」（已有 ㄹ 直接貼 게요）。例：계산하다 ➔ 계산할게요。',
        '② 有其他收尾音：多加一個緩衝字「을게요」。例：먹다 ➔ 먹을게요。',
        '發音 1 秒記住：雖然寫作「ㄹ게요」，但韓國人嘴巴一律硬音唸成「[ㄹ께요]」（例：계산할께요、먹을께요）！'
      ],
      samples: [
        {
          id: 'f_will_s1',
          base: '계산하다（結帳）',
          baseZh: '我要刷卡結帳',
          stepHint: '拔掉 -다 剩「하（無收尾音）」➔ 直接貼 ㄹ게요，唸 [할께요]',
          kr: '카드로 계산할게요.',
          liaison: '카드로 계산할께요.',
          zh: '我要用刷卡結帳。',
          chunks: [
            { role: 'noun', kr: '카드로', zh: '用刷卡' },
            { role: 'verb', kr: '계산할', zh: '要結帳' },
            { role: 'glue', kr: '게요', zh: '我要（告知）' }
          ]
        },
        {
          id: 'f_will_s2',
          base: '추가하다（加點）',
          baseZh: '我要加點炒飯',
          stepHint: '「하」無收尾音 ➔ 直接貼 ㄹ게요（추가할게요）',
          kr: '볶음밥 1인분 추가할게요.',
          liaison: '보끔밥 이린분 추가할께요.',
          zh: '我要加點一份炒飯。',
          chunks: [
            { role: 'noun', kr: '볶음밥 1인분', zh: '炒飯 1 份' },
            { role: 'verb', kr: '추가할', zh: '要加點' },
            { role: 'glue', kr: '게요', zh: '我要（告知）' }
          ]
        },
        {
          id: 'f_will_s3',
          base: '가져가다（帶走）',
          baseZh: '我自己帶走',
          stepHint: '「가」無收尾音 ➔ 直接貼 ㄹ게요（가져갈게요）',
          kr: '제가 그냥 가져갈게요.',
          liaison: '제가 그냥 가져갈께요.',
          zh: '我自己直接帶走就好。',
          chunks: [
            { role: 'noun', kr: '제가 그냥', zh: '我自己直接' },
            { role: 'verb', kr: '가져갈', zh: '要拿走' },
            { role: 'glue', kr: '게요', zh: '我要（告知）' }
          ]
        },
        {
          id: 'f_will_s4',
          base: '먹다（吃）',
          baseZh: '我要在這裡吃',
          stepHint: '「먹」有收尾音 ㄱ ➔ 須加緩衝字「을게요」➔ 먹을게요',
          kr: '여기서 먹을게요.',
          liaison: '여기서 머글께요.',
          zh: '我要在這裡吃（內用）。',
          chunks: [
            { role: 'noun', kr: '여기서', zh: '在這裡' },
            { role: 'verb', kr: '먹을', zh: '要吃' },
            { role: 'glue', kr: '게요', zh: '我要（告知）' }
          ]
        }
      ]
    },

    // ==================== 💊 藥局買藥 ====================
    {
      id: 'f_hurt',
      packId: 'pharmacy',
      badge: '藥局小技巧・形容哪裡痛',
      patternTitle: '🟦 [部位] + 이/가 아파요',
      meaning: '…痛／不舒服（講完症狀再用骨架 ①「진통제 주세요」買藥）',
      formulaParts: [
        { role: 'noun', label: '🟦 身體部位', example: '속 / 머리 / 배' },
        { role: 'glue', label: '🟩 助詞＋痛', example: '이/가 아파요' }
      ],
      plainRules: [
        '看部位最後一個字有沒有收尾音：有收尾音接「이」（속이 아파요 胃痛），沒有收尾音接「가」（머리가 아파요 頭痛、배가 아파요 肚子痛）。',
        '區分超重要：「속이 아파요」是胃／上腹部悶痛不適（火燒心也可用 속이 쓰려요）；「배가 아파요」則是整個肚子痛或拉肚子。',
        '想買不嗜睡的藥可直接說「안 졸린 약 있어요?」（比書面說法好講又 100% 自然），領藥時常聽到藥師說「하루 세 번, 식후에 드세요（一天三次，飯後吃）」。'
      ],
      samples: [
        {
          id: 'f_hurt_s1',
          base: '속',
          baseZh: '胃（胃部不適）',
          stepHint: '「속」有收尾音 ㄱ ➔ 接「이」：속이 아파요',
          kr: '속이 아파요.',
          liaison: '소기 아파요.',
          zh: '我胃痛（胃不太舒服）。',
          chunks: [
            { role: 'noun', kr: '속이', zh: '胃（有收尾音接 이）' },
            { role: 'glue', kr: '아파요', zh: '痛／不舒服' }
          ]
        },
        {
          id: 'f_hurt_s2',
          base: '머리',
          baseZh: '頭',
          stepHint: '「리」沒有收尾音 ➔ 接「가」：머리가 아파요',
          kr: '머리가 아파요.',
          liaison: '머리가 아파요.',
          zh: '我頭痛。',
          chunks: [
            { role: 'noun', kr: '머리가', zh: '頭（無收尾音接 가）' },
            { role: 'glue', kr: '아파요', zh: '痛' }
          ]
        },
        {
          id: 'f_hurt_s3',
          base: '생리통',
          baseZh: '生理痛',
          stepHint: '「통」有收尾音 ㅇ ➔ 接「이」＋「심해요（很嚴重）」；注意「생리통」唸 [생니통]！',
          kr: '생리통이 심해요.',
          liaison: '생니통이 심해요.',
          zh: '我生理痛很嚴重。',
          chunks: [
            { role: 'noun', kr: '생리통이', zh: '生理痛（接 이）' },
            { role: 'glue', kr: '심해요', zh: '很嚴重' }
          ]
        },
        {
          id: 'f_hurt_s4',
          base: '안 졸린 약',
          baseZh: '不嗜睡的藥',
          stepHint: '接回核心骨架 ②：안 졸린 + 감기약/진통제 + 있어요?',
          kr: '안 졸린 감기약 있어요?',
          liaison: '안 졸린 감기약 이써요?',
          zh: '請問有不會嗜睡的感冒藥嗎？',
          chunks: [
            { role: 'noun', kr: '안 졸린 감기약', zh: '不嗜睡的感冒藥' },
            { role: 'glue', kr: '있어요?', zh: '有嗎？' }
          ]
        }
      ]
    },

    // ==================== ☕ 咖啡廳 ====================
    {
      id: 'f_choice',
      packId: 'cafe',
      badge: '咖啡廳小技巧・挑冰熱／換奶／外帶',
      patternTitle: '🟦 [選項] + (으)로 주세요',
      meaning: '我要冰的／熱的／換成燕麥奶／外帶…',
      formulaParts: [
        { role: 'noun', label: '🟦 溫度或選項', example: '아이스 / 오트 밀크' },
        { role: 'glue', label: '🟩 選擇＋給我', example: '로 / 으로 주세요' }
      ],
      plainRules: [
        '看選項最後一個字有沒有收尾音：沒有收尾音（或收尾音本身就是 ㄹ）➔ 直接接「로」（아이스로、오트 밀크로）；有其他收尾音 ➔ 加「으로」（디카페인으로、테이크아웃으로）。',
        '「따뜻한 거（熱的）」後面加「로」時，口語會多一個 ㄹ 變成「따뜻한 걸로 주세요」（標準縮略，韓國咖啡廳 99% 這樣講！）。',
        '外帶單杯飲品最常用「테이크아웃으로 할게요」（或「가지고 갈게요」）。'
      ],
      samples: [
        {
          id: 'f_choice_s1',
          base: '아이스',
          baseZh: '冰的',
          stepHint: '「스」無收尾音 ➔ 直接貼「로」：아이스로 주세요',
          kr: '아이스로 주세요.',
          liaison: '아이스로 주세요.',
          zh: '請給我冰的。',
          chunks: [
            { role: 'noun', kr: '아이스', zh: '冰的' },
            { role: 'glue', kr: '로 주세요', zh: '請給我（這個選項）' }
          ]
        },
        {
          id: 'f_choice_s2',
          base: '따뜻한 거',
          baseZh: '熱的',
          stepHint: '「따뜻한 거」＋「로」➔ 口語標準縮略變成「따뜻한 걸로 주세요」',
          kr: '따뜻한 걸로 주세요.',
          liaison: '따뜨탄 걸로 주세요.',
          zh: '請給我熱的。',
          chunks: [
            { role: 'noun', kr: '따뜻한', zh: '溫暖／熱的' },
            { role: 'glue', kr: '걸로 주세요', zh: '請給我這個選項' }
          ]
        },
        {
          id: 'f_choice_s3',
          base: '오트 밀크',
          baseZh: '燕麥奶',
          stepHint: '「크」無收尾音 ➔ 直接接「로」＋ 動詞「바꿔 주세요（請幫我換成）」',
          kr: '오트 밀크로 바꿔 주세요.',
          liaison: '오트 밀크로 바꿔 주세요.',
          zh: '請幫我換成燕麥奶。',
          chunks: [
            { role: 'noun', kr: '오트 밀크로', zh: '換成燕麥奶' },
            { role: 'verb', kr: '바꿔', zh: '換' },
            { role: 'glue', kr: '주세요', zh: '請幫我' }
          ]
        },
        {
          id: 'f_choice_s4',
          base: '디카페인',
          baseZh: '低咖啡因',
          stepHint: '「인」有收尾音 ㄴ ➔ 必須加緩衝字「으로」➔ 디카페인으로 [디카페이느로]',
          kr: '디카페인으로 주세요.',
          liaison: '디카페이느로 주세요.',
          zh: '請給我低咖啡因的。',
          chunks: [
            { role: 'noun', kr: '디카페인', zh: '低咖啡因' },
            { role: 'glue', kr: '으로 주세요', zh: '（有收尾音接 으로）給我' }
          ]
        }
      ]
    },

    // ==================== 🍲 湯飯＆醒酒湯 ====================
    {
      id: 'f_custom',
      packId: 'soup',
      badge: '湯飯店小技巧・去配料／分開放',
      patternTitle: '🟦 [配料] + 빼 주세요 / 따로 주세요',
      meaning: '請不要放…（去掉）／請分開給我…',
      formulaParts: [
        { role: 'noun', label: '🟦 名詞配料', example: '양념장 / 파 / 들깨가루' },
        { role: 'glue', label: '🟩 去掉／分開', example: '빼 주세요 / 따로 주세요' }
      ],
      plainRules: [
        '名詞配料不用變形，直接貼「빼 주세요（去掉）」或「따로 주세요（分開給）」。',
        '注意避錯：「안 맵게（不要太辣）」不是名詞，不能接 빼 주세요（❌），必須回頭套用骨架 ③：「안 맵게 해 주세요」！',
        '辭典正寫提醒：辣醬標準詞寫作「양념장」，不過湯飯店現場阿姨口語常說「다대기」，聽到的時候知道是指辣醬就好！'
      ],
      samples: [
        {
          id: 'f_custom_s1',
          base: '양념장',
          baseZh: '辣醬',
          stepHint: '名詞「양념장（辣醬）」＋「따로 주세요（分開給）」',
          kr: '양념장 따로 주세요.',
          liaison: '양념장 따로 주세요.',
          zh: '請把辣醬分開給我。',
          chunks: [
            { role: 'noun', kr: '양념장', zh: '辣醬' },
            { role: 'glue', kr: '따로 주세요', zh: '請分開給' }
          ]
        },
        {
          id: 'f_custom_s2',
          base: '파 + 들깨가루',
          baseZh: '蔥和紫蘇粉',
          stepHint: '「파」無收尾音接「랑」➔ 接「빼 주세요（請去掉）」',
          kr: '파랑 들깨가루 빼 주세요.',
          liaison: '파랑 들깨까루 빼 주세요.',
          zh: '請不要放蔥和紫蘇粉。',
          chunks: [
            { role: 'noun', kr: '파랑 들깨가루', zh: '蔥和紫蘇粉' },
            { role: 'glue', kr: '빼 주세요', zh: '請去掉不加' }
          ]
        },
        {
          id: 'f_custom_s3',
          base: '고기만',
          baseZh: '只要肉（不要內臟）',
          stepHint: '「고기（肉）」加「만（只要…）」＋「안 맵게 해 주세요」套骨架 ③',
          kr: '고기만 주시고, 안 맵게 해 주세요.',
          liaison: '고기만 주시고, 안 맵께 해 주세요.',
          zh: '請只要肉（不要內臟），然後幫我做不辣。',
          chunks: [
            { role: 'noun', kr: '고기만 주시고,', zh: '只要肉並…' },
            { role: 'verb', kr: '안 맵게', zh: '不辣地' },
            { role: 'glue', kr: '해 주세요', zh: '請幫我做' }
          ]
        },
        {
          id: 'f_custom_s4',
          base: '국물 + 공깃밥',
          baseZh: '湯頭和白飯',
          stepHint: '沿用骨架 ①④：「국물 좀 더 주세요」＋「공깃밥 추가할게요」',
          kr: '국물 좀 더 주시고, 공깃밥 추가할게요.',
          liaison: '궁물 좀 더 주시고, 공기빱 추가할께요.',
          zh: '湯頭請再多給我一點，我要加點一碗白飯。',
          chunks: [
            { role: 'noun', kr: '국물 좀 더 주시고,', zh: '湯再多給一點並…' },
            { role: 'noun', kr: '공깃밥', zh: '白飯' },
            { role: 'glue', kr: '추가할게요', zh: '我要加點' }
          ]
        }
      ]
    },

    // ==================== 👗 服飾＆鞋店 ====================
    {
      id: 'f_may',
      packId: 'shopping',
      badge: '服飾店小技巧・禮貌問可不可以',
      patternTitle: '🟧 [動作] + 아/어도 돼요?',
      meaning: '我可以試穿／試穿鞋子／拍照嗎？（骨架 ③ 直接變形！）',
      formulaParts: [
        { role: 'noun', label: '🟦 對象（選填）', example: '이거 / 사진' },
        { role: 'verb', label: '🟧 動作變形', example: '입어 봐 / 신어 봐 / 찍어' },
        { role: 'glue', label: '🟩 可以嗎尾句', example: '도 돼요?' }
      ],
      plainRules: [
        '完全沿用核心骨架 ③ 的動詞變化規則，只是把最後面的「주세요」換成「도 돼요?（可以嗎？）」，立刻從請求別人幫忙變成「請問我可以自己…嗎？」。',
        '試穿「입어 보다」與試鞋「신어 보다」：詞尾「보」遇「아」必合體縮成「봐」➔「입어 봐도 돼요?」、「신어 봐도 돼요?」。'
      ],
      samples: [
        {
          id: 'f_may_s1',
          base: '입어 보다（試穿衣服）',
          baseZh: '可以試穿嗎',
          stepHint: '「보」＋「아」合體變「봐」➔ 입어 봐 + 도 돼요?',
          kr: '이거 입어 봐도 돼요?',
          liaison: '이거 이버 봐도 돼요?',
          zh: '請問這件可以試穿嗎？',
          chunks: [
            { role: 'noun', kr: '이거', zh: '這件' },
            { role: 'verb', kr: '입어 봐', zh: '試穿看看' },
            { role: 'glue', kr: '도 돼요?', zh: '可以嗎？' }
          ]
        },
        {
          id: 'f_may_s2',
          base: '신어 보다（試穿鞋子）',
          baseZh: '鞋子可以試穿嗎',
          stepHint: '鞋子動作要用「신다（穿鞋）」➔ 신어 봐 + 도 돼요?',
          kr: '이거 신어 봐도 돼요?',
          liaison: '이거 시너 봐도 돼요?',
          zh: '請問這雙鞋子可以試穿嗎？',
          chunks: [
            { role: 'noun', kr: '이거', zh: '這雙' },
            { role: 'verb', kr: '신어 봐', zh: '試穿（鞋）' },
            { role: 'glue', kr: '도 돼요?', zh: '可以嗎？' }
          ]
        },
        {
          id: 'f_may_s3',
          base: '다른 색',
          baseZh: '別的顏色',
          stepHint: '沿用核心骨架 ②：혹시 + 다른 색 + 있어요?',
          kr: '혹시 다른 색 있어요?',
          liaison: '혹씨 다른 색 이써요?',
          zh: '請問有別的顏色嗎？',
          chunks: [
            { role: 'glue', kr: '혹시', zh: '請問' },
            { role: 'noun', kr: '다른 색', zh: '別的顏色' },
            { role: 'glue', kr: '있어요?', zh: '有嗎？' }
          ]
        },
        {
          id: 'f_may_s4',
          base: '더 큰 거 / 새 상품',
          baseZh: '大一號的新品',
          stepHint: '「더 큰 거（大一號的）」與「새 상품（全新品）」可直接搭配骨架 ②',
          kr: '더 큰 새 상품 있어요? 택스프리 돼요?',
          liaison: '더 큰 새 상품 이써요? 택쓰프리 돼요?',
          zh: '請問有大一號的全新品嗎？可以退稅嗎？',
          chunks: [
            { role: 'noun', kr: '더 큰 새 상품', zh: '大一號全新品' },
            { role: 'glue', kr: '있어요? 택스프리 돼요?', zh: '有嗎？能退稅嗎？' }
          ]
        }
      ]
    },

    // ==================== 🧴 Olive Young ====================
    {
      id: 'f_where',
      packId: 'olive',
      badge: '藥妝掃貨小技巧・指圖問位置與優惠',
      patternTitle: '🟦 [這個] + 어디 있어요?',
      meaning: '這個在哪裡？／還有庫存嗎？／買一送一可混搭嗎？',
      formulaParts: [
        { role: 'noun', label: '🟦 指圖／關鍵詞', example: '이거 / 인기 많은 거' },
        { role: 'glue', label: '🟩 在哪／有嗎', example: '어디 있어요? / 돼요?' }
      ],
      plainRules: [
        '去藥妝店不用背商品韓文名！把手機截圖秀出來講「이거（這個）」，再貼「어디 있어요?（在哪）」、「재고 있어요?（還有庫存嗎）」立刻能問。',
        '結帳三步驟必記：「여권（護照）」唸「[여꿘]」、「택스프리（退稅）」唸「[택쓰프리]」；不用袋子直接講「필요 없어요 [피료 업써요]」。'
      ],
      samples: [
        {
          id: 'f_where_s1',
          base: '어디',
          baseZh: '在哪裡',
          stepHint: '指著截圖：혹시 + 이거 + 어디 있어요?',
          kr: '혹시 이거 어디 있어요?',
          liaison: '혹씨 이거 어디 이써요?',
          zh: '請問這個在哪裡？',
          chunks: [
            { role: 'glue', kr: '혹시', zh: '請問' },
            { role: 'noun', kr: '이거', zh: '這個' },
            { role: 'glue', kr: '어디 있어요?', zh: '在哪裡？' }
          ]
        },
        {
          id: 'f_where_s2',
          base: '재고',
          baseZh: '庫存',
          stepHint: '架上空了時套骨架 ②：혹시 이거 + 재고 있어요?',
          kr: '혹시 이거 재고 있어요?',
          liaison: '혹씨 이거 재고 이써요?',
          zh: '請問這個還有庫存嗎？',
          chunks: [
            { role: 'glue', kr: '혹시 이거', zh: '請問這個' },
            { role: 'noun', kr: '재고', zh: '庫存' },
            { role: 'glue', kr: '있어요?', zh: '有嗎？' }
          ]
        },
        {
          id: 'f_where_s3',
          base: '원 플러스 원 + 교차',
          baseZh: '買一送一可混搭嗎',
          stepHint: '確認買一送一能不能挑不同款：원 플러스 원 + 교차 돼요?',
          kr: '이거 원 플러스 원 교차 돼요?',
          liaison: '이거 원 플러스 원 교차 돼요?',
          zh: '請問這個買一送一可以混搭嗎？',
          chunks: [
            { role: 'noun', kr: '이거 원 플러스 원', zh: '這個 1+1' },
            { role: 'verb', kr: '교차', zh: '混搭' },
            { role: 'glue', kr: '돼요?', zh: '可以嗎？' }
          ]
        },
        {
          id: 'f_where_s4',
          base: '여권 + 택스프리',
          baseZh: '護照與退稅',
          stepHint: '「여권」唸 [여꿘]、「택스프리」唸 [택쓰프리]',
          kr: '여권 있어요. 택스프리 해 주세요.',
          liaison: '여꿘 이써요. 택쓰프리 해 주세요.',
          zh: '我有護照，請幫我退稅。',
          chunks: [
            { role: 'noun', kr: '여권 있어요.', zh: '我有護照。' },
            { role: 'noun', kr: '택스프리', zh: '退稅' },
            { role: 'glue', kr: '해 주세요.', zh: '請幫我辦' }
          ]
        }
      ]
    },

    // ==================== 👩‍⚕️ 江南皮膚科 ====================
    {
      id: 'f_only',
      packId: 'clinic',
      badge: '醫美防禦小技巧・守住預算與敷麻藥',
      patternTitle: '오늘은 🟦 [原本項目] + 만 할게요',
      meaning: '今天先只做…就好／麻藥膏請幫我塗厚一點',
      formulaParts: [
        { role: 'noun', label: '🟦 範圍限定', example: '예약한 거만 / 이것만' },
        { role: 'glue', label: '🟩 我要做尾句', example: '할게요' }
      ],
      plainRules: [
        '拒絕加購推銷最強萬用句：在想做的範圍後面加「만（只…）」再接骨架 ④「할게요」➔「오늘은 이것만 할게요」、「오늘은 예약한 거만 할게요」。',
        '塗麻藥膏「바르다（塗抹）」是 ★ 르 不規則特例（不是 *바러），直接記成「두껍게 발라 주세요（幫我塗厚一點）」；「두껍게」發硬音唸「[두껍께]」。'
      ],
      samples: [
        {
          id: 'f_only_s1',
          base: '예약',
          baseZh: '預約的項目',
          stepHint: '整塊記住：「예약한 거（預約的那個）」＋「만（只）」＋「할게요」',
          kr: '오늘은 예약한 거만 할게요.',
          liaison: '오늘은 예야칸 거만 할께요.',
          zh: '我今天先只做原本預約的項目就好。',
          chunks: [
            { role: 'noun', kr: '오늘은 예약한 거만', zh: '今天只做預約的' },
            { role: 'glue', kr: '할게요', zh: '我要（決定）' }
          ]
        },
        {
          id: 'f_only_s2',
          base: '이것만',
          baseZh: '只做這個',
          stepHint: '拒絕加購最短句：오늘은 이것만 할게요（이것만 唸 [이건만]）',
          kr: '오늘은 이것만 할게요.',
          liaison: '오늘은 이건만 할께요.',
          zh: '今天只做這個就好。',
          chunks: [
            { role: 'noun', kr: '오늘은 이것만', zh: '今天只做這個' },
            { role: 'glue', kr: '할게요', zh: '我要（決定）' }
          ]
        },
        {
          id: 'f_only_s3',
          base: '마취크림 + 두껍게',
          baseZh: '麻藥膏塗厚一點',
          stepHint: '★ 르 不規則特例：「바르다（塗）」變「발라 주세요」',
          kr: '마취크림 좀 두껍게 발라 주세요.',
          liaison: '마취크림 좀 두껍께 발라 주세요.',
          zh: '麻藥膏請幫我塗厚一點。',
          chunks: [
            { role: 'noun', kr: '마취크림 좀', zh: '麻藥膏稍微' },
            { role: 'verb', kr: '두껍게 발라', zh: '厚厚地塗' },
            { role: 'glue', kr: '주세요', zh: '請幫我' }
          ]
        },
        {
          id: 'f_only_s4',
          base: '부기 / 화장',
          baseZh: '消腫／可以化妝嗎',
          stepHint: '沿用「해도 돼요?（可以嗎）」：오늘 화장해도 돼요?',
          kr: '오늘 화장해도 돼요?',
          liaison: '오늘 화장해도 돼요?',
          zh: '請問今天可以化妝嗎？',
          chunks: [
            { role: 'noun', kr: '오늘', zh: '今天' },
            { role: 'verb', kr: '화장해', zh: '化妝' },
            { role: 'glue', kr: '도 돼요?', zh: '可以嗎？' }
          ]
        }
      ]
    }
  ],

  // 每日 5 題不看稿造句練習題庫（緊密綁定各場景的 7 個少量單字）
  drills: [
    // --- 🥩 烤肉＆通用：核心骨架 ①～④ ---
    {
      id: 'bd_give_1',
      packId: 'bbq',
      formulaId: 'f_give',
      sceneTag: '🥩 烤肉店熟句',
      zhPrompt: '請再多給我一點生菜和大蒜。',
      hintText: '生菜 상추（無收尾音）＋ 大蒜 마늘 ＋ 稍微更 좀 더',
      kr: '상추랑 마늘 좀 더 주세요.',
      liaison: '상추랑 마늘 좀 더 주세요.',
      answerChunks: ['상추랑', '마늘', '좀 더 주세요'],
      distractorChunks: ['상추이랑'],
      explain: '「추」沒有收尾音，所以「和」要接「랑（상추랑）」；後面直接接「좀 더 주세요」即可！'
    },
    {
      id: 'bd_give_2',
      packId: 'bbq',
      formulaId: 'f_give',
      sceneTag: '✨ 延伸：指菜單保命',
      zhPrompt: '（指著看不懂的菜單）這個請給我兩份。',
      hintText: '這個 이거 ＋ 兩份 2인분（漢字數字念 이인분）',
      kr: '이거 2인분 주세요.',
      liaison: '이거 이인분 주세요.',
      answerChunks: ['이거', '2인분', '주세요'],
      distractorChunks: ['두 명이에요'],
      explain: '菜單唸不出來時，直接用「이거（這個）＋ 份數 ＋ 주세요」就 100% 通！'
    },
    {
      id: 'bd_give_3',
      packId: 'bbq',
      formulaId: 'f_give',
      sceneTag: '✨ 延伸：逛街買東西',
      zhPrompt: '請給我一個購物袋。',
      hintText: '購物袋 봉투 ＋ 一個 하나',
      kr: '봉투 하나 주세요.',
      liaison: '봉투 하나 주세요.',
      answerChunks: ['봉투', '하나', '주세요'],
      distractorChunks: ['있어요?'],
      explain: '只要替換藍色的名詞「봉투（購物袋）」，跟點可樂「콜라 하나 주세요」是同一條公式！'
    },
    {
      id: 'bd_give_4',
      packId: 'bbq',
      formulaId: 'f_give',
      sceneTag: '✨ 延伸：咖啡廳點飲料',
      zhPrompt: '請給我可樂和一個杯子。',
      hintText: '可樂 콜라（無收尾音）＋ 杯子 컵 ＋ 一個 하나',
      kr: '콜라랑 컵 하나 주세요.',
      liaison: '콜라랑 컵 하나 주세요.',
      answerChunks: ['콜라랑', '컵 하나', '주세요'],
      distractorChunks: ['콜라이랑'],
      explain: '「콜라」最後一個字「라」沒有收尾音，所以接「랑（콜라랑）」！'
    },
    {
      id: 'bd_have_1',
      packId: 'bbq',
      formulaId: 'f_have',
      sceneTag: '🥩 烤肉店熟句',
      zhPrompt: '請問有剪刀嗎？',
      hintText: '請問 혹시 ＋ 剪刀 가위',
      kr: '혹시 가위 있어요?',
      liaison: '혹씨 가위 이써요?',
      answerChunks: ['혹시', '가위', '있어요?'],
      distractorChunks: ['주세요'],
      explain: '開頭放「혹시」，中間夾名詞「가위」，結尾放「있어요?」，輕鬆又有禮貌！'
    },
    {
      id: 'bd_have_2',
      packId: 'bbq',
      formulaId: 'f_have',
      sceneTag: '✨ 延伸：餐廳找菜單',
      zhPrompt: '請問有中文菜單嗎？',
      hintText: '請問 혹시 ＋ 中文菜單 중국어 메뉴판',
      kr: '혹시 중국어 메뉴판 있어요?',
      liaison: '혹씨 중구거 메뉴판 이써요?',
      answerChunks: ['혹시', '중국어 메뉴판', '있어요?'],
      distractorChunks: ['어디예요?'],
      explain: '同一個「혹시 … 있어요?」骨架，把剪刀換成「중국어 메뉴판」就變保命句！'
    },
    {
      id: 'bd_have_3',
      packId: 'bbq',
      formulaId: 'f_have',
      sceneTag: '✨ 延伸：咖啡廳找座位',
      zhPrompt: '請問有靠窗的座位嗎？',
      hintText: '靠窗座位 창가 자리',
      kr: '혹시 창가 자리 있어요?',
      liaison: '혹씨 창가 자리 이써요?',
      answerChunks: ['혹시', '창가 자리', '있어요?'],
      distractorChunks: ['갈아 주세요'],
      explain: '一字不用背！只換掉藍色名詞塊「창가 자리（靠窗位）」，馬上就多會問一種店！'
    },
    {
      id: 'bd_have_4',
      packId: 'bbq',
      formulaId: 'f_have',
      sceneTag: '✨ 延伸：服飾店問尺寸',
      zhPrompt: '請問有大一號的尺寸嗎？',
      hintText: '更大的尺寸 더 큰 사이즈',
      kr: '혹시 더 큰 사이즈 있어요?',
      liaison: '혹씨 더 큰 사이즈 이써요?',
      answerChunks: ['혹시', '더 큰 사이즈', '있어요?'],
      distractorChunks: ['할게요'],
      explain: '逛漢南洞或弘大服飾店試穿時，只要把這塊名詞丟進同一條骨架就通！'
    },
    {
      id: 'bd_please_1',
      packId: 'bbq',
      formulaId: 'f_please',
      sceneTag: '🥩 烤肉店熟句',
      zhPrompt: '請幫我換一下烤網。',
      hintText: '烤網 불판 ＋ 換 갈다',
      kr: '불판 좀 갈아 주세요.',
      liaison: '불판 좀 가라 주세요.',
      answerChunks: ['불판 좀', '갈아', '주세요'],
      distractorChunks: ['갈어'],
      verbQuiz: {
        base: '갈다（換）',
        options: ['갈아', '갈어', '갈해'],
        answer: '갈아',
        ruleWhy: '拔掉「-다」剩「갈」，母音是 ㅏ，所以加「아」➔ 갈아！'
      },
      explain: '「갈」含母音 ㅏ，接「아 주세요」變成「갈아 주세요」，連音唸「가라 주세요」！'
    },
    {
      id: 'bd_please_2',
      packId: 'bbq',
      formulaId: 'f_please',
      sceneTag: '🥩 烤肉店熟句',
      zhPrompt: '請幫我們分開結帳。',
      hintText: '分開 따로 ＋ 結帳 계산하다',
      kr: '따로 계산해 주세요.',
      liaison: '따로 계산해 주세요.',
      answerChunks: ['따로', '계산해', '주세요'],
      distractorChunks: ['계산할게요'],
      verbQuiz: {
        base: '계산하다（結帳）',
        options: ['계산해', '계산하아', '계산허'],
        answer: '계산해',
        ruleWhy: '只要是「-하다」動詞，一律直接變成「해」➔ 계산해！'
      },
      explain: '請求「店員幫我們」分開算，要接「해 주세요」；若是自己說我要去結帳才用「할게요」。'
    },
    {
      id: 'bd_please_3',
      packId: 'bbq',
      formulaId: 'f_please',
      sceneTag: '✨ 延伸：旅遊請路人幫忙',
      zhPrompt: '請幫我拍一下照。',
      hintText: '照片 사진 ＋ 拍 찍다',
      kr: '사진 좀 찍어 주세요.',
      liaison: '사진 좀 찌거 주세요.',
      answerChunks: ['사진 좀', '찍어', '주세요'],
      distractorChunks: ['찍아'],
      verbQuiz: {
        base: '찍다（拍）',
        options: ['찍어', '찍아', '찍해'],
        answer: '찍어',
        ruleWhy: '拔掉「-다」剩「찍」，母音是 ㅣ（不是 ㅏ/ㅗ），所以加「어」➔ 찍어！'
      },
      explain: '只要記住「찍어（拍）」，搭配同一條「좀 … 주세요」骨架，旅遊請韓國路人拍照超順！'
    },
    {
      id: 'bd_please_4',
      packId: 'bbq',
      formulaId: 'f_please',
      sceneTag: '✨ 延伸：吃不完外帶打包',
      zhPrompt: '請幫我打包。',
      hintText: '打包 포장하다（-하다 動詞）',
      kr: '포장 좀 해 주세요.',
      liaison: '포장 좀 해 주세요.',
      answerChunks: ['포장 좀', '해', '주세요'],
      distractorChunks: ['하아'],
      verbQuiz: {
        base: '포장하다（打包）',
        options: ['포장해', '포장하아', '포장하어'],
        answer: '포장해',
        ruleWhy: '「-하다」動詞一律變「해」，分開寫作「포장 좀 해 주세요」也很自然！'
      },
      explain: '「포장하다」變「해 주세요」，所有 -하다 動詞（預訂、加熱、確認）全部比照辦理！'
    },
    {
      id: 'bd_please_5',
      packId: 'bbq',
      formulaId: 'f_please',
      sceneTag: '🥩 烤肉店特例',
      zhPrompt: '請幫我們烤得好吃一點（굽다 不規則特例）。',
      hintText: '美味地 맛있게 ＋ 烤 굽다（★特例）',
      kr: '맛있게 구워 주세요.',
      liaison: '마싣께 구워 주세요.',
      answerChunks: ['맛있게', '구워', '주세요'],
      distractorChunks: ['굽어'],
      verbQuiz: {
        base: '굽다（烤・★特例）',
        options: ['구워', '굽어', '굽아'],
        answer: '구워',
        ruleWhy: '烤肉 1 顆星特例：「굽다」的 ㅂ 遇到母音會軟化成 ㅜ ➔ 구워！'
      },
      explain: '這句不用靠死背，「굽다 ➔ 구워」軟化成「구워 주세요」，跟店員說完對方超開心！'
    },
    {
      id: 'bd_will_1',
      packId: 'bbq',
      formulaId: 'f_will',
      sceneTag: '🥩 烤肉店熟句',
      zhPrompt: '我要用刷卡結帳。',
      hintText: '用刷卡 카드로 ＋ 結帳 계산하다',
      kr: '카드로 계산할게요.',
      liaison: '카드로 계산할께요.',
      answerChunks: ['카드로', '계산할', '게요'],
      distractorChunks: ['주세요'],
      verbQuiz: {
        base: '계산하다（結帳）',
        options: ['계산할게요', '계산하을게요', '계산해 주세요'],
        answer: '계산할게요',
        ruleWhy: '「하」沒有收尾音，直接貼「ㄹ게요」➔ 계산할게요（嘴巴唸 할께요）！'
      },
      explain: '主動跟店員說「我要用刷卡結帳」，自己做決定用「-(으)ㄹ게요」！'
    },
    {
      id: 'bd_will_2',
      packId: 'bbq',
      formulaId: 'f_will',
      sceneTag: '🥩 烤肉店熟句',
      zhPrompt: '我要加點一份炒飯。',
      hintText: '炒飯 1 份 볶음밥 1인분 ＋ 追加 추가하다',
      kr: '볶음밥 1인분 추가할게요.',
      liaison: '보끔밥 이린분 추가할께요.',
      answerChunks: ['볶음밥 1인분', '추가할', '게요'],
      distractorChunks: ['추가을게요'],
      verbQuiz: {
        base: '추가하다（追加）',
        options: ['추가할게요', '추가을게요', '추가해 주세요'],
        answer: '추가할게요',
        ruleWhy: '「하」沒有收尾音，直接貼「ㄹ게요」變成 추가할게요！'
      },
      explain: '「추가하다」一樣是沒有收尾音的 -하다 動詞，套進同一條規則就能直接造出「추가할게요」！'
    },
    {
      id: 'bd_will_3',
      packId: 'bbq',
      formulaId: 'f_will',
      sceneTag: '✨ 延伸：結帳不用袋子',
      zhPrompt: '我自己直接帶走就好。',
      hintText: '我自己直接 제가 그냥 ＋ 帶走 가져가다',
      kr: '제가 그냥 가져갈게요.',
      liaison: '제가 그냥 가져갈께요.',
      answerChunks: ['제가 그냥', '가져갈', '게요'],
      distractorChunks: ['가져가 주세요'],
      verbQuiz: {
        base: '가져가다（帶走）',
        options: ['가져갈게요', '가져가을게요', '가져가 주세요'],
        answer: '가져갈게요',
        ruleWhy: '「가」沒有收尾音，直接貼「ㄹ게요」➔ 가져갈게요！'
      },
      explain: '在 Olive Young 或便利商店店員問要不要袋子時，指著東西說這句超自然！'
    },
    {
      id: 'bd_will_4',
      packId: 'bbq',
      formulaId: 'f_will',
      sceneTag: '✨ 延伸：咖啡廳／小吃店內用',
      zhPrompt: '我要在這裡吃（內用）。',
      hintText: '在這裡 여기서 ＋ 吃 먹다（注意收尾音 ㄱ！）',
      kr: '여기서 먹을게요.',
      liaison: '여기서 머글께요.',
      answerChunks: ['여기서', '먹을', '게요'],
      distractorChunks: ['먹게요'],
      verbQuiz: {
        base: '먹다（吃）',
        options: ['먹을게요', '먹게요', '먹어 주세요'],
        answer: '먹을게요',
        ruleWhy: '「먹」有收尾音 ㄱ，接不了 ㄹ，必須加緩衝字「을게요」➔ 먹을게요！'
      },
      explain: '記住「有收尾音就加 을게요」，從此再也不會講錯「먹을게요 [머글께요]」！'
    },

    // --- 💊 藥局買藥（綁定 pharmacy 8 單字） ---
    {
      id: 'bd_pharm_1',
      packId: 'pharmacy',
      formulaId: 'f_hurt',
      sceneTag: '💊 藥局：胃部不適',
      zhPrompt: '我胃不太舒服（胃痛），請給我胃藥。',
      hintText: '胃 속（有收尾音 ㄱ）＋ 胃藥 소화제',
      kr: '속이 아파요. 소화제 주세요.',
      liaison: '소기 아파요. 소화제 주세요.',
      answerChunks: ['속이', '아파요.', '소화제 주세요'],
      distractorChunks: ['속가'],
      explain: '「속」有收尾音 ㄱ 所以接「이（속이 아파요）」，後面直接接「소화제 주세요（請給我胃藥）」！'
    },
    {
      id: 'bd_pharm_2',
      packId: 'pharmacy',
      formulaId: 'f_hurt',
      sceneTag: '💊 藥局：頭痛買不嗜睡藥',
      zhPrompt: '我頭痛，請給我不會嗜睡的止痛藥。',
      hintText: '頭 머리（無收尾音）＋ 不嗜睡的 안 졸린 ＋ 止痛藥 진통제',
      kr: '머리가 아파요. 안 졸린 진통제 주세요.',
      liaison: '머리가 아파요. 안 졸린 진통제 주세요.',
      answerChunks: ['머리가 아파요.', '안 졸린', '진통제 주세요'],
      distractorChunks: ['머리이 아파요.'],
      explain: '「머리」沒有收尾音接「가」；加上「안 졸린（不會嗜睡的）」就能避免白天吃完藥昏昏欲睡！'
    },
    {
      id: 'bd_pharm_3',
      packId: 'pharmacy',
      formulaId: 'f_hurt',
      sceneTag: '💊 藥局：生理痛',
      zhPrompt: '我生理痛很嚴重，請給我止痛藥。',
      hintText: '生理痛 생리통（有收尾音 ㅇ）＋ 很嚴重 심해요 ＋ 止痛藥 진통제',
      kr: '생리통이 심해요. 진통제 주세요.',
      liaison: '생니통이 심해요. 진통제 주세요.',
      answerChunks: ['생리통이', '심해요.', '진통제 주세요'],
      distractorChunks: ['생리통가'],
      explain: '「생리통」有收尾音 ㅇ 接「이」，而且唸的時候要鼻音化成「[생니통이]」！'
    },
    {
      id: 'bd_pharm_4',
      packId: 'pharmacy',
      formulaId: 'f_hurt',
      hintPattern: '혹시 🟦 [東西] + 있어요?（沿用核心骨架 ②）',
      sceneTag: '💊 藥局：不嗜睡感冒藥',
      zhPrompt: '請問有不會嗜睡的感冒藥嗎？',
      hintText: '請問 혹시 ＋ 不嗜睡的 안 졸린 ＋ 感冒藥 감기약',
      kr: '혹시 안 졸린 감기약 있어요?',
      liaison: '혹씨 안 졸린 감기약 이써요?',
      answerChunks: ['혹시', '안 졸린', '감기약 있어요?'],
      distractorChunks: ['진통제 주세요'],
      explain: '套回核心骨架 ②「혹시 … 있어요?」，問完藥師就會直接幫你挑白天也能吃的感冒藥！'
    },
    {
      id: 'bd_pharm_5',
      packId: 'pharmacy',
      formulaId: 'f_hurt',
      sceneTag: '💊 藥局：肚子痛',
      zhPrompt: '我肚子痛，請給我一點胃藥（助消化）。',
      hintText: '肚子 배（無收尾音）＋ 胃藥 소화제',
      kr: '배가 아파요. 소화제 좀 주세요.',
      liaison: '배가 아파요. 소화제 좀 주세요.',
      answerChunks: ['배가', '아파요.', '소화제 좀 주세요'],
      distractorChunks: ['배이'],
      explain: '「배」沒有收尾音，所以接「가（배가 아파요）」；吃壞肚子或脹氣時超實用！'
    },

    // --- ☕ 咖啡廳（綁定 cafe 7 單字） ---
    {
      id: 'bd_cafe_1',
      packId: 'cafe',
      formulaId: 'f_choice',
      sceneTag: '☕ 咖啡廳：選冰的／熱的',
      zhPrompt: '請給我熱的（這杯我要點熱飲）。',
      hintText: '熱的 따뜻한 거（口語加 로 會多一個 ㄹ！）',
      kr: '따뜻한 걸로 주세요.',
      liaison: '따뜨탄 걸로 주세요.',
      answerChunks: ['따뜻한', '걸로', '주세요'],
      distractorChunks: ['거으로'],
      explain: '「따뜻한 거」加「로」在韓國口語標準縮略成「따뜻한 걸로 주세요」！'
    },
    {
      id: 'bd_cafe_2',
      packId: 'cafe',
      formulaId: 'f_choice',
      sceneTag: '☕ 咖啡廳：換成燕麥奶',
      zhPrompt: '請幫我換成燕麥奶。',
      hintText: '燕麥奶 오트 밀크（無收尾音）＋ 換 바꿔 주세요',
      kr: '오트 밀크로 바꿔 주세요.',
      liaison: '오트 밀크로 바꿔 주세요.',
      answerChunks: ['오트 밀크로', '바꿔', '주세요'],
      distractorChunks: ['오트 밀크으로'],
      explain: '「크」沒有收尾音，所以直接貼「로（오트 밀크로）」，再接「바꿔 주세요（請幫我換）」！'
    },
    {
      id: 'bd_cafe_3',
      packId: 'cafe',
      formulaId: 'f_choice',
      sceneTag: '☕ 咖啡廳：低咖啡因＋少冰',
      zhPrompt: '請給我低咖啡因的，然後冰塊少一點（少冰）。',
      hintText: '低咖啡因 디카페인（有收尾音 ㄴ）＋ 少冰 얼음 적게 ＋ 해 주세요',
      kr: '디카페인으로, 얼음 적게 해 주세요.',
      liaison: '디카페이느로, 어름 적께 해 주세요.',
      answerChunks: ['디카페인으로,', '얼음 적게', '해 주세요'],
      distractorChunks: ['디카페인로,'],
      explain: '「인」有收尾音 ㄴ（不是 ㄹ），所以要加緩衝「으로（디카페인으로 [디카페이느로]）」！'
    },
    {
      id: 'bd_cafe_4',
      packId: 'cafe',
      formulaId: 'f_choice',
      sceneTag: '☕ 咖啡廳：冰的＋加濃縮',
      zhPrompt: '我要冰的，請幫我加一份濃縮（샷 추가）。',
      hintText: '冰的 아이스로 ＋ 加濃縮 샷 추가 ＋ 해 주세요',
      kr: '아이스로 주시고, 샷 추가해 주세요.',
      liaison: '아이스로 주시고, 샫 추가해 주세요.',
      answerChunks: ['아이스로 주시고,', '샷 추가', '해 주세요'],
      distractorChunks: ['아이스으로'],
      explain: '前句「아이스로 주시고」點冰的，後句直接把「샷 추가」套進骨架 ③「해 주세요」就完成加濃縮！'
    },
    {
      id: 'bd_cafe_5',
      packId: 'cafe',
      formulaId: 'f_choice',
      hintPattern: '🟦 [選項] + (으)로 ＋ 🟧 할게요（結合骨架 ④）',
      sceneTag: '☕ 咖啡廳：外帶告知',
      zhPrompt: '我要外帶（테이크아웃）。',
      hintText: '外帶 테이크아웃（有收尾音 ㅅ）＋ 으로 할게요',
      kr: '테이크아웃으로 할게요.',
      liaison: '테이크아우스로 할께요.',
      answerChunks: ['테이크아웃', '으로', '할게요'],
      distractorChunks: ['로'],
      explain: '「아웃」有收尾音 ㅅ，加「으로」連音唸作「[테이크아우스로]」，接「할게요」超自然！'
    },

    // --- 🍲 湯飯＆醒酒湯（綁定 soup 7 單字） ---
    {
      id: 'bd_soup_1',
      packId: 'soup',
      formulaId: 'f_custom',
      sceneTag: '🍲 湯飯店：辣醬分開',
      zhPrompt: '請把辣醬分開給我。',
      hintText: '辣醬 양념장（現場常聽 다대기）＋ 分開 따로',
      kr: '양념장 따로 주세요.',
      liaison: '양념장 따로 주세요.',
      answerChunks: ['양념장', '따로', '주세요'],
      distractorChunks: ['빼 주세요'],
      explain: '怕整碗太辣時先喊這句「양념장 따로 주세요」，就可以自己斟酌辣度囉！'
    },
    {
      id: 'bd_soup_2',
      packId: 'soup',
      formulaId: 'f_custom',
      sceneTag: '🍲 湯飯店：去配料',
      zhPrompt: '請不要放蔥和紫蘇粉（去掉）。',
      hintText: '蔥 파（無收尾音）＋ 紫蘇粉 들깨가루 ＋ 去掉 빼 주세요',
      kr: '파랑 들깨가루 빼 주세요.',
      liaison: '파랑 들깨까루 빼 주세요.',
      answerChunks: ['파랑', '들깨가루', '빼 주세요'],
      distractorChunks: ['파이랑'],
      explain: '「파」沒有收尾音接「랑」，後面直接貼「빼 주세요（請去掉）」就搞定！'
    },
    {
      id: 'bd_soup_3',
      packId: 'soup',
      formulaId: 'f_custom',
      hintPattern: '🟦 [只要…] + 주시고, ＋ 🟧 [狀態] + 해 주세요（沿用骨架 ③）',
      sceneTag: '🍲 湯飯店：只要肉＋不辣',
      zhPrompt: '請只要肉（不要內臟），然後幫我做不要辣。',
      hintText: '只要肉 고기만 ＋ 不辣地 안 맵게 ＋ 해 주세요（別接 빼 주세요！）',
      kr: '고기만 주시고, 안 맵게 해 주세요.',
      liaison: '고기만 주시고, 안 맵께 해 주세요.',
      answerChunks: ['고기만 주시고,', '안 맵게', '해 주세요'],
      distractorChunks: ['빼 주세요'],
      explain: '不敢吃內臟時說「고기만（只要肉）」；「안 맵게」是副詞，要接「해 주세요」而不是 빼 주세요！'
    },
    {
      id: 'bd_soup_4',
      packId: 'soup',
      formulaId: 'f_custom',
      hintPattern: '🟦 [東西] + 더 주세요 ＋ 🟦 + 추가할게요（沿用骨架 ①④）',
      sceneTag: '🍲 湯飯店：續湯＋加飯',
      zhPrompt: '湯頭請再多給我一點，我要加點一碗白飯。',
      hintText: '湯頭 국물 ＋ 白飯 공깃밥 ＋ 加點 추가할게요',
      kr: '국물 좀 더 주시고, 공깃밥 추가할게요.',
      liaison: '궁물 좀 더 주시고, 공기빱 추가할께요.',
      answerChunks: ['국물 좀 더 주시고,', '공깃밥', '추가할게요'],
      distractorChunks: ['추가을게요'],
      explain: '湯飯吃到一半想免費續湯＋加白飯，前半套骨架 ①、後半套骨架 ④「추가할게요」一次講完！'
    },

    // --- 👗 服飾＆鞋店（綁定 shopping 7 單字） ---
    {
      id: 'bd_shop_1',
      packId: 'shopping',
      formulaId: 'f_may',
      sceneTag: '👗 服飾店：試穿衣服',
      zhPrompt: '請問這件可以試穿嗎？試衣間在哪裡？',
      hintText: '試穿衣服 입어 보다（보 + 아 ➔ 봐）＋ 試衣間 피팅룸',
      kr: '이거 입어 봐도 돼요? 피팅룸 어디 있어요?',
      liaison: '이거 이버 봐도 돼요? 피팅룸 어디 이써요?',
      answerChunks: ['이거', '입어 봐도 돼요?', '피팅룸 어디 있어요?'],
      distractorChunks: ['신어 봐도 돼요?'],
      verbQuiz: {
        base: '입어 보다（試穿衣服）',
        options: ['입어 봐도', '입어 보아도', '입어 보어도'],
        answer: '입어 봐도',
        ruleWhy: '「보」＋「아」合體縮成「봐」➔ 입어 봐도 돼요?！'
      },
      explain: '試穿衣服用「입어 봐도 돼요?」，試衣間說「피팅룸」或「탈의실」店員都秒懂！'
    },
    {
      id: 'bd_shop_2',
      packId: 'shopping',
      formulaId: 'f_may',
      sceneTag: '👟 鞋店：試穿鞋子',
      zhPrompt: '請問這雙鞋子可以試穿嗎？',
      hintText: '試穿鞋子 신어 보다（보 + 아 ➔ 봐）',
      kr: '이거 신어 봐도 돼요?',
      liaison: '이거 시너 봐도 돼요?',
      answerChunks: ['이거', '신어 봐', '도 돼요?'],
      distractorChunks: ['입어 봐'],
      verbQuiz: {
        base: '신어 보다（試穿鞋子）',
        options: ['신어 봐도', '신어 보어도', '신어 봐요'],
        answer: '신어 봐도',
        ruleWhy: '鞋子要用「신다 ➔ 신어 보다」，一樣縮成「신어 봐도 돼요?」！'
      },
      explain: '韓文裡穿衣服（입다）跟穿鞋子（신다）動詞不同，這兩句分清楚超加分！'
    },
    {
      id: 'bd_shop_3',
      packId: 'shopping',
      formulaId: 'f_may',
      hintPattern: '혹시 🟦 [東西] + 있어요?（沿用核心骨架 ②）',
      sceneTag: '👗 服飾店：換色／換大一號',
      zhPrompt: '請問有別的顏色嗎？或是大一號的？',
      hintText: '別的顏色 다른 색 ＋ 大一號的 더 큰 거',
      kr: '혹시 다른 색이나 더 큰 거 있어요?',
      liaison: '혹씨 다른 새기나 더 큰 거 이써요?',
      answerChunks: ['혹시', '다른 색이나', '더 큰 거 있어요?'],
      distractorChunks: ['입어 봐도'],
      explain: '「다른 색（別的顏色）」接「이나（或是）」再加上「더 큰 거（大一號的）」，問尺碼超俐落！'
    },
    {
      id: 'bd_shop_4',
      packId: 'shopping',
      formulaId: 'f_may',
      hintPattern: '혹시 🟦 [東西] + 있어요? ＋ 🟦 + 돼요?',
      sceneTag: '👗 服飾店：拿新品＆退稅',
      zhPrompt: '請問有全新品（未拆封）嗎？可以退稅嗎？',
      hintText: '全新品 새 상품 ＋ 退稅 택스프리',
      kr: '혹시 새 상품 있어요? 택스프리 돼요?',
      liaison: '혹씨 새 상품 이써요? 택쓰프리 돼요?',
      answerChunks: ['혹시 새 상품', '있어요?', '택스프리 돼요?'],
      distractorChunks: ['할게요'],
      explain: '決定買的時候一定要問「새 상품 있어요?（倉庫有全新未拆封的嗎）」和「택스프리 돼요?（能退稅嗎）」！'
    },

    // --- 🧴 Olive Young 掃貨（綁定 olive 7 單字） ---
    {
      id: 'bd_ol_1',
      packId: 'olive',
      formulaId: 'f_where',
      sceneTag: '🧴 Olive Young：找商品',
      zhPrompt: '（拿手機截圖）請問這個在哪裡？',
      hintText: '這個 이거 ＋ 哪裡 어디',
      kr: '혹시 이거 어디 있어요?',
      liaison: '혹씨 이거 어디 이써요?',
      answerChunks: ['혹시', '이거', '어디 있어요?'],
      distractorChunks: ['주세요'],
      explain: '不用背任何複雜保養品名！手機截圖秀出來講這句，店員直接帶你去拿！'
    },
    {
      id: 'bd_ol_2',
      packId: 'olive',
      formulaId: 'f_where',
      hintPattern: '혹시 이거 🟦 [庫存] + 있어요?（沿用核心骨架 ②）',
      sceneTag: '🧴 Olive Young：查庫存＆熱賣款',
      zhPrompt: '架上沒有了，請問這個還有庫存嗎？',
      hintText: '庫存 재고 ＋ 熱賣款人氣說法：인기 많은 거',
      kr: '혹시 이거 재고 있어요?',
      liaison: '혹씨 이거 재고 이써요?',
      answerChunks: ['혹시 이거', '재고', '있어요?'],
      distractorChunks: ['어디 있어요?'],
      explain: ' Olive Young 常缺貨，只要講「재고 있어요?」，店員馬上拿出 PDA 幫你刷條碼查倉庫！'
    },
    {
      id: 'bd_ol_3',
      packId: 'olive',
      formulaId: 'f_where',
      sceneTag: '🧴 Olive Young：1+1 混搭',
      zhPrompt: '請問這個買一送一（1+1）可以混搭嗎？',
      hintText: '買一送一 원 플러스 원 ＋ 混搭 교차',
      kr: '이거 원 플러스 원 교차 돼요?',
      liaison: '이거 원 플러스 원 교차 돼요?',
      answerChunks: ['이거', '원 플러스 원', '교차 돼요?'],
      distractorChunks: ['어디 있어요?'],
      explain: '想不同色號或口味湊 1+1 時，問一句「교차 돼요?（可以混搭嗎）」才不會結帳才發現不算優惠！'
    },
    {
      id: 'bd_ol_4',
      packId: 'olive',
      formulaId: 'f_where',
      sceneTag: '🧴 Olive Young：找熱賣款',
      zhPrompt: '請問最熱賣的款式（인기 많은 거）在哪裡？',
      hintText: '最熱賣的款 인기 많은 거（많은 唸 [마는]）＋ 哪裡 어디',
      kr: '인기 많은 거 어디 있어요?',
      liaison: '인기 마는 거 어디 이써요?',
      answerChunks: ['인기 많은 거', '어디', '있어요?'],
      distractorChunks: ['재고 있어요?'],
      explain: '不知道買哪一款伴手禮時，用「인기 많은 거」問哪個最熱賣超好用！'
    },
    {
      id: 'bd_ol_5',
      packId: 'olive',
      formulaId: 'f_where',
      hintPattern: '🟦 [我有…] 있어요. ＋ 🟦 + 해 주세요（沿用骨架 ③）',
      sceneTag: '🧴 Olive Young：結帳退稅',
      zhPrompt: '我有護照，請幫我辦現場退稅！',
      hintText: '護照 여권 [여꿘] ＋ 退稅 택스프리 [택쓰프리]',
      kr: '여권 있어요. 택스프리 해 주세요.',
      liaison: '여꿘 이써요. 택쓰프리 해 주세요.',
      answerChunks: ['여권 있어요.', '택스프리', '해 주세요'],
      distractorChunks: ['할게요'],
      explain: '結帳掏出護照同時說這句，店員直接幫你扣掉稅額刷卡！'
    },

    // --- 👩‍⚕️ 江南皮膚科（綁定 clinic 7 單字） ---
    {
      id: 'bd_cl_1',
      packId: 'clinic',
      formulaId: 'f_only',
      sceneTag: '👩‍⚕️ 皮膚科：守住原本預約',
      zhPrompt: '今天先只做原本預約的項目就好（優雅拒加購）。',
      hintText: '預約的項目 예약한 거만 ＋ 我要做 할게요',
      kr: '오늘은 예약한 거만 할게요.',
      liaison: '오늘은 예야칸 거만 할께요.',
      answerChunks: ['오늘은', '예약한 거만', '할게요'],
      distractorChunks: ['주세요'],
      explain: '諮詢室室長推銷別的療程時，笑笑說「오늘은 예약한 거만 할게요」最有禮貌又守得住荷包！'
    },
    {
      id: 'bd_cl_2',
      packId: 'clinic',
      formulaId: 'f_only',
      sceneTag: '👩‍⚕️ 皮膚科：預算限定',
      zhPrompt: '我的預算就這樣，今天只做這個就好。',
      hintText: '預算 예산 ＋ 只做這個 이것만 [이건만] ＋ 할게요',
      kr: '예산이 있어요. 오늘은 이것만 할게요.',
      liaison: '예사니 이써요. 오늘은 이건만 할께요.',
      answerChunks: ['예산이 있어요.', '오늘은 이것만', '할게요'],
      distractorChunks: ['발라 주세요'],
      explain: '先點明「예산이 있어요（我有抓預算）」，再補一句「이것만 할게요（只做這個）」，對方就不會繼續硬推！'
    },
    {
      id: 'bd_cl_3',
      packId: 'clinic',
      formulaId: 'f_only',
      hintPattern: '🟦 [東西] + 🟧 [塗抹 바르다 ★特例] + 주세요（沿用骨架 ③）',
      sceneTag: '👩‍⚕️ 皮膚科：麻藥敷厚（★特例）',
      zhPrompt: '麻藥膏請幫我塗厚一點。',
      hintText: '麻藥膏 마취크림 ＋ 厚厚地 두껍게 ＋ 塗抹 바르다（★르不規則）',
      kr: '마취크림 좀 두껍게 발라 주세요.',
      liaison: '마취크림 좀 두껍께 발라 주세요.',
      answerChunks: ['마취크림 좀', '두껍게', '발라 주세요'],
      distractorChunks: ['바러 주세요'],
      verbQuiz: {
        base: '바르다（塗抹・★特例）',
        options: ['발라', '바러', '바르어'],
        answer: '발라',
        ruleWhy: '★ 르 不規則特例：「바르다」遇 아/어 時 ㅡ 脫落並增生 ㄹ ➔ 발라 주세요！'
      },
      explain: '怕痛一定要講這句！「두껍게（厚厚地）[두껍께]」＋「발라 주세요（請塗抹）」。'
    },
    {
      id: 'bd_cl_4',
      packId: 'clinic',
      formulaId: 'f_only',
      hintPattern: '🟧 [動作] + 해도 돼요? ＋ 🟦 + 심해요?',
      sceneTag: '👩‍⚕️ 皮膚科：術後化妝與消腫',
      zhPrompt: '請問今天可以化妝嗎？會腫（부기）嗎？',
      hintText: '化妝 화장 ＋ 腫脹 부기（今天可以化妝嗎：오늘 화장해도 돼요?）',
      kr: '오늘 화장해도 돼요? 부기 심해요?',
      liaison: '오늘 화장해도 돼요? 부기 심해요?',
      answerChunks: ['오늘', '화장해도 돼요?', '부기 심해요?'],
      distractorChunks: ['이것만 할게요'],
      explain: '打完水光或雷射後最關心的兩件事：今天能不能化妝（화장해도 돼요?）＋ 會不會腫得很厲害（부기 심해요?）！'
    }
  ]
};
