const meals = [
  {
    name: "藤椒冒菜",
    category: "川味热辣",
    detail: "加一份牛肉 + 宽粉 + 青菜",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "柠檬茶", "无糖乌龙"],
  },
  {
    name: "番茄米线",
    category: "热乎好入口",
    detail: "肥牛 + 豆皮 + 青菜，汤底酸甜不腻",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["酸奶", "茉莉花茶", "绿豆沙"],
  },
  {
    name: "酸菜鱼",
    category: "下饭川菜",
    detail: "少油版也很香，配一小碗米饭",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "柠檬茶", "杨枝甘露"],
  },
  {
    name: "烤鱼",
    category: "今晚吃点硬菜",
    detail: "香辣味 + 土豆 + 魔芋 + 藕片",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "手打柠檬茶", "椰子水"],
  },
  {
    name: "麻辣火锅",
    category: "快乐浓度拉满",
    detail: "毛肚 + 黄喉 + 酥肉 + 油碟",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "酸梅汤", "奶茶"],
  },
  {
    name: "钵钵鸡",
    category: "轻松吃川味",
    detail: "荤素串串各来一点，配小份蛋炒饭",
    tags: ["spicy", "notHeavy"],
    pairings: ["冰粉", "柠檬茶", "双皮奶"],
  },
  {
    name: "回锅肉盖饭",
    category: "经典小炒",
    detail: "青椒回锅肉 + 半份米饭 + 一份青菜",
    tags: ["spicy", "warm"],
    pairings: ["绿豆沙", "无糖茶", "柠檬茶"],
  },
  {
    name: "鱼香肉丝",
    category: "酸甜下饭",
    detail: "配米饭刚刚好，别忘了加青菜",
    tags: ["warm"],
    pairings: ["双皮奶", "茉莉花茶", "冰粉"],
  },
  {
    name: "麻婆豆腐",
    category: "川菜灵魂",
    detail: "微辣麻香，配米饭和时蔬",
    tags: ["spicy", "warm"],
    pairings: ["酸梅汤", "冰粉", "无糖乌龙"],
  },
  {
    name: "水煮肉片",
    category: "辣得很认真",
    detail: "豆芽打底，少油少盐也能满足",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "椰子水", "柠檬茶"],
  },
  {
    name: "青椒肉丝",
    category: "日常小炒",
    detail: "一荤一素，快手又稳妥",
    tags: ["warm", "notHeavy"],
    pairings: ["茉莉花茶", "酸奶", "绿豆沙"],
  },
  {
    name: "番茄炒蛋",
    category: "温柔家常",
    detail: "加一份蒜蓉青菜，舒服不负担",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["酸奶", "无糖茶", "双皮奶"],
  },
  {
    name: "鸡胸轻食碗",
    category: "减脂友好",
    detail: "鸡胸 + 牛油果 + 玉米 + 生菜",
    tags: ["fit", "light", "notHeavy"],
    pairings: ["无糖乌龙", "酸奶", "椰子水"],
  },
  {
    name: "牛肉蔬菜饭",
    category: "饱腹不沉重",
    detail: "牛肉片 + 西兰花 + 溏心蛋",
    tags: ["fit", "light", "notHeavy", "warm"],
    pairings: ["茉莉花茶", "酸奶", "无糖茶"],
  },
  {
    name: "沙拉轻食",
    category: "清爽一点",
    detail: "虾仁或鸡胸，酱汁单独放",
    tags: ["fit", "light", "notHeavy"],
    pairings: ["椰子水", "酸奶", "无糖茶"],
  },
  {
    name: "跷脚牛肉",
    category: "鲜汤热乎",
    detail: "牛肉汤 + 豆腐脑 + 小份米饭",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["绿豆沙", "茉莉花茶", "冰粉"],
  },
  {
    name: "酸辣粉",
    category: "嘴馋专用",
    detail: "加肥肠或牛肉，酸辣开胃",
    tags: ["spicy", "warm", "notHeavy"],
    pairings: ["冰粉", "柠檬茶", "奶茶"],
  },
  {
    name: "红油抄手",
    category: "一碗就好",
    detail: "红油香辣，配清汤青菜",
    tags: ["spicy", "warm", "notHeavy"],
    pairings: ["酸梅汤", "冰粉", "无糖乌龙"],
  },
  {
    name: "黄焖鸡",
    category: "稳稳当当",
    detail: "香菇土豆多一点，米饭少一点",
    tags: ["warm"],
    pairings: ["柠檬茶", "绿豆沙", "酸奶"],
  },
  {
    name: "越南粉",
    category: "清淡热汤",
    detail: "牛肉河粉 + 薄荷 + 青柠",
    tags: ["light", "warm", "notHeavy", "fit"],
    pairings: ["椰子水", "无糖茶", "酸奶"],
  },
  {
    name: "串串香",
    category: "川味小快乐",
    detail: "牛肉串 + 掌中宝 + 藕片，红汤少油",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "酸梅汤", "柠檬茶"],
  },
  {
    name: "冷锅串串",
    category: "不想太烫",
    detail: "荤素各半，最后来一份红糖糍粑",
    tags: ["spicy", "notHeavy"],
    pairings: ["冰粉", "绿豆沙", "无糖乌龙"],
  },
  {
    name: "担担面",
    category: "一碗川味",
    detail: "麻酱香 + 肉臊子，配一份青菜",
    tags: ["spicy", "warm", "notHeavy"],
    pairings: ["茉莉花茶", "冰粉", "酸奶"],
  },
  {
    name: "重庆小面",
    category: "简单够味",
    detail: "加煎蛋或豌杂，辣度选微辣",
    tags: ["spicy", "warm", "notHeavy"],
    pairings: ["酸梅汤", "无糖茶", "柠檬茶"],
  },
  {
    name: "肥肠粉",
    category: "地道热汤",
    detail: "红薯粉 + 肥肠 + 节子，香菜看心情",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "绿豆沙", "柠檬茶"],
  },
  {
    name: "钟水饺",
    category: "甜辣一口",
    detail: "红油微甜，配一碗清汤",
    tags: ["spicy", "warm", "notHeavy"],
    pairings: ["双皮奶", "茉莉花茶", "无糖乌龙"],
  },
  {
    name: "燃面",
    category: "香到离谱",
    detail: "芽菜花生碎多一点，配紫菜蛋花汤",
    tags: ["spicy", "warm"],
    pairings: ["酸梅汤", "柠檬茶", "冰粉"],
  },
  {
    name: "干锅花菜",
    category: "下饭小炒",
    detail: "花菜 + 五花肉 + 青椒，配半碗饭",
    tags: ["spicy", "warm"],
    pairings: ["无糖茶", "绿豆沙", "柠檬茶"],
  },
  {
    name: "宫保鸡丁",
    category: "酸甜微辣",
    detail: "鸡丁 + 花生 + 黄瓜丁，配时蔬",
    tags: ["spicy", "warm", "notHeavy"],
    pairings: ["冰粉", "茉莉花茶", "酸奶"],
  },
  {
    name: "辣子鸡",
    category: "香辣解馋",
    detail: "干香口，配凉拌黄瓜和小份米饭",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "酸梅汤", "椰子水"],
  },
  {
    name: "蒜泥白肉",
    category: "凉菜也顶",
    detail: "黄瓜打底，红油蒜香，配素菜汤",
    tags: ["spicy", "notHeavy"],
    pairings: ["无糖乌龙", "冰粉", "柠檬茶"],
  },
  {
    name: "口水鸡",
    category: "冷吃川味",
    detail: "鸡肉嫩一点，花生碎和香菜加满",
    tags: ["spicy", "notHeavy"],
    pairings: ["绿豆沙", "酸梅汤", "冰粉"],
  },
  {
    name: "干煸四季豆",
    category: "家常下饭",
    detail: "肉末少一点，配番茄蛋汤",
    tags: ["spicy", "warm", "notHeavy"],
    pairings: ["无糖茶", "酸奶", "柠檬茶"],
  },
  {
    name: "蒜蓉空心菜",
    category: "清爽加菜",
    detail: "搭配小份肉末豆腐或鸡蛋羹",
    tags: ["light", "warm", "notHeavy", "fit"],
    pairings: ["茉莉花茶", "椰子水", "酸奶"],
  },
  {
    name: "虾仁滑蛋饭",
    category: "温柔快餐",
    detail: "滑蛋嫩一点，米饭半份，配青菜",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["酸奶", "无糖茶", "双皮奶"],
  },
  {
    name: "卤肉饭",
    category: "香喷喷一碗",
    detail: "卤蛋 + 青菜 + 少饭多菜",
    tags: ["warm"],
    pairings: ["柠檬茶", "绿豆沙", "茉莉花茶"],
  },
  {
    name: "煲仔饭",
    category: "热乎有锅气",
    detail: "腊味或滑鸡，锅巴留到最后",
    tags: ["warm"],
    pairings: ["无糖乌龙", "双皮奶", "柠檬茶"],
  },
  {
    name: "鸡丝凉面",
    category: "清凉川味",
    detail: "麻酱红油，黄瓜丝多一点",
    tags: ["spicy", "notHeavy"],
    pairings: ["冰粉", "绿豆沙", "柠檬茶"],
  },
  {
    name: "凉皮",
    category: "不想吃太重",
    detail: "面筋 + 黄瓜 + 微辣，另加茶叶蛋",
    tags: ["spicy", "notHeavy"],
    pairings: ["酸梅汤", "无糖茶", "绿豆沙"],
  },
  {
    name: "寿司拼盘",
    category: "轻巧一顿",
    detail: "三文鱼或鳗鱼，配味噌汤",
    tags: ["light", "notHeavy", "fit"],
    pairings: ["无糖乌龙", "酸奶", "椰子水"],
  },
  {
    name: "韩式拌饭",
    category: "蔬菜很多",
    detail: "牛肉 + 溏心蛋，辣酱单独加",
    tags: ["warm", "fit", "notHeavy"],
    pairings: ["柠檬茶", "无糖茶", "酸奶"],
  },
  {
    name: "泰式冬阴功粉",
    category: "酸辣开胃",
    detail: "虾 + 蘑菇 + 米粉，汤底清爽",
    tags: ["spicy", "light", "warm", "notHeavy"],
    pairings: ["椰子水", "柠檬茶", "酸奶"],
  },
  {
    name: "日式拉面",
    category: "热汤治愈",
    detail: "叉烧 + 溏心蛋，汤喝一半就好",
    tags: ["warm"],
    pairings: ["无糖乌龙", "柠檬茶", "双皮奶"],
  },
  {
    name: "粥底火锅",
    category: "清淡火锅",
    detail: "牛肉片 + 虾滑 + 菌菇，最后喝粥",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["茉莉花茶", "椰子水", "酸奶"],
  },
  {
    name: "潮汕牛肉火锅",
    category: "鲜甜热乎",
    detail: "吊龙 + 牛肉丸 + 生菜，沙茶少蘸",
    tags: ["light", "warm", "fit"],
    pairings: ["无糖茶", "椰子水", "绿豆沙"],
  },
  {
    name: "椰子鸡",
    category: "清甜暖胃",
    detail: "鸡肉 + 竹荪 + 马蹄，蘸料少辣",
    tags: ["light", "warm", "fit", "notHeavy"],
    pairings: ["椰子水", "酸奶", "杨枝甘露"],
  },
  {
    name: "菌汤米线",
    category: "鲜香清淡",
    detail: "菌菇 + 鸡肉 + 青菜，热汤很舒服",
    tags: ["light", "warm", "notHeavy", "fit"],
    pairings: ["茉莉花茶", "酸奶", "无糖茶"],
  },
  {
    name: "蒸菜套餐",
    category: "减脂稳妥",
    detail: "蒸鱼或鸡腿 + 两份蔬菜 + 紫米饭",
    tags: ["fit", "light", "warm", "notHeavy"],
    pairings: ["无糖乌龙", "椰子水", "酸奶"],
  },
  {
    name: "烤鸡腿饭",
    category: "高蛋白一餐",
    detail: "去皮鸡腿 + 玉米 + 西兰花",
    tags: ["fit", "warm", "notHeavy"],
    pairings: ["无糖茶", "酸奶", "柠檬茶"],
  },
  {
    name: "虾仁藜麦碗",
    category: "轻食但认真",
    detail: "虾仁 + 藜麦 + 彩椒 + 生菜",
    tags: ["fit", "light", "notHeavy"],
    pairings: ["椰子水", "酸奶", "茉莉花茶"],
  },
  {
    name: "关东煮",
    category: "小份热乎",
    detail: "萝卜 + 魔芋丝 + 鱼豆腐 + 鸡蛋",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["无糖茶", "酸奶", "绿豆沙"],
  },
  {
    name: "烧烤小份",
    category: "夜宵快乐",
    detail: "牛肉串 + 烤茄子 + 烤韭菜，别点太多",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "酸梅汤", "柠檬茶"],
  },
  {
    name: "铁板豆腐",
    category: "香但不重",
    detail: "豆腐 + 金针菇 + 青椒，配米饭半份",
    tags: ["spicy", "warm", "notHeavy"],
    pairings: ["无糖茶", "绿豆沙", "酸奶"],
  },
  {
    name: "鸭血粉丝汤",
    category: "汤粉一碗",
    detail: "鸭血 + 粉丝 + 豆泡，热乎不腻",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["茉莉花茶", "双皮奶", "柠檬茶"],
  },
  {
    name: "螺蛳粉",
    category: "重口开关",
    detail: "酸笋 + 腐竹 + 青菜，辣油慢慢加",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "绿豆沙", "椰子水"],
  },
  {
    name: "广式云吞面",
    category: "清爽热汤",
    detail: "鲜虾云吞 + 细面 + 菜心",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["双皮奶", "无糖茶", "酸奶"],
  },
  {
    name: "砂锅土豆粉",
    category: "软糯热乎",
    detail: "土豆粉 + 鱼豆腐 + 青菜，微辣就好",
    tags: ["spicy", "warm"],
    pairings: ["柠檬茶", "冰粉", "酸梅汤"],
  },
  {
    name: "咸蛋黄拌饭",
    category: "香香拌饭",
    detail: "咸蛋黄酱少一点，加鸡肉和青菜",
    tags: ["warm"],
    pairings: ["无糖茶", "酸奶", "绿豆沙"],
  },
  {
    name: "烤肉拌饭",
    category: "满足快餐",
    detail: "烤肉 + 生菜 + 玉米粒，酱少一点",
    tags: ["warm"],
    pairings: ["柠檬茶", "无糖乌龙", "酸奶"],
  },
  {
    name: "鸡蛋蔬菜卷",
    category: "轻一点也行",
    detail: "鸡蛋 + 生菜 + 鸡胸肉，配热豆浆",
    tags: ["fit", "light", "notHeavy"],
    pairings: ["热豆浆", "酸奶", "无糖茶"],
  },
  {
    name: "牛肉汤粉",
    category: "清鲜饱腹",
    detail: "牛肉片 + 河粉 + 青菜，汤底少油",
    tags: ["light", "warm", "fit", "notHeavy"],
    pairings: ["茉莉花茶", "椰子水", "酸奶"],
  },
  {
    name: "鲜虾馄饨",
    category: "舒服一碗",
    detail: "紫菜虾皮汤底，配一份凉拌青瓜",
    tags: ["light", "warm", "notHeavy"],
    pairings: ["无糖茶", "双皮奶", "柠檬茶"],
  },
  {
    name: "椒麻鸡饭",
    category: "麻香不油",
    detail: "鸡肉 + 黄瓜丝 + 半份米饭",
    tags: ["spicy", "notHeavy", "fit"],
    pairings: ["冰粉", "椰子水", "无糖乌龙"],
  },
  {
    name: "泡椒牛肉饭",
    category: "酸辣下饭",
    detail: "泡椒牛肉 + 莴笋丝 + 米饭半份",
    tags: ["spicy", "warm"],
    pairings: ["酸梅汤", "绿豆沙", "柠檬茶"],
  },
  {
    name: "豆花饭",
    category: "软乎川味",
    detail: "嫩豆花 + 蘸水 + 烧白或小炒肉",
    tags: ["spicy", "warm"],
    pairings: ["冰粉", "茉莉花茶", "绿豆沙"],
  },
];

const state = {
  prefs: new Set(["spicy", "drink"]),
  history: loadHistory(),
  rolling: false,
};

const els = {
  category: document.querySelector("#category"),
  mealName: document.querySelector("#mealName"),
  mealDetail: document.querySelector("#mealDetail"),
  mealImage: document.querySelector("#mealImage"),
  pairingList: document.querySelector("#pairingList"),
  historyList: document.querySelector("#historyList"),
  resultContent: document.querySelector("#resultContent"),
  decideButton: document.querySelector("#decideButton"),
  rerollButton: document.querySelector("#rerollButton"),
  clearPrefs: document.querySelector("#clearPrefs"),
  clearHistory: document.querySelector("#clearHistory"),
  chips: [...document.querySelectorAll(".chip")],
};

const dishImages = {
  "藤椒冒菜": "tengjiao-maocai",
  "番茄米线": "tomato-mixian",
  "酸菜鱼": "suancai-yu",
  "烤鱼": "kao-yu",
  "麻辣火锅": "mala-huoguo",
  "钵钵鸡": "bobo-ji",
  "回锅肉盖饭": "huiguorou-gaifan",
  "鱼香肉丝": "yuxiang-rousi",
  "麻婆豆腐": "mapo-doufu",
  "水煮肉片": "shuizhu-roupian",
  "青椒肉丝": "qingjiao-rousi",
  "番茄炒蛋": "fanqie-chaodan",
  "鸡胸轻食碗": "jixiong-qingshiwan",
  "牛肉蔬菜饭": "niurou-shucai-fan",
  "沙拉轻食": "shala-qingshi",
  "跷脚牛肉": "qiaojiao-niurou",
  "酸辣粉": "suanla-fen",
  "红油抄手": "hongyou-chaoshou",
  "黄焖鸡": "huangmen-ji",
  "越南粉": "yuenan-fen",
  "串串香": "chuanchuan-xiang",
  "冷锅串串": "lengguo-chuanchuan",
  "担担面": "dandan-mian",
  "重庆小面": "chongqing-xiaomian",
  "肥肠粉": "feichang-fen",
  "钟水饺": "zhong-shuijiao",
  "燃面": "ran-mian",
  "干锅花菜": "ganguo-huacai",
  "宫保鸡丁": "gongbao-jiding",
  "辣子鸡": "lazi-ji",
  "蒜泥白肉": "suanni-bairou",
  "口水鸡": "koushui-ji",
  "干煸四季豆": "ganbian-sijidou",
  "蒜蓉空心菜": "suanrong-kongxincai",
  "虾仁滑蛋饭": "xiaren-huadan-fan",
  "卤肉饭": "lurou-fan",
  "煲仔饭": "baozai-fan",
  "鸡丝凉面": "jisi-liangmian",
  "凉皮": "liangpi",
  "寿司拼盘": "shousi-pinpan",
  "韩式拌饭": "hanshi-ban-fan",
  "泰式冬阴功粉": "dongyingong-fen",
  "日式拉面": "rishi-lamian",
  "粥底火锅": "zhoudi-huoguo",
  "潮汕牛肉火锅": "chaoshan-niurou-huoguo",
  "椰子鸡": "yezi-ji",
  "菌汤米线": "juntang-mixian",
  "蒸菜套餐": "zhengcai-taocan",
  "烤鸡腿饭": "kao-jitui-fan",
  "虾仁藜麦碗": "xiaren-limai-wan",
  "关东煮": "guandongzhu",
  "烧烤小份": "shaokao-xiaofen",
  "铁板豆腐": "tieban-doufu",
  "鸭血粉丝汤": "yaxue-fensi-tang",
  "螺蛳粉": "luosifen",
  "广式云吞面": "guangshi-yuntun-mian",
  "砂锅土豆粉": "shaguo-tudoufen",
  "咸蛋黄拌饭": "xiandanhuang-ban-fan",
  "烤肉拌饭": "kaorou-ban-fan",
  "鸡蛋蔬菜卷": "jidan-shucai-juan",
  "牛肉汤粉": "niurou-tangfen",
  "鲜虾馄饨": "xianxia-huntun",
  "椒麻鸡饭": "jiaoma-ji-fan",
  "泡椒牛肉饭": "paojiao-niurou-fan",
  "豆花饭": "douhua-fan",
};

const visualThemes = {
  hotpot: {
    bg: ["#fff1dc", "#ffd2a6"],
    main: "#e8442e",
    accent: "#ffb441",
    green: "#327963",
    label: "热辣锅气",
  },
  fish: {
    bg: ["#eaf7f0", "#ffd8b2"],
    main: "#f16b3d",
    accent: "#79a7d3",
    green: "#2f7f67",
    label: "鲜香鱼味",
  },
  noodles: {
    bg: ["#fff4cf", "#ffd6c2"],
    main: "#f7c267",
    accent: "#d83d20",
    green: "#367f61",
    label: "粉面一碗",
  },
  rice: {
    bg: ["#fff8e6", "#e8f2dc"],
    main: "#f6dfaf",
    accent: "#d66b3d",
    green: "#2f7f67",
    label: "米饭套餐",
  },
  salad: {
    bg: ["#edf8e9", "#d8f0e2"],
    main: "#73b77a",
    accent: "#f4b04a",
    green: "#2d7c58",
    label: "清爽轻食",
  },
  soup: {
    bg: ["#eef9f5", "#fff0d8"],
    main: "#f5d08d",
    accent: "#7bb4a5",
    green: "#2f7f67",
    label: "暖胃汤食",
  },
  grill: {
    bg: ["#fff0df", "#ffd7c6"],
    main: "#8f4a2f",
    accent: "#f4542c",
    green: "#327963",
    label: "烤香四溢",
  },
};

function visualTypeFor(meal) {
  const name = meal.name;
  if (/火锅|冒菜|串串|钵钵|关东煮|粥底|椰子鸡/.test(name)) return "hotpot";
  if (/抄手|馄饨|水饺|云吞|饺/.test(name)) return "dumpling";
  if (/沙拉|轻食|藜麦|蔬菜卷|鸡胸|蒸菜/.test(name) || meal.tags.includes("fit")) return "salad";
  if (/鱼|螺蛳/.test(name)) return "fish";
  if (/面|粉|米线|凉皮|凉面|拉面/.test(name)) return "noodles";
  if (/汤|粥|跷脚|菌/.test(name)) return "soup";
  if (/烤|烧烤|干锅|铁板/.test(name)) return "grill";
  return "rice";
}

function svgText(text, x, y, size, color, weight = 800) {
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${weight}" fill="${color}" font-family="Microsoft YaHei, PingFang SC, Arial, sans-serif">${text}</text>`;
}

function buildFoodSvg(meal) {
  const theme = visualThemes[visualTypeFor(meal)];
  const [bgStart, bgEnd] = theme.bg;
  const name = meal.name.replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]);
  const label = theme.label;
  const type = visualTypeFor(meal);

  const commonDecor = `
    <circle cx="44" cy="32" r="18" fill="${theme.accent}" opacity=".28"/>
    <circle cx="314" cy="34" r="24" fill="${theme.green}" opacity=".16"/>
    <circle cx="296" cy="132" r="46" fill="${theme.accent}" opacity=".18"/>
  `;

  const steam = `
    <path d="M139 52c-16-20 16-24 0-44" fill="none" stroke="#fff7eb" stroke-width="8" stroke-linecap="round" opacity=".78"/>
    <path d="M181 54c-16-20 16-24 0-44" fill="none" stroke="#fff7eb" stroke-width="8" stroke-linecap="round" opacity=".7"/>
    <path d="M222 52c-15-18 14-22 0-40" fill="none" stroke="#fff7eb" stroke-width="7" stroke-linecap="round" opacity=".62"/>
  `;

  const drawings = {
    hotpot: `
      ${steam}
      <ellipse cx="180" cy="104" rx="106" ry="34" fill="#7b2f22" opacity=".16"/>
      <rect x="82" y="65" width="196" height="78" rx="22" fill="${theme.main}"/>
      <ellipse cx="180" cy="65" rx="98" ry="30" fill="#fff0bc"/>
      <circle cx="130" cy="66" r="13" fill="${theme.green}"/>
      <circle cx="164" cy="59" r="12" fill="#8b4c31"/>
      <circle cx="201" cy="68" r="14" fill="${theme.accent}"/>
      <circle cx="232" cy="59" r="10" fill="#f6faf0"/>
      <rect x="104" y="104" width="152" height="14" rx="7" fill="#bb2f1f" opacity=".55"/>
    `,
    fish: `
      <ellipse cx="180" cy="102" rx="108" ry="40" fill="#ffffff" opacity=".62"/>
      <path d="M99 100c38-46 111-46 157 0-46 42-119 42-157 0z" fill="${theme.main}"/>
      <path d="M257 100l48-32v64z" fill="${theme.accent}"/>
      <circle cx="132" cy="92" r="7" fill="#2b211d"/>
      <path d="M160 74c20 18 20 34 0 52" fill="none" stroke="#fff0d9" stroke-width="6" opacity=".75"/>
      <path d="M194 74c20 18 20 34 0 52" fill="none" stroke="#fff0d9" stroke-width="6" opacity=".75"/>
      <circle cx="91" cy="64" r="12" fill="${theme.green}" opacity=".8"/>
      <circle cx="276" cy="72" r="10" fill="#f2cf63"/>
    `,
    noodles: `
      ${steam}
      <ellipse cx="180" cy="116" rx="106" ry="30" fill="#7b2f22" opacity=".14"/>
      <path d="M85 80h190l-22 58H107z" fill="${theme.main}"/>
      <ellipse cx="180" cy="80" rx="95" ry="28" fill="#fff4b8"/>
      <path d="M112 80c18 18 38 18 56 0s38-18 56 0 38 18 56 0" fill="none" stroke="${theme.accent}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="137" cy="76" r="10" fill="${theme.green}"/>
      <circle cx="222" cy="76" r="11" fill="#9b5630"/>
    `,
    rice: `
      <ellipse cx="180" cy="120" rx="112" ry="27" fill="#7b2f22" opacity=".12"/>
      <rect x="88" y="70" width="184" height="70" rx="22" fill="#fff8ea"/>
      <ellipse cx="180" cy="72" rx="92" ry="28" fill="${theme.main}"/>
      <rect x="120" y="68" width="52" height="30" rx="10" fill="${theme.accent}"/>
      <rect x="184" y="62" width="54" height="34" rx="12" fill="${theme.green}"/>
      <circle cx="158" cy="58" r="16" fill="#ffe18f"/>
      <path d="M128 122h104" stroke="#e3bf86" stroke-width="8" stroke-linecap="round"/>
    `,
    salad: `
      <ellipse cx="180" cy="119" rx="105" ry="26" fill="#486b3f" opacity=".12"/>
      <path d="M93 78h174l-22 64H115z" fill="#f8fff0"/>
      <ellipse cx="180" cy="77" rx="88" ry="29" fill="${theme.main}"/>
      <circle cx="135" cy="76" r="18" fill="${theme.green}"/>
      <circle cx="170" cy="65" r="14" fill="#f6c04e"/>
      <circle cx="209" cy="78" r="18" fill="#7ec38a"/>
      <circle cx="230" cy="63" r="12" fill="#f47b54"/>
      <path d="M121 108h118" stroke="#cde7c8" stroke-width="8" stroke-linecap="round"/>
    `,
    soup: `
      ${steam}
      <ellipse cx="180" cy="116" rx="104" ry="30" fill="#7b2f22" opacity=".12"/>
      <rect x="84" y="78" width="192" height="62" rx="23" fill="#fff6de"/>
      <ellipse cx="180" cy="78" rx="96" ry="31" fill="${theme.main}"/>
      <circle cx="135" cy="76" r="10" fill="${theme.green}"/>
      <circle cx="175" cy="69" r="11" fill="#f8fff1"/>
      <circle cx="215" cy="80" r="10" fill="${theme.accent}"/>
      <path d="M116 118h128" stroke="#e0bc78" stroke-width="8" stroke-linecap="round"/>
    `,
    grill: `
      <ellipse cx="180" cy="122" rx="114" ry="24" fill="#7b2f22" opacity=".16"/>
      <rect x="84" y="86" width="192" height="48" rx="15" fill="#3f2f28"/>
      <path d="M112 75l134 42M123 117l128-44" stroke="#f7d08a" stroke-width="8" stroke-linecap="round"/>
      <rect x="110" y="70" width="44" height="28" rx="9" fill="${theme.main}" transform="rotate(18 132 84)"/>
      <rect x="165" y="82" width="48" height="28" rx="9" fill="${theme.accent}" transform="rotate(-15 189 96)"/>
      <rect x="218" y="70" width="42" height="28" rx="9" fill="${theme.green}" transform="rotate(16 239 84)"/>
      <path d="M124 58c8-18 22-14 16-34M210 60c10-18 24-13 16-34" fill="none" stroke="#fff1df" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    `,
  };

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 192" role="img" aria-label="${name}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgStart}"/>
          <stop offset="100%" stop-color="${bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="360" height="192" rx="24" fill="url(#bg)"/>
      ${commonDecor}
      ${drawings[type]}
      <rect x="72" y="150" width="216" height="30" rx="15" fill="#fffdf8" opacity=".88"/>
      ${svgText(name, 180, 171, name.length > 6 ? 17 : 19, "#231a15", 900)}
      ${svgText(label, 180, 32, 14, theme.green, 800)}
    </svg>
  `;
}

function mealImageUrl(meal) {
  const imageName = dishImages[meal.name];
  if (imageName) return `./assets/foods/dishes/${imageName}.jpg`;
  return `./assets/foods/${visualTypeFor(meal)}.jpg`;
}

function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem("todayEatHistory")) || [];
  } catch {
    return [];
  }
}

function saveHistory() {
  localStorage.setItem("todayEatHistory", JSON.stringify(state.history.slice(0, 6)));
}

function scoreMeal(meal) {
  let score = 1;
  state.prefs.forEach((pref) => {
    if (pref !== "drink" && meal.tags.includes(pref)) score += 3;
  });
  if (state.history.slice(0, 3).some((item) => item.name === meal.name)) score -= 4;
  if (state.prefs.has("light") && meal.tags.includes("spicy") && !meal.tags.includes("notHeavy")) score -= 1;
  if (state.prefs.has("fit") && !meal.tags.includes("fit")) score -= 2;
  return Math.max(score, 0.2);
}

function weightedPick(items) {
  const weighted = items.map((meal) => ({ meal, weight: scoreMeal(meal) }));
  const total = weighted.reduce((sum, item) => sum + item.weight, 0);
  let cursor = Math.random() * total;
  for (const item of weighted) {
    cursor -= item.weight;
    if (cursor <= 0) return item.meal;
  }
  return weighted[weighted.length - 1].meal;
}

function sample(array, count) {
  const pool = [...array];
  const result = [];
  while (pool.length && result.length < count) {
    const index = Math.floor(Math.random() * pool.length);
    result.push(pool.splice(index, 1)[0]);
  }
  return result;
}

function renderMeal(meal) {
  els.category.textContent = meal.category;
  els.mealName.textContent = meal.name;
  els.mealDetail.textContent = meal.detail;
  els.mealImage.src = mealImageUrl(meal);
  els.mealImage.alt = `${meal.name}插画`;

  const pairings = state.prefs.has("drink") ? sample(meal.pairings, 2) : sample(meal.pairings, 1);
  els.pairingList.innerHTML = pairings.map((item) => `<b>${item}</b>`).join("");
}

function renderHistory() {
  if (!state.history.length) {
    els.historyList.innerHTML = "<span>还没有记录</span>";
    return;
  }
  els.historyList.innerHTML = state.history
    .slice(0, 6)
    .map((item) => `<span>${item.name}</span>`)
    .join("");
}

function remember(meal) {
  state.history = [meal, ...state.history.filter((item) => item.name !== meal.name)].slice(0, 6);
  saveHistory();
  renderHistory();
}

function decide() {
  if (state.rolling) return;

  state.rolling = true;
  els.decideButton.classList.add("is-rolling");
  els.resultContent.classList.add("is-changing");

  let ticks = 0;
  const timer = window.setInterval(() => {
    renderMeal(meals[Math.floor(Math.random() * meals.length)]);
    ticks += 1;
    if (ticks >= 10) {
      window.clearInterval(timer);
      const meal = weightedPick(meals);
      renderMeal(meal);
      remember(meal);
      els.resultContent.classList.remove("is-changing");
      els.decideButton.classList.remove("is-rolling");
      state.rolling = false;
    }
  }, 72);
}

els.chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const pref = chip.dataset.pref;
    chip.classList.toggle("active");
    if (chip.classList.contains("active")) {
      state.prefs.add(pref);
    } else {
      state.prefs.delete(pref);
    }
  });
});

els.clearPrefs.addEventListener("click", () => {
  state.prefs.clear();
  els.chips.forEach((chip) => chip.classList.remove("active"));
});

els.clearHistory.addEventListener("click", () => {
  state.history = [];
  saveHistory();
  renderHistory();
});

els.decideButton.addEventListener("click", decide);
els.rerollButton.addEventListener("click", decide);

renderMeal(meals[0]);
renderHistory();
