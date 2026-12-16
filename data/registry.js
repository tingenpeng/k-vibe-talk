window.KVIBE_SCENES = [];

// 萬用初學者保命句（全站通用：聽不懂時優雅暫停、看圖點餐、問價錢）
window.KVIBE_SURVIVAL = [
  {
    id: 'surv_1',
    categoryKey: 'rescue',
    stage: '👂 聽不懂求救',
    title: '不好意思，我韓文不太好',
    kr: '죄송해요, 한국어를 잘 못해요.',
    liaison: '죄송해요, 한구거를 잘 모태요.',
    zh: '不好意思，我韓文不太好。',
    tip: '一講出這句，韓國店員通常會立刻放慢語速、改用英文單字或比手畫腳幫你。',
    searchTags: ['聽不懂', '不會韓文', '韓文不好', '求救', '太快']
  },
  {
    id: 'surv_2',
    categoryKey: 'rescue',
    stage: '👂 聽不懂求救',
    title: '請說慢一點',
    kr: '천천히 말씀해 주세요.',
    liaison: '천천히 말씀해 주세요.',
    zh: '請說慢一點。',
    tip: '店員講得像機關槍時，禮貌講這句就能立刻幫現場降速。',
    searchTags: ['太快', '講慢一點', '說慢一點', '聽不懂', '慢一點']
  },
  {
    id: 'surv_3',
    categoryKey: 'rescue',
    stage: '👂 聽不懂求救',
    title: '請再說一次',
    kr: '다시 한 번 말씀해 주세요.',
    liaison: '다시 한 번 말씀해 주세요.',
    zh: '請再說一次。',
    tip: '差一點就聽懂、想再確認一次關鍵字時非常好用。',
    searchTags: ['再說一次', '沒聽清楚', '聽不懂', '重複']
  },
  {
    id: 'surv_4',
    categoryKey: 'rescue',
    stage: '📖 菜單與翻譯',
    title: '請問有中文菜單嗎？',
    kr: '혹시 중국어 메뉴판 있어요?',
    liaison: '혹씨 중구거 메뉴판 이써요?',
    zh: '請問有中文菜單嗎？',
    tip: '觀光區（弘大、明洞、聖水）很多店其實備有中文菜單或照片菜單，開口問就有！',
    searchTags: ['中文菜單', '菜單', '中文', '看不懂']
  },
  {
    id: 'surv_5',
    categoryKey: 'rescue',
    stage: '📖 菜單與翻譯',
    title: '請等一下，我看一下翻譯',
    kr: '잠시만요, 번역기 좀 볼게요.',
    liaison: '잠시만요, 버녁끼 좀 볼께요.',
    zh: '請等一下，我看一下翻譯機。',
    tip: '還沒準備好或真的完全聽不懂時，微笑說這句就不會在原地乾等尷尬。',
    searchTags: ['翻譯', '翻譯機', '等一下', '聽不懂']
  },
  {
    id: 'surv_6',
    categoryKey: 'order',
    stage: '👉 萬用點餐／問價',
    title: '（指著菜單）這個請給我兩份',
    kr: '이거 2인분 주세요.',
    liaison: '이거 이인분 주세요.',
    zh: '（指著菜單）這個請給我兩份。',
    tip: '菜單字體太花看不懂、或肉名太長怕唸錯時，手指比著菜單說這句就是最強保命法！',
    searchTags: ['這個', '指菜單', '兩份', '點餐', '2份', '2인분']
  },
  {
    id: 'surv_7',
    categoryKey: 'pay',
    stage: '💰 問價錢',
    title: '請問這個多少錢？',
    kr: '이거 얼마예요?',
    liaison: '이거 얼마예요?',
    zh: '請問這個多少錢？',
    tip: '不管點餐、買東西還是看沒標價的品項，這句萬用問價必學。',
    searchTags: ['多少錢', '價錢', '價格', '幾元', '結帳']
  }
];

window.KVIBE_UPCOMING = [
  {
    id: 'pharmacy',
    icon: '💊',
    title: '藥局買藥急症',
    subtitle: '胃痛、頭痛、生理痛說明 ➔ 過敏確認 ➔ 吃法與嗜睡注意',
    badge: '階段二解鎖'
  },
  {
    id: 'cafe',
    icon: '☕',
    title: '韓國質感咖啡廳',
    subtitle: '內用外帶 ➔ 挑豆與換燕麥奶 ➔ 結帳感應 ➔ 震動鈴取餐',
    badge: '階段二解鎖'
  },
  {
    id: 'soup',
    icon: '🍲',
    title: '湯飯＆醒酒湯店',
    subtitle: '找位入座 ➔ 點餐與辣醬分開 ➔ 蝦醬粗鹽調味 ➔ 加湯結帳',
    badge: '階段二解鎖'
  },
  {
    id: 'shopping',
    icon: '👗',
    title: '漢南洞服飾＆鞋店',
    subtitle: '問有沒有這件 ➔ 試衣間與尺寸 ➔ 拿倉庫新品 ➔ 現場退稅',
    badge: '階段二解鎖'
  },
  {
    id: 'daily',
    icon: '🧴',
    title: 'Olive Young 旗艦店',
    subtitle: '問熱賣商品與 1+1 ➔ 結帳會員積點 ➔ 購物袋與護照即時退稅',
    badge: '階段二解鎖'
  },
  {
    id: 'clinic',
    icon: '👩‍⚕️',
    title: '江南皮膚科診所',
    subtitle: '報到諮詢困擾 ➔ 禮貌守住預算 ➔ 麻藥敷厚 ➔ 處方與退稅',
    badge: '階段二解鎖'
  }
];
