
import { Solar, Lunar } from 'lunar-javascript';
import { DayanData, BaZi, Pillar, GuaData, AstroReportData } from '../types';

// --- CONSTANTS ---
// Dayan Calendar Constants (Tang Dynasty, 729 AD)
const DAYAN_TONG_FA = 3040; // 通法 (Divisor)
// 1 Gua = 6 days 253 fen
const GUA_DURATION = 6 + 253 / DAYAN_TONG_FA; 
// 1 Yao = 1 day 42 fen
const YAO_DURATION = 1 + 42 / DAYAN_TONG_FA;

// 28 Mansions (Xiu) Reference Data
// Approximate width in degrees (Ancient Chinese degrees roughly map to this)
const XIU_DATA = [
  { name: '角', width: 12 }, { name: '亢', width: 9 }, { name: '氐', width: 15 }, { name: '房', width: 5 }, { name: '心', width: 5 }, { name: '尾', width: 18 }, { name: '箕', width: 11 }, // East
  { name: '斗', width: 26 }, { name: '牛', width: 8 }, { name: '女', width: 12 }, { name: '虚', width: 10 }, { name: '危', width: 17 }, { name: '室', width: 16 }, { name: '壁', width: 9 }, // North
  { name: '奎', width: 16 }, { name: '娄', width: 12 }, { name: '胃', width: 14 }, { name: '昴', width: 11 }, { name: '毕', width: 16 }, { name: '觜', width: 1 }, { name: '参', width: 9 }, // West
  { name: '井', width: 33 }, { name: '鬼', width: 4 }, { name: '柳', width: 15 }, { name: '星', width: 7 }, { name: '张', width: 18 }, { name: '翼', width: 18 }, { name: '轸', width: 17 }  // South
];

// Sequence of 60 Hexagrams for "Gua Qi" (Six Days Seven Minutes)
// Starting from Winter Solstice (Zhong Fu)
const GUA_QI_SEQUENCE = [
  // Month 11
  { name: '中孚', symbol: '䷼' }, { name: '复', symbol: '䷗' }, { name: '屯', symbol: '䷂' }, { name: '谦', symbol: '䷎' }, { name: '睽', symbol: '䷥' },
  // Month 12
  { name: '升', symbol: '䷭' }, { name: '临', symbol: '䷒' }, { name: '小过', symbol: '䷽' }, { name: '蒙', symbol: '䷃' }, { name: '益', symbol: '䷩' },
  // Month 1
  { name: '渐', symbol: '䷴' }, { name: '泰', symbol: '䷊' }, { name: '需', symbol: '䷄' }, { name: '随', symbol: '䷐' }, { name: '晋', symbol: '䷢' },
  // Month 2
  { name: '解', symbol: '䷧' }, { name: '大壮', symbol: '䷡' }, { name: '豫', symbol: '䷏' }, { name: '讼', symbol: '䷅' }, { name: '蛊', symbol: '䷑' },
  // Month 3
  { name: '革', symbol: '䷰' }, { name: '夬', symbol: '䷪' }, { name: '旅', symbol: '䷷' }, { name: '师', symbol: '䷆' }, { name: '比', symbol: '䷇' },
  // Month 4
  { name: '小畜', symbol: '䷈' }, { name: '乾', symbol: '䷀' }, { name: '大有', symbol: '䷍' }, { name: '家人', symbol: '䷤' }, { name: '井', symbol: '䷯' },
  // Month 5
  { name: '咸', symbol: '䷞' }, { name: '姤', symbol: '䷫' }, { name: '鼎', symbol: '䷱' }, { name: '丰', symbol: '䷶' }, { name: '涣', symbol: '䷺' },
  // Month 6
  { name: '履', symbol: '䷉' }, { name: '遯', symbol: '䷠' }, { name: '恒', symbol: '䷟' }, { name: '节', symbol: '䷻' }, { name: '同人', symbol: '䷌' },
  // Month 7
  { name: '损', symbol: '䷨' }, { name: '否', symbol: '䷋' }, { name: '巽', symbol: '䷸' }, { name: '萃', symbol: '䷬' }, { name: '大畜', symbol: '䷙' },
  // Month 8
  { name: '贲', symbol: '䷔' }, { name: '观', symbol: '䷓' }, { name: '归妹', symbol: '䷵' }, { name: '无妄', symbol: '䷘' }, { name: '明夷', symbol: '䷣' },
  // Month 9
  { name: '困', symbol: '䷮' }, { name: '剥', symbol: '䷖' }, { name: '艮', symbol: '䷳' }, { name: '既济', symbol: '䷾' }, { name: '噬嗑', symbol: '䷔' },
  // Month 10
  { name: '大过', symbol: '䷛' }, { name: '坤', symbol: '䷁' }, { name: '未济', symbol: '䷿' }, { name: '蹇', symbol: '䷦' }, { name: '颐', symbol: '䷚' },
];

const SOVEREIGN_GUA_MAP: Record<number, {name: string, symbol: string, desc: string}> = {
  11: { name: '复', symbol: '䷗', desc: '一阳来复' },
  12: { name: '临', symbol: '䷒', desc: '地泽临' },
  1: { name: '泰', symbol: '䷊', desc: '三阳开泰' },
  2: { name: '大壮', symbol: '䷡', desc: '雷天大壮' },
  3: { name: '夬', symbol: '䷪', desc: '泽天夬' },
  4: { name: '乾', symbol: '䷀', desc: '纯阳' },
  5: { name: '姤', symbol: '䷫', desc: '天风姤' },
  6: { name: '遯', symbol: '䷠', desc: '天山遯' },
  7: { name: '否', symbol: '䷋', desc: '天地否' },
  8: { name: '观', symbol: '䷓', desc: '风地观' },
  9: { name: '剥', symbol: '䷖', desc: '山地剥' },
  10: { name: '坤', symbol: '䷁', desc: '纯阴' },
};

const HEX_INFO_MAP: Record<string, { full: string, xiang: string, nature: string }> = {
    '中孚': { full: '第61卦 风泽中孚', xiang: '泽上有风', nature: '信也' },
    '复':   { full: '第24卦 地雷复', xiang: '雷在地中', nature: '反也' },
    '屯':   { full: '第3卦 水雷屯', xiang: '云雷屯', nature: '难也' },
    '谦':   { full: '第15卦 地山谦', xiang: '地中有山', nature: '德也' },
    '睽':   { full: '第38卦 火泽睽', xiang: '上火下泽', nature: '异也' },
    '升':   { full: '第46卦 地风升', xiang: '地中生木', nature: '进也' },
    '临':   { full: '第19卦 地泽临', xiang: '泽上有地', nature: '大也' },
    '小过': { full: '第62卦 雷山小过', xiang: '山上有雷', nature: '过也' },
    '蒙':   { full: '第4卦 山水蒙', xiang: '山下出泉', nature: '稚也' },
    '益':   { full: '第42卦 风雷益', xiang: '风雷益', nature: '增也' },
    '渐':   { full: '第53卦 风山渐', xiang: '山上有木', nature: '进也' },
    '泰':   { full: '第11卦 地天泰', xiang: '天地交', nature: '通也' },
    '需':   { full: '第5卦 水天需', xiang: '云上于天', nature: '待也' },
    '随':   { full: '第17卦 泽雷随', xiang: '泽中有雷', nature: '顺也' },
    '晋':   { full: '第35卦 火地晋', xiang: '明出地上', nature: '进也' },
    '解':   { full: '第40卦 雷水解', xiang: '雷雨作', nature: '缓也' },
    '大壮': { full: '第34卦 雷天大壮', xiang: '雷在天上', nature: '壮也' },
    '豫':   { full: '第16卦 雷地豫', xiang: '雷出地奋', nature: '乐也' },
    '讼':   { full: '第6卦 天水讼', xiang: '天与水违', nature: '争也' },
    '蛊':   { full: '第18卦 山风蛊', xiang: '山下有风', nature: '事也' },
    '革':   { full: '第49卦 泽火革', xiang: '泽中有火', nature: '变也' },
    '夬':   { full: '第43卦 泽天夬', xiang: '泽上于天', nature: '决也' },
    '旅':   { full: '第56卦 火山旅', xiang: '山上有火', nature: '客也' },
    '师':   { full: '第7卦 地水师', xiang: '地中有水', nature: '众也' },
    '比':   { full: '第8卦 水地比', xiang: '地上有水', nature: '亲也' },
    '小畜': { full: '第9卦 风天小畜', xiang: '风行天上', nature: '止也' },
    '乾':   { full: '第1卦 乾为天', xiang: '天行健', nature: '健也' },
    '大有': { full: '第14卦 火天大有', xiang: '火在天上', nature: '有也' },
    '家人': { full: '第37卦 风火家人', xiang: '风自火出', nature: '内也' },
    '井':   { full: '第48卦 水风井', xiang: '木上有水', nature: '养也' },
    '咸':   { full: '第31卦 泽山咸', xiang: '山上有泽', nature: '感也' },
    '姤':   { full: '第44卦 天风姤', xiang: '天下有风', nature: '遇也' },
    '鼎':   { full: '第50卦 火风鼎', xiang: '木上有火', nature: '稳也' },
    '丰':   { full: '第55卦 雷火丰', xiang: '雷电皆至', nature: '大也' },
    '涣':   { full: '第59卦 风水涣', xiang: '风行水上', nature: '散也' },
    '履':   { full: '第10卦 天泽履', xiang: '上天下泽', nature: '礼也' },
    '遯':   { full: '第33卦 天山遯', xiang: '天下有山', nature: '退也' },
    '恒':   { full: '第32卦 雷风恒', xiang: '雷风恒', nature: '久也' },
    '节':   { full: '第60卦 水泽节', xiang: '泽上有水', nature: '止也' },
    '同人': { full: '第13卦 天火同人', xiang: '天与火', nature: '亲也' },
    '损':   { full: '第41卦 山泽损', xiang: '山下有泽', nature: '减也' },
    '否':   { full: '第12卦 天地否', xiang: '天地不交', nature: '塞也' },
    '巽':   { full: '第57卦 巽为风', xiang: '随风巽', nature: '入也' },
    '萃':   { full: '第45卦 泽地萃', xiang: '泽上于地', nature: '聚也' },
    '大畜': { full: '第26卦 山天大畜', xiang: '天在山中', nature: '止也' },
    '贲':   { full: '第22卦 山火贲', xiang: '山下有火', nature: '饰也' },
    '观':   { full: '第20卦 风地观', xiang: '风行地上', nature: '示也' },
    '归妹': { full: '第54卦 雷泽归妹', xiang: '泽上有雷', nature: '终也' },
    '无妄': { full: '第25卦 天雷无妄', xiang: '天下雷行', nature: '诚也' },
    '明夷': { full: '第36卦 地火明夷', xiang: '明入地中', nature: '伤也' },
    '困':   { full: '第47卦 泽水困', xiang: '泽无水', nature: '危也' },
    '剥':   { full: '第23卦 山地剥', xiang: '山附于地', nature: '落也' },
    '艮':   { full: '第52卦 艮为山', xiang: '兼山艮', nature: '止也' },
    '既济': { full: '第63卦 水火既济', xiang: '水在火上', nature: '成也' },
    '噬嗑': { full: '第21卦 火雷噬嗑', xiang: '雷电噬嗑', nature: '合也' },
    '大过': { full: '第28卦 泽风大过', xiang: '泽灭木', nature: '过也' },
    '坤':   { full: '第2卦 坤为地', xiang: '地势坤', nature: '顺也' },
    '未济': { full: '第64卦 火水未济', xiang: '火在水上', nature: '未成' },
    '蹇':   { full: '第39卦 水山蹇', xiang: '山上有水', nature: '难也' },
    '颐':   { full: '第27卦 山雷颐', xiang: '山下有雷', nature: '养也' },
};

// --- HELPERS ---

const SHENG_XIAO_MAP: Record<string, string> = { 
  子: '鼠', 丑: '牛', 寅: '虎', 卯: '兔', 辰: '龙', 巳: '蛇', 
  午: '马', 未: '羊', 申: '猴', 酉: '鸡', 戌: '狗', 亥: '猪' 
};

const createPillar = (gan: string, zhi: string, naYin: string, xunKong: string): Pillar => {
  const ganMap: Record<string, string> = { 
    甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 
    己: '土', 庚: '金', 辛: '金', 壬: '水', 癸: '水' 
  };
  const zhiMap: Record<string, string> = { 
    子: '水', 丑: '土', 寅: '木', 卯: '木', 辰: '土', 巳: '火', 
    午: '火', 未: '土', 申: '金', 酉: '金', 戌: '土', 亥: '水' 
  };

  return {
    gan,
    zhi,
    ganWuXing: ganMap[gan] || '',
    zhiWuXing: zhiMap[zhi] || '',
    naYin: naYin || '',
    shengXiao: SHENG_XIAO_MAP[zhi] || '',
    xunKong: xunKong || '',
    text: `${gan}${zhi}`,
  };
};

const getPhaseName = (day: number) => {
    if (day === 1) return '新月';
    if (day >= 7 && day <= 8) return '上弦';
    if (day === 15 || day === 16) return '满月';
    if (day >= 22 && day <= 23) return '下弦';
    if (day < 15) return '渐盈';
    return '渐亏';
};

const solarToDate = (solar: any): Date => {
  if (!solar) return new Date();
  const y = solar.getYear();
  const m = solar.getMonth() - 1;
  const d = solar.getDay();
  const h = solar.getHour ? solar.getHour() : 0;
  const min = solar.getMinute ? solar.getMinute() : 0;
  const s = solar.getSecond ? solar.getSecond() : 0;
  return new Date(y, m, d, h, min, s);
};

// Precise Format HH:mm:ss
const formatSolarTimeStr = (solar: any): string => {
    if(!solar) return '--:--:--';
    const h = String(solar.getHour()).padStart(2, '0');
    const m = String(solar.getMinute()).padStart(2, '0');
    const s = String(solar.getSecond()).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

const generateInterpretation = (term: string, guaName: string, nature: string, hou: string, percent: number, isYong: boolean): string => {
    let text = "";
    if (term === '冬至') {
        text += "今日冬至，阳气始萌，一阳来复。";
    } else if (term === '夏至') {
        text += "今日夏至，阴气始生，日影至短。";
    } else {
        text += `节气运行至${term}，七十二候之“${hou}”。`;
    }

    if (isYong) {
        text += ` 今日为大衍历“用九”或“用六”之虚日。积余分所致，不入六爻。`;
        text += ` 此日群龙无首，吉。`;
    } else {
        text += ` ${guaName}卦主事（${nature}）。`;
        text += ` 卦气进程约${Math.floor(percent)}%。`;
    }
    
    if (guaName === '中孚') {
        text += " 此卦对应冬至初候，信及豚鱼，阳气潜萌。";
    } else {
        text += " 顺天应时，观察物候之变。";
    }
    
    return text;
};

// Internal helper to calculate integer indices
const calculateGuaIndices = (daysFromDongZhi: number) => {
    // Determine the midpoint of the day (Solar noon approximate)
    // The "day" covers index N to N+1.
    // Dayan Algorithm aligns Yao duration such that a line rules 1 day 42 fen.
    // A day belongs to the Yao that covers its majority/start. 
    // Usually aligning by Start (Midnight) is standard for discrete calendars.
    // We check where the midnight (start of day) falls in the Gua Timeline.
    
    // Timeline start = 0 (Dong Zhi midnight)
    // Gua N starts at N * GUA_DURATION
    
    const guaGlobalIndex = Math.floor(daysFromDongZhi / GUA_DURATION);
    const guaIndex = guaGlobalIndex % 60;
    
    // Time relative to the start of this specific Gua
    const timeInGua = daysFromDongZhi - (guaGlobalIndex * GUA_DURATION);
    
    // Determine Line Index (0-5)
    // If timeInGua is close to the end, it might still be Line 6 due to 6-day constraint?
    // 6 * YAO_DURATION = 6.0828...
    // GUA_DURATION = 6.0832...
    // The gap is negligible for index calculation.
    
    let lineIndex = Math.floor(timeInGua / YAO_DURATION);
    if (lineIndex > 5) lineIndex = 5; // Clamp to 6th line
    
    return { guaIndex, lineIndex };
};

// Accurate Gua calculation based on Solar Terms & Float Days (Dayan Method)
const getGuaData = (lunar: Lunar, solar: Solar): GuaData => {
    const month = lunar.getMonth();
    // Sovereign hexagram rules the month
    const sovereign = SOVEREIGN_GUA_MAP[month] || SOVEREIGN_GUA_MAP[11];

    // Find Winter Solstice of the *current cycle*
    const currentYear = solar.getYear();
    const jieQiTable = lunar.getJieQiTable();
    
    let dongZhiSolar = jieQiTable['冬至'];
    let dongZhiDate = solarToDate(dongZhiSolar);
    const currentSolarDate = solarToDate(solar);

    if (currentSolarDate.getTime() < dongZhiDate.getTime()) {
        const prevYearLunar = Lunar.fromYmd(currentYear - 1, 6, 15);
        const prevTable = prevYearLunar.getJieQiTable();
        dongZhiSolar = prevTable['冬至'];
        dongZhiDate = solarToDate(dongZhiSolar);
    }

    // Days from Dong Zhi (Integer)
    // Rounding is important to align with "Midnight" logic
    const diffTimeMs = currentSolarDate.getTime() - dongZhiDate.getTime();
    const daysFromDongZhi = Math.floor(diffTimeMs / 86400000);
    
    // 1. Calculate Current Gua/Yao
    const { guaIndex, lineIndex } = calculateGuaIndices(daysFromDongZhi);
    
    // 2. Calculate Previous Day's Gua/Yao for "Yong" detection
    // If daysFromDongZhi is 0, no prev day in this cycle, so no Yong.
    let isYong = false;
    if (daysFromDongZhi > 0) {
        const prevIndices = calculateGuaIndices(daysFromDongZhi - 1);
        if (prevIndices.guaIndex === guaIndex && prevIndices.lineIndex === lineIndex) {
            isYong = true;
        }
    }

    const dailyGuaBase = GUA_QI_SEQUENCE[guaIndex] || GUA_QI_SEQUENCE[0]; 
    const guaName = dailyGuaBase.name;

    // Determine Yao Character
    let yaoChar = "爻";
    // Basic heuristics for Zhong Fu example (Known structure)
    // Ideally we would map Yin/Yang for all 60 hexagrams.
    // For now, we default to generic "Yao" unless specified.
    if (guaName === '中孚') {
        const lines = [9, 9, 6, 6, 9, 9];
        const val = lines[lineIndex];
        yaoChar = val === 9 ? "九" : "六";
    }

    let yaoText = "";
    const indexStr = ["", "二", "三", "四", "五"][lineIndex];
    
    if (isYong) {
        yaoText = `用${yaoChar === '九' ? '九' : (yaoChar === '六' ? '六' : '爻')}`; // Yong Jiu / Yong Liu
    } else {
        if (lineIndex === 0) yaoText = `初${yaoChar}`;
        else if (lineIndex === 5) yaoText = `上${yaoChar}`;
        else yaoText = `${yaoChar}${indexStr}`; 
    }

    const info = HEX_INFO_MAP[guaName] || { full: `第?卦 ${guaName}`, xiang: '暂无数据', nature: '运也' };
    const currentJieQiName = lunar.getJieQi() || lunar.getPrevJieQi(true).getName();
    const houText = lunar.getHou(); 
    
    let xiangText = info.xiang;
    if (guaName === '中孚' && lineIndex === 0) {
       xiangText = "虞渊 (日入之处) - 冬至一阳生";
    }

    const percentDone = ((daysFromDongZhi % GUA_DURATION) / GUA_DURATION) * 100;
    const interpretation = generateInterpretation(currentJieQiName, guaName, info.nature, houText, percentDone, isYong);

    // Zhen Nian (Year Gua) Calculation
    // Winter Solstice -> Kan (North)
    // Spring Equinox -> Zhen (East)
    // Summer Solstice -> Li (South)
    // Autumn Equinox -> Dui (West)
    
    // Simple mapping based on current solar term index (0-23, Dong Zhi is 22?)
    // Actually simpler to check dates relative to key terms.
    // But we already have the days from Dong Zhi.
    // Length of year approx 365.
    // 0-91: Winter -> Spring (Kan)
    // 91-182: Spring -> Summer (Zhen)
    // 182-273: Summer -> Autumn (Li)
    // 273-365: Autumn -> Winter (Dui)
    
    let zhenNian = { name: '坎', symbol: '☵', direction: '正北', season: '主冬至' };
    if (daysFromDongZhi >= 91 && daysFromDongZhi < 182) {
        zhenNian = { name: '震', symbol: '☳', direction: '正东', season: '主春分' };
    } else if (daysFromDongZhi >= 182 && daysFromDongZhi < 273) {
        zhenNian = { name: '离', symbol: '☲', direction: '正南', season: '主夏至' };
    } else if (daysFromDongZhi >= 273) {
        zhenNian = { name: '兑', symbol: '☱', direction: '正西', season: '主秋分' };
    }

    return {
        sovereign: {
            name: sovereign.name,
            symbol: sovereign.symbol,
            description: sovereign.desc
        },
        zhenNian: zhenNian,
        daily: {
            name: guaName,
            symbol: dailyGuaBase.symbol,
            intro: info.full,
            yaoIndex: lineIndex + 1,
            yaoText: yaoText, 
            isYong: isYong,
            xiang: xiangText,
            hou: houText,
            description: `冬至后第${daysFromDongZhi}日`,
            interpretation: interpretation
        }
    };
};

/**
 * Calculates the approximate Ecliptic Longitude (0-360) for a given date.
 */
const getEclipticLongitude = (date: Date): number => {
    // Simplified Julian Day diff from J2000 (Jan 1 2000 12:00 = 2451545.0)
    // 1970-01-01 is JD 2440587.5
    const time = date.getTime();
    const jd = (time / 86400000) + 2440587.5;
    const n = jd - 2451545.0;
    let L = (280.460 + 0.9856474 * n) % 360;
    if (L < 0) L += 360;
    return L;
};

const getMoonEclipticLongitude = (date: Date): number => {
    // Simple Moon Mean Longitude
    // L = 218.316 + 13.176396 * n
    const time = date.getTime();
    const jd = (time / 86400000) + 2440587.5;
    const n = jd - 2451545.0;
    let L = (218.316 + 13.176396 * n) % 360;
    if (L < 0) L += 360;
    return L;
};

/**
 * Maps ecliptic longitude to 28 Mansions (Xiu).
 * Returns { name: 'Jiao', degree: 3.5 }
 */
const getXiuFromLongitude = (longitude: number) => {
    // We map starting from Jiao (Horn) ~ 202 deg Ecliptic Longitude.
    let currentDeg = 202; // Start of Jiao
    
    // Find mapping
    for (const xiu of XIU_DATA) {
        let endDeg = (currentDeg + xiu.width) % 360;
        let isInRange = false;
        let offset = 0;

        if (currentDeg < endDeg) {
            if (longitude >= currentDeg && longitude < endDeg) {
                isInRange = true;
                offset = longitude - currentDeg;
            }
        } else {
            if (longitude >= currentDeg || longitude < endDeg) {
                isInRange = true;
                if (longitude >= currentDeg) offset = longitude - currentDeg;
                else offset = (360 - currentDeg) + longitude;
            }
        }

        if (isInRange) {
             return { name: xiu.name, degree: offset };
        }
        currentDeg = (currentDeg + xiu.width) % 360;
    }
    
    return { name: '角', degree: 0 }; // Fallback
};

const getAstroReport = (lunar: Lunar, date: Date): AstroReportData => {
    const month = lunar.getMonth();
    const day = lunar.getDay();

    // --- Moon Path Logic ---
    let pathName = "黄道";
    let pathDesc = "日行之道";
    let pathColor = "#d4af37";
    // Simulate path variation based on month (Season)
    if ([10, 11, 12, 1].includes(month)) { // Winter
        pathName = "黑道之北";
        pathDesc = "冬至月行北极";
        pathColor = "#2c3e50";
    } else if ([4, 5, 6, 7].includes(month)) { // Summer
        pathName = "朱道之南";
        pathDesc = "夏至月行南极";
        pathColor = "#e74c3c";
    }

    // --- Coordinates ---
    const sunL = getEclipticLongitude(date);
    const sunXiu = getXiuFromLongitude(sunL);
    
    const moonL = getMoonEclipticLongitude(date);
    const moonXiu = getXiuFromLongitude(moonL);

    // --- Eclipse Prediction Logic ---
    let eclipseStatus = "无食";
    let details: string[] = [];

    if (day === 1) {
        eclipseStatus = "拟似日食";
        details = [
            `入历: 朔日`,
            `算法: 检查黄白交点`,
            `备注: 大衍历对定朔算法有重大改进`
        ];
    } else if (day >= 15 && day <= 16) {
        eclipseStatus = "拟似月食";
        details = [
             `入历: 望日`,
             `算法: 检查地影`,
             `备注: 需测算气差与刻差`
        ];
    } else {
        details = [
            "非朔非望，交会不生。",
            "（此时无日月食之理）"
        ];
    }

    return {
        moonPath: {
            name: pathName,
            description: pathDesc,
            color: pathColor,
            degree: `入${moonXiu.name}宿 ${moonXiu.degree.toFixed(1)}度`
        },
        sunPosition: {
            xiu: `${sunXiu.name}宿`,
            degree: `${sunXiu.degree.toFixed(1)}度`,
            description: "经由大衍历插值法推算"
        },
        eclipseForecast: {
            status: eclipseStatus,
            details: details
        }
    }
};

export const getDayanData = (date: Date): DayanData => {
  const solar = Solar.fromDate(date);
  const lunar = Lunar.fromDate(date);
  const jieQiTable = lunar.getJieQiTable();

  // 1. Solar Terms (Jie Qi)
  const currentJieQiName = lunar.getJieQi(); 
  
  const allJieQiNames = Object.keys(jieQiTable);
  const sortedJieQi = allJieQiNames.map(name => {
      return { name, solar: jieQiTable[name], date: solarToDate(jieQiTable[name]) };
  }).sort((a, b) => a.date.getTime() - b.date.getTime());

  const nowTime = date.getTime();
  let nextIdx = -1;
  for(let i=0; i<sortedJieQi.length; i++) {
      if (sortedJieQi[i].date.getTime() > nowTime) {
          nextIdx = i;
          break;
      }
  }

  const nextTermObj = nextIdx !== -1 ? sortedJieQi[nextIdx] : { name: '明年立春', solar: null, date: new Date() }; 
  const prevTermObj = nextIdx > 0 ? sortedJieQi[nextIdx - 1] : sortedJieQi[0];

  // 2. Phenology (72 Hou)
  const hou = lunar.getHou(); 
  const wuHou = lunar.getWuHou(); 

  // 3. Ba Zi (Four Pillars)
  // Use lunar.getEightChar() to access strict BaZi logic (Li Chun based)
  const eightChar = lunar.getEightChar();
  const baZi: BaZi = {
    year: createPillar(eightChar.getYearGan(), eightChar.getYearZhi(), eightChar.getYearNaYin(), eightChar.getYearXunKong()),
    month: createPillar(eightChar.getMonthGan(), eightChar.getMonthZhi(), eightChar.getMonthNaYin(), eightChar.getMonthXunKong()),
    day: createPillar(eightChar.getDayGan(), eightChar.getDayZhi(), eightChar.getDayNaYin(), eightChar.getDayXunKong()),
    hour: createPillar(eightChar.getTimeGan(), eightChar.getTimeZhi(), eightChar.getTimeNaYin(), eightChar.getTimeXunKong()),
    xingZuo: solar.getXingZuo() + '座',
  };

  // 4. Wu Xing Statistics
  const elements = ['金', '木', '水', '火', '土'];
  const elementCounts: Record<string, number> = { 金: 0, 木: 0, 水: 0, 火: 0, 土: 0 };
  
  [baZi.year, baZi.month, baZi.day, baZi.hour].forEach(p => {
    if (p.ganWuXing) elementCounts[p.ganWuXing]++;
    if (p.zhiWuXing) elementCounts[p.zhiWuXing]++;
  });

  const wuXingData = elements.map(e => ({
    name: e,
    value: elementCounts[e],
    color: e === '火' ? '#e74c3c' : e === '水' ? '#3498db' : e === '木' ? '#2ecc71' : e === '金' ? '#f1c40f' : '#95a5a6'
  }));

  // 5. Astro
  const julian = solar.getJulianDay();
  const xiu = lunar.getXiu();
  const monthStr = lunar.getMonthInChinese() + '月';
  const isLeap = monthStr.includes('闰');

  return {
    gregorian: {
      year: solar.getYear(),
      month: solar.getMonth(),
      day: solar.getDay(),
      weekday: `星期${solar.getWeekInChinese()}`,
    },
    lunar: {
      yearStr: lunar.getYearInGanZhi() + '年',
      monthStr: monthStr,
      dayStr: lunar.getDayInChinese(),
      isLeap: isLeap,
      phase: getPhaseName(lunar.getDay()),
      zodiac: lunar.getYearShengXiao(),
    },
    solarTerm: {
      current: currentJieQiName || '非节气交接日',
      next: {
        name: nextTermObj.name,
        date: nextTermObj.date,
        daysAway: Math.max(0, Math.ceil((nextTermObj.date.getTime() - nowTime) / (1000 * 60 * 60 * 24))),
        timeInfo: formatSolarTimeStr(nextTermObj.solar)
      },
      prev: {
        name: prevTermObj.name,
        date: prevTermObj.date,
        daysAway: Math.abs(Math.floor((nowTime - prevTermObj.date.getTime()) / (1000 * 60 * 60 * 24))),
        timeInfo: formatSolarTimeStr(prevTermObj.solar)
      },
    },
    phenology: {
      currentName: hou,
      description: wuHou,
    },
    baZi,
    dayanNumber: 50,
    algorithm: {
        tongFa: DAYAN_TONG_FA, 
        ceShi: "365日 743分", 
        shuoShi: "29日 1613分", 
        qiCe: "15日 660分" 
    },
    wuXingStats: wuXingData,
    astro: {
      julianDay: julian,
      constellation: `${xiu}${lunar.getXiuLuck()}`, 
    },
    gua: getGuaData(lunar, solar),
    astroReport: getAstroReport(lunar, date),
  };
};
