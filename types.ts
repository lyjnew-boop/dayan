
export interface SolarTermData {
  name: string;
  date: Date;
  daysAway: number;
  timeInfo: string; // Exact transition time e.g., "12:45:01"
}

export interface Pillar {
  gan: string;
  zhi: string;
  ganWuXing: string;
  zhiWuXing: string;
  naYin: string;      // 纳音 e.g. "海中金"
  shengXiao: string;  // 生肖 e.g. "鼠"
  xunKong: string;    // 旬空 e.g. "子丑"
  text: string;
}

export interface BaZi {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  hour: Pillar;
  xingZuo: string; // Western Zodiac e.g. "天蝎座"
}

export interface DayanAlgorithm {
  tongFa: number; // 通法 3040
  ceShi: string;  // 策实
  shuoShi: string; // 朔实
  qiCe: string;   // 气策
}

export interface GuaData {
  sovereign: {
    name: string;
    symbol: string;
    description: string;
  };
  zhenNian: {
    name: string;
    symbol: string;
    direction: string;
    season: string; // e.g. "主冬至 (正北)"
  };
  daily: {
    name: string;
    symbol: string;
    intro: string; // e.g. "第61卦，风泽中孚"
    yaoIndex: number; // 1-6
    yaoText: string; // 初九, 九二 etc.
    isYong: boolean; // Is this a "Void Day" (Used Nine/Six)?
    xiang: string; // 大象传 e.g. "泽上有风" or user specific "虞渊" style
    hou: string; // 物候 e.g. "蚯蚓结"
    description: string; // Original short desc
    interpretation: string; // Full text explanation
  };
}

export interface AstroReportData {
  moonPath: {
    name: string; // e.g. "黑道之南"
    description: string;
    color: string;
    degree: string; // e.g. "入箕宿 四度"
  };
  sunPosition: {
    xiu: string; // e.g. "尾宿"
    degree: string; // e.g. "12.5度"
    description: string;
  };
  eclipseForecast: {
    status: string; // "无食" or "日有食之"
    details: string[]; // Steps of calculation (Limit, Parallax etc)
  };
}

export interface DayanData {
  gregorian: {
    year: number;
    month: number;
    day: number;
    weekday: string;
  };
  lunar: {
    yearStr: string;
    monthStr: string;
    dayStr: string;
    isLeap: boolean;
    phase: string;
    zodiac: string;
  };
  solarTerm: {
    current: string;
    next: SolarTermData;
    prev: SolarTermData;
  };
  phenology: { // 72 Hou (Pentads)
    currentName: string;
    description: string;
  };
  baZi: BaZi;
  dayanNumber: number; // The "Big Expansion" number numerology
  algorithm: DayanAlgorithm;
  wuXingStats: Array<{ name: string; value: number; color: string }>;
  astro: {
    julianDay: number;
    constellation: string; // 28 Mansions
  };
  gua: GuaData;
  astroReport: AstroReportData;
}
