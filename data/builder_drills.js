window.KVIBE_BUILDER = {
  title: '🧠 半吊子自救實戰演練',
  subtitle: '不死背整句！看懂 4 條萬用骨架，再用「蓋牌逼講」練到不看稿也能開口造句。',
  formulas: [
    {
      id: 'f_give',
      badge: '骨架 ①・萬能要東西',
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
      badge: '骨架 ②・禮貌問有沒有',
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
      badge: '骨架 ③・請店員幫我做',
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
      badge: '骨架 ④・主動說我要',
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
    }
  ],

  // 每日 5 題不看稿造句練習題庫（1 熟句 + 3 跨情境延伸）
  drills: [
    // --- 骨架 ①：🟦 [東西] + 주세요 ---
    {
      id: 'bd_give_1',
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

    // --- 骨架 ②：혹시 🟦 [東西] + 있어요? ---
    {
      id: 'bd_have_1',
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

    // --- 骨架 ③：🟧 [動作] + 아/어 주세요 ---
    {
      id: 'bd_please_1',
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

    // --- 骨架 ④：🟧 [動作] + (으)ㄹ게요 ---
    {
      id: 'bd_will_1',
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
    }
  ]
};
