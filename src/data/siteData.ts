export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface SocialLinkItem {
  readonly id: string;
  readonly label: string;
  readonly handle: string;
  readonly href: string;
}

export interface StoryMetricItem {
  readonly value: string;
  readonly label: string;
  readonly accent?: boolean;
}

export interface MenuPillarItem {
  readonly id: string;
  readonly index: string;
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly string[];
  readonly image: string;
  readonly imageAlt: string;
  readonly aspectClass: 'wide' | 'tall';
  readonly offsetClass: 'none' | 'large' | 'medium';
}

export interface PricingRowItem {
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
}

export interface DiningGuideItem {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
}

export interface StoreDetailRow {
  readonly id: string;
  readonly label: string;
  readonly lines: readonly string[];
  readonly href?: string;
  readonly copyValue?: string;
  readonly emphasize?: boolean;
}

const assetPath = (filename: string): string =>
  `${import.meta.env.BASE_URL}images/${filename}`;

export const SITE_DATA = {
  brand: {
    englishMark: 'AIZHIWEI',
    chineseName: '愛知味',
    fullName: '愛知味自助式吃到飽燒烤店',
    tagline: '宜蘭無煙火烤三吃自助吃到飽',
    regionTag: 'YILAN · TAIWAN',
    phoneDisplay: '(03) 937-3552',
    phoneHref: 'tel:039373552',
    address: '宜蘭縣宜蘭市環市東路二段 708 號',
    mapsUrl: 'https://maps.app.goo.gl/DTBBKZFnNUYee2gP6',
    hoursInline: '平日 12:00–15:00 · 17:00–00:00 ｜ 假日 12:00–00:00',
    copyrightYear: '2026',
  },

  utilityStrip: {
    leftText: 'YILAN · 無煙火烤三吃自助吃到飽',
    rightText: '平日 12:00–15:00 · 17:00–00:00 ｜ 假日 12:00–00:00',
  },

  navigation: [
    { label: '品牌故事', href: '#story' },
    { label: '必吃清單', href: '#menu' },
    { label: '消費方式', href: '#pricing' },
    { label: '門市交通', href: '#visit' },
  ] as readonly NavLinkItem[],

  socialLinks: [
    {
      id: 'facebook',
      label: 'Facebook',
      handle: '@BBQ039373552',
      href: 'https://www.facebook.com/BBQ039373552/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@bbq039373552',
      href: 'https://www.instagram.com/bbq039373552',
    },
    {
      id: 'threads',
      label: 'Threads',
      handle: '@bbq039373552',
      href: 'https://www.threads.com/@bbq039373552',
    },
  ] as readonly SocialLinkItem[],

  headerAction: {
    label: '電話訂位',
    href: 'tel:039373552',
  },

  hero: {
    eyebrow: 'YILAN ALL-YOU-CAN-EAT BBQ · 火烤三吃',
    headlinePrimary: '火烤三吃，',
    headlineAccent: '澎湃開烤。',
    description:
      '深耕宜蘭的寬敞無煙燒烤老店，一桌同享炭火燒烤、暖胃火鍋與熟食自助百匯。一年四季皆有鮮烤生蠔無限享用，門口附設專屬免費大型停車場，讓家庭圍爐、好友聚餐與深夜覓食都能大口過癮。',
    ctaLabel: '探索必吃清單',
    ctaHref: '#menu',
    metaNote: '限時 120 分鐘 · 營業至深夜 00:00',
    image: assetPath('hero-grill.jpg'),
    imageAlt: '俯拍圓形不鏽鋼無煙烤網，炙烤中的飽滿帶殼生蠔、油花牛小排與鮮蝦在炭火上滋滋作響',
    stampLines: ['無煙燒烤', '鮮烤生蠔', '宜蘭老店'] as readonly string[],
    captionIndex: '01',
    captionTitle: '鮮烤生蠔與嚴選肉品無限享用',
    captionLocation: 'YILAN · TAIWAN',
  },

  story: {
    eyebrow: 'THE AIZHIWEI WAY',
    title: '一桌火烤，三種滿足。',
    paragraphs: [
      '在宜蘭聚餐，最講究的是讓同桌每一位家人與朋友，都能找到自己最愛的那一道火候。愛知味以挑高寬敞的台式熱鬧用餐環境為基底，將「無煙燒烤 × 暖胃火鍋 × 熟食自助百匯」合而為一，想大口吃肉、專攻海味，或配碗熱湯暖胃，一張餐桌一次滿足。',
      '從正午十二點營業至深夜零時，店門口即備有專屬免費大型停車場，省去市區找車位的煩惱。無論是家庭慶生、學生班遊或自駕旅人順路聚會，都能不疾不徐、從容開烤。',
    ] as readonly string[],
    image: assetPath('story-feast.jpg'),
    imageAlt: '愛知味火烤三吃餐桌情境，無煙烤網炙烤原塊肉片與生蠔，一旁滾著在地鮮蔬火鍋',
    figureCode: 'FIG. 01 — CONVIVIAL TABLE',
    figureTag: '無煙燒烤 · 火鍋 · 熟食百匯',
    metrics: [
      { value: '03', label: '燒烤 · 鍋物 · 百匯三吃' },
      { value: '120', label: '分鐘從容無限暢食' },
      { value: '00:00', label: '宜蘭深夜聚餐打烊時間', accent: true },
    ] as readonly StoryMetricItem[],
  },

  menu: {
    eyebrow: 'SIGNATURE HIGHLIGHTS',
    title: '四季生蠔，海陸無限。',
    intro:
      '四大餐區依季節與時段現補上桌，從招牌帶殼生蠔、嚴選原塊牛豬，到熱騰騰熟食吧與冰品飲品，讓整場聚餐節奏豐富不冷場。',
    pillars: [
      {
        id: 'seafood',
        index: '01',
        category: 'SEAFOOD',
        title: '招牌鮮烤生蠔與時令海味',
        description:
          '店內最具代表性的鮮烤帶殼生蠔一年四季無限享用，烤至微開口湯汁滾燙最鮮甜；搭配時令蝦貝魚鮮，海味控整桌過癮。',
        items: ['鮮烤帶殼生蠔', '泰國蝦／白蝦', '飽滿蛤蜊', '淡菜', '魚下巴與香魚（依季節供應）'],
        image: assetPath('menu-seafood.jpg'),
        imageAlt: '炭火烤網上炙烤中的鮮甜帶殼生蠔、鮮蝦、蛤蜊與炭烤檸檬',
        aspectClass: 'wide',
        offsetClass: 'none',
      },
      {
        id: 'meat',
        index: '02',
        category: 'MEAT CUTS',
        title: '嚴選原塊牛豬烤肉',
        description:
          '油花分布均勻的多款牛肉與台灣嚴選豬肉、雞羊肉品一應俱全，大火鎖住肉汁，單撒海鹽或搭配特調醬汁都俐落順口。',
        items: ['安格斯牛', '無骨牛小排', '牛五花', '沙朗牛', '台灣梅花豬與豬五花'],
        image: assetPath('menu-meat.jpg'),
        imageAlt: '深色石板上擺放油花均勻的牛小排、厚切牛肉與焦香豬五花，旁有炭火烤爐',
        aspectClass: 'tall',
        offsetClass: 'large',
      },
      {
        id: 'buffet',
        index: '03',
        category: 'HOT POT & BUFFET',
        title: '熟食百匯與在地小農鍋物',
        description:
          '開烤前先來碗熱騰騰熟食與暖胃鍋物墊胃，精選宜蘭在地小農新鮮時蔬入鍋，搭配招牌滷豬腳、茶碗蒸與醉蝦等百匯料理。',
        items: ['古早味滷豬腳', '滑嫩茶碗蒸', '冰鎮醉蝦', '熱炒熟食吧', '宜蘭在地小農時蔬火鍋'],
        image: assetPath('menu-buffet.jpg'),
        imageAlt: '台灣古早味滷豬腳、滑嫩茶碗蒸、冰鎮醉蝦與滿鍋新鮮時蔬的暖胃火鍋',
        aspectClass: 'tall',
        offsetClass: 'none',
      },
      {
        id: 'dessert',
        index: '04',
        category: 'DESSERT & DRINKS',
        title: '冰品甜點與暢飲吧台',
        description:
          '聚餐尾聲用多款冰淇淋、手作甜點、當季水果與冷熱飲品收尾；想小酌暢快者亦可現場加價生啤酒暢飲方案。',
        items: ['多款冰淇淋', '當季鮮果與甜點', '各式冷熱飲品無限', '可另加價生啤酒暢飲'],
        image: assetPath('menu-dessert.jpg'),
        imageAlt: '簡約陶碗盛裝的手工冰淇淋、炭烤甜點與冰涼氣泡飲品',
        aspectClass: 'wide',
        offsetClass: 'medium',
      },
    ] as readonly MenuPillarItem[],
  },

  pricing: {
    eyebrow: 'DINING GUIDE',
    title: '平實價位，大口過癮。',
    description:
      '主打高 CP 值平價親民吃到飽，透明收費、食材大方補齊。實際成人／孩童價位、開爐費、清潔費與最新活動優惠，一律以門市現場公告為準。',
    rows: [
      { label: '收費定位', value: '平價自助吃到飽（另計清潔費與開爐費）' },
      { label: '最新價目確認', value: '依門市現場公告為準，歡迎來電洽詢' },
      { label: '用餐限時', value: '120 分鐘無限享用', highlight: true },
      { label: '熟食吧補菜提醒', value: '晚間 21:00 後熟食自助吧不再補菜' },
    ] as readonly PricingRowItem[],
    guides: [
      {
        id: 'time-buffet',
        index: '01',
        title: '用餐時間與熟食吧補菜提醒',
        summary:
          '每桌用餐時間為 120 分鐘，自入座開烤起算。烤肉食材與鮮烤生蠔由人員巡場補齊；提醒晚間 21:00 以後熟食自助吧不再更新補菜，想品嚐完整熟食百匯建議提早入座。',
      },
      {
        id: 'group-booking',
        index: '02',
        title: '團體聚餐與電話訂位建議',
        summary:
          '店內採挑高寬敞大桌距規劃，非常適合家族聚餐、朋友慶生、學生班遊與旅遊團體。假日全天與平日晚間尖峰時段人潮較多，建議提前撥打 (03) 937-3552 預約留位。',
      },
      {
        id: 'free-parking',
        index: '03',
        title: '專屬免費大型停車場',
        summary:
          '門市位於宜蘭市環市東路二段 708 號，門口即附設專屬免費大型停車場，自駕轎車或多人同行多台車輛皆能輕鬆停妥，聚餐免煩惱停車費與找車位。',
      },
      {
        id: 'draft-beer',
        index: '04',
        title: '生啤酒暢飲與飲酒安全提醒',
        summary:
          '自助吧已提供多款冷熱飲品無限暢飲；若需搭配生啤酒暢飲，可於現場向服務人員洽詢加價方案。未滿十八歲請勿飲酒，酒後不開車，安全有保障。',
      },
    ] as readonly DiningGuideItem[],
  },

  visit: {
    eyebrow: 'VISIT US IN YILAN',
    title: '留一桌火候，等你入座。',
    image: assetPath('store-dining.jpg'),
    imageAlt: '挑高寬敞的愛知味無煙燒烤室內用餐空間，原木大桌與柔和吊燈適合親友團體聚餐',
    captionLeft: 'YILAN CITY · EASY PARKING',
    captionRight: '開車就停門口，坐下直接開烤。',
    details: [
      {
        id: 'address',
        label: '門市地址',
        lines: ['宜蘭縣宜蘭市環市東路二段 708 號'],
        copyValue: '宜蘭縣宜蘭市環市東路二段708號',
      },
      {
        id: 'phone',
        label: '訂位專線',
        lines: ['(03) 937-3552'],
        href: 'tel:039373552',
        copyValue: '03-937-3552',
        emphasize: true,
      },
      {
        id: 'hours',
        label: '營業時間',
        lines: [
          '平日 12:00–15:00 · 17:00–00:00',
          '假日 12:00–00:00（全天候營業）',
          '熟食自助吧 21:00 後不再補菜',
        ],
      },
      {
        id: 'parking',
        label: '交通停車',
        lines: ['附設專屬免費大型停車場，開車族與旅遊團體輕鬆停放'],
      },
    ] as readonly StoreDetailRow[],
    primaryCta: {
      label: '撥打電話訂位',
      href: 'tel:039373552',
    },
    secondaryCta: {
      label: '開啟 Google 地圖導航',
      href: 'https://maps.app.goo.gl/DTBBKZFnNUYee2gP6',
    },
  },

  footer: {
    eyebrow: 'AIZHIWEI · YILAN ALL-YOU-CAN-EAT BBQ',
    sloganLineOne: '揪好你的人，',
    sloganLineTwo: '炭火我們備好。',
    ctaLabel: '立即電話訂位',
    ctaHref: 'tel:039373552',
    fineprintLeft: '愛知味自助式吃到飽燒烤店 · 宜蘭縣宜蘭市環市東路二段 708 號',
    fineprintRight: 'YILAN · TAIWAN · 2026',
  },
} as const;
