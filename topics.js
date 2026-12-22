// Built-in templates; verified CC0 photographs are bundled in photos-*.js.
const PHOTO_ASSETS = Object.create(null);
const PRESETS = [
  {
    "id": "tangyuan",
    "emoji": "🥣",
    "title": "湯圓",
    "category": "飲食",
    "items": [
      "芝麻",
      "花生",
      "紅豆",
      "奶黃",
      "抹茶",
      "巧克力",
      "紫薯",
      "芋頭",
      "流心奶黃",
      "黑糖",
      "豆沙",
      "原味小湯圓",
      "鹹湯圓",
      "起司",
      "草莓",
      "開心果",
      "榴槤",
      "椰子",
      "阿華田"
    ]
  },
  {
    "id": "dimsum",
    "emoji": "🥟",
    "title": "茶樓點心",
    "category": "飲食",
    "items": [
      "春捲",
      "糯米雞",
      "蝦餃",
      "鳳爪排骨飯",
      "紅米腸粉",
      "葡式蛋撻"
    ],
    "photos": {
      "春捲": "dimsum-1",
      "糯米雞": "dimsum-3",
      "蝦餃": "dimsum-4",
      "鳳爪排骨飯": "dimsum-5",
      "紅米腸粉": "dimsum-6",
      "葡式蛋撻": "dimsum-7"
    }
  },
  {
    "id": "hotpot",
    "emoji": "🍲",
    "title": "火鍋配料",
    "category": "飲食",
    "items": [
      "大白菜",
      "玉米",
      "午餐肉",
      "金針菇",
      "香菇",
      "蝦",
      "豆腐",
      "油豆腐",
      "牛肉片"
    ],
    "photos": {
      "大白菜": "hotpot-0",
      "玉米": "hotpot-2",
      "午餐肉": "hotpot-3",
      "金針菇": "hotpot-4",
      "香菇": "hotpot-5",
      "蝦": "hotpot-6",
      "豆腐": "hotpot-7",
      "油豆腐": "hotpot-8",
      "牛肉片": "hotpot-9"
    }
  },
  {
    "id": "cats",
    "emoji": "🐱",
    "title": "貓",
    "category": "動物",
    "items": [
      "英國短毛貓",
      "布偶貓",
      "緬因貓",
      "暹羅貓",
      "孟加拉貓",
      "蘇格蘭摺耳貓",
      "挪威森林貓",
      "美國短毛貓",
      "無毛貓",
      "波斯貓"
    ],
    "photos": {
      "英國短毛貓": "cats-0",
      "布偶貓": "cats-1",
      "緬因貓": "cats-2",
      "暹羅貓": "cats-3",
      "孟加拉貓": "cats-4",
      "蘇格蘭摺耳貓": "cats-5",
      "挪威森林貓": "cats-6",
      "美國短毛貓": "cats-7",
      "無毛貓": "cats-8",
      "波斯貓": "cats-9"
    }
  },
  {
    "id": "dogs",
    "emoji": "🐶",
    "title": "狗",
    "category": "動物",
    "items": [
      "黃金獵犬",
      "拉布拉多",
      "臘腸犬",
      "柯基犬",
      "邊境牧羊犬",
      "薩摩耶犬",
      "法國鬥牛犬",
      "哈士奇",
      "貴賓犬",
      "博美犬"
    ],
    "photos": {
      "黃金獵犬": "dogs-0",
      "拉布拉多": "dogs-2",
      "臘腸犬": "dogs-3",
      "柯基犬": "dogs-4",
      "邊境牧羊犬": "dogs-6",
      "薩摩耶犬": "dogs-7",
      "法國鬥牛犬": "dogs-8",
      "哈士奇": "dogs-9",
      "貴賓犬": "dogs-10",
      "博美犬": "dogs-11"
    }
  }
];
