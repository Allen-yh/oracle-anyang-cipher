import { LangCode } from '../types/oracle';

export interface RadicalDerivation {
  parts: string[];
  meaningHint?: string;
}

/**
 * Honest radical/semantic decomposition for post-Shang characters that have NO
 * attested excavated Oracle Bone glyph. Displayed strictly with explicit disclosure:
 * "后起字 · 据偏旁推演，非出土原字".
 */
const EXPLICIT_DECOMPOSITIONS: Record<string, { parts: string[]; hint: string }> = {
  曦: { parts: ['日', '義'], hint: '从日（日光），从義' },
  夢: { parts: ['林', '夕'], hint: '象人在暮林（夕）中寐视' },
  梦: { parts: ['林', '夕'], hint: '象人在暮林（夕）中寐视' },
  琪: { parts: ['玉', '其'], hint: '从玉，象征美玉' },
  欣: { parts: ['斤', '欠'], hint: '从斤（斧斤）启声，从欠（笑意）' },
  怡: { parts: ['心', '口'], hint: '从心（竖心旁），象心悦神怡' },
  涵: { parts: ['水', '函'], hint: '从水，象泽润包容' },
  浩: { parts: ['水', '告'], hint: '从水，象大水浩渺' },
  軒: { parts: ['車', '干'], hint: '从車（象古车轩辕）' },
  轩: { parts: ['車', '干'], hint: '从車（象古车轩辕）' },
  萱: { parts: ['草', '宣'], hint: '从艸（草木），古代忘忧之草' },
  睿: { parts: ['目', '谷'], hint: '从目，象征深明通达' },
  熙: { parts: ['日', '火'], hint: '从火（灬），光明兴盛之象' },
  宸: { parts: ['宀', '辰'], hint: '从宀（殿宇）从辰（星辰）' },
  詩: { parts: ['言', '寺'], hint: '从言（心声言语）' },
  诗: { parts: ['言', '寺'], hint: '从言（心声言语）' },
  婷: { parts: ['女', '亭'], hint: '从女，象仪态秀美' },
  偉: { parts: ['人', '韋'], hint: '从人，象伟岸之姿' },
  伟: { parts: ['人', '韋'], hint: '从人，象伟岸之姿' },
  芳: { parts: ['草', '方'], hint: '从艸，草木芬芳' },
  娜: { parts: ['女', '那'], hint: '从女，象姿容婉约' },
  靜: { parts: ['青', '爭'], hint: '从青（清净），宁静之象' },
  静: { parts: ['青', '爭'], hint: '从青（清净），宁静之象' },
  磊: { parts: ['石', '石'], hint: '三石垒叠，光明坦荡' },
  洋: { parts: ['水', '羊'], hint: '从水，从羊，大水泱泱' },
  勇: { parts: ['力', '用'], hint: '从力，勇毅有力' },
  艷: { parts: ['豐', '色'], hint: '从豐，明艳丰美' },
  艳: { parts: ['豐', '色'], hint: '从豐，明艳丰美' },
  傑: { parts: ['人', '木'], hint: '从人，才出众人' },
  杰: { parts: ['人', '火'], hint: '从火，杰出光耀' },
  敏: { parts: ['每', '攴'], hint: '疾敏行进，从攴（执策）' },
  強: { parts: ['弓', '虫'], hint: '从弓，强健有力' },
  强: { parts: ['弓', '虫'], hint: '从弓，强健有力' },
  軍: { parts: ['車', '勹'], hint: '从車，战车围营成军' },
  军: { parts: ['車'], hint: '从車，古代车阵为军' },
  秀: { parts: ['禾', '乃'], hint: '从禾，嘉禾抽穗吐秀' },
  英: { parts: ['草', '央'], hint: '从艸，草木初英精华' },
  華: { parts: ['草', '木'], hint: '荣华茂盛之象，象花叶垂荣' },
  华: { parts: ['草', '木'], hint: '荣华茂盛之象，象花叶垂荣' },
  麗: { parts: ['鹿', '日'], hint: '从鹿，古象双角并美' },
  丽: { parts: ['鹿', '日'], hint: '从鹿，古象双角并美' },
  紅: { parts: ['糸', '工'], hint: '从糸（丝帛），工声' },
  红: { parts: ['糸', '工'], hint: '从糸（丝帛），工声' },
  建: { parts: ['聿', '廴'], hint: '从廴从聿，立制度建基业' },
  國: { parts: ['口', '戈'], hint: '从口从戈（或），执戈守疆土' },
  国: { parts: ['口', '玉'], hint: '周疆守域，从或（戈守疆口）' },
  平: { parts: ['八', '干'], hint: '气平舒展之象' },
  志: { parts: ['士', '心'], hint: '从心之所向，心意立志' },
  張: { parts: ['弓', '長'], hint: '从弓从長，张弓引弦' },
  张: { parts: ['弓', '長'], hint: '从弓从長，张弓引弦' },
  劉: { parts: ['金', '刀'], hint: '从金从刀（古作鐂），刚毅之象' },
  刘: { parts: ['金', '刀'], hint: '从金从刀，刚毅之象' },
  陳: { parts: ['阜', '東'], hint: '从阜从東（陈列军阵）' },
  陈: { parts: ['阜', '東'], hint: '从阜从東（陈列军阵）' },
  楊: { parts: ['木', '易'], hint: '从木（杨柳青木），向阳生长' },
  杨: { parts: ['木', '日'], hint: '从木（杨木），向日而生' },
  趙: { parts: ['走', '肖'], hint: '从走，疾行超越' },
  赵: { parts: ['走', '乂'], hint: '从走，疾行超越' },
  吳: { parts: ['口', '大'], hint: '从口从夨（大），引吭高歌' },
  吴: { parts: ['口', '大'], hint: '从口从天（大），古作吴' },
  徐: { parts: ['彳', '余'], hint: '从彳（行步），从容徐行' },
  胡: { parts: ['古', '月'], hint: '从肉（月）古声' },
  鄭: { parts: ['奠', '邑'], hint: '从邑从奠，宗周礼邦地名' },
  郑: { parts: ['奠', '邑'], hint: '从邑从奠，古邦邑名' },
  謝: { parts: ['言', '射'], hint: '从言从射，辞礼拜谢' },
  谢: { parts: ['言', '身'], hint: '从言，礼辞致意' },
  韓: { parts: ['韋', '倝'], hint: '从韋，城郭井垣之象' },
  韩: { parts: ['韋', '日'], hint: '从韋，城郭高垣之象' },
  鄧: { parts: ['登', '邑'], hint: '从邑从登，古邓国地名' },
  邓: { parts: ['又', '邑'], hint: '从邑，古商代邓国地名' },
  潘: { parts: ['水', '采'], hint: '从水，水波回旋' },
  蔣: { parts: ['草', '將'], hint: '从艸（茭白古草）' },
  蒋: { parts: ['草', '將'], hint: '从艸（古植物名）' },
  魏: { parts: ['鬼', '禾'], hint: '从鬼从委（禾女），巍然高大' },
  譚: { parts: ['言', '旱'], hint: '从言，深谈论道' },
  谭: { parts: ['言', '早'], hint: '从言，深谈论道' },
  邱: { parts: ['丘', '邑'], hint: '从丘从邑，高丘聚邑' },
  薛: { parts: ['草', '辛'], hint: '从艸，古薛国地名' },
  愛: { parts: ['心', '友'], hint: '从心（慈爱发于心，缓步相随）' },
  爱: { parts: ['心', '友'], hint: '从心（爱发于心）' },
  雪: { parts: ['雨', '彗'], hint: '从雨，凝雨成雪' },
  花: { parts: ['草', '化'], hint: '从艸，草木开花繁化' },
  手: { parts: ['又', '寸'], hint: '五指之象，商代常以「又」代手' },
  語: { parts: ['言', '吾'], hint: '从言（论语交流）' },
  语: { parts: ['言', '吾'], hint: '从言（论语交流）' },
  書: { parts: ['聿', '曰'], hint: '从聿（执笔书写）' },
  书: { parts: ['聿', '曰'], hint: '从聿（执笔书写）' },
  歌: { parts: ['可', '欠'], hint: '从欠（张口咏叹），以声相和' },
  地: { parts: ['土', '也'], hint: '从土，坤土载万物' },
  妻: { parts: ['女', '又'], hint: '从女从又，古象执礼相伴' },
  猪: { parts: ['豕', '者'], hint: '古文字直以「豕」象猪形' },
  豬: { parts: ['豕', '者'], hint: '古文字直以「豕」象猪形' },
  蛇: { parts: ['虫', '它'], hint: '甲骨本字即为「它」，象长虫蜿蜒' },
  的: { parts: ['白', '勺'], hint: '从白，明亮标靶之义（后借为虚词）' },
  們: { parts: ['人', '門'], hint: '从人（群体多人之称）' },
  们: { parts: ['人', '門'], hint: '从人（群体多人之称）' },
  你: { parts: ['人', '爾'], hint: '从人（第二人称）' },
  她: { parts: ['女', '也'], hint: '从女，近代分化女性第三人称' },
  這: { parts: ['言', '辵'], hint: '从辵（迎近之义，后借为指示词）' },
  这: { parts: ['文', '辵'], hint: '后世简化指示词' },
  錢: { parts: ['金', '戈'], hint: '从金，古铲形金属农具「钱镈」' },
  钱: { parts: ['金', '戈'], hint: '从金，古铲形金属礼器与币' },
  嚴: { parts: ['口', '厂'], hint: '从品从厂，峭岩庄严' },
  严: { parts: ['口', '厂'], hint: '崖岸威严之象' },
  戴: { parts: ['戈', '異'], hint: '从異从戈，头顶承戴之象' },
  孔: { parts: ['子', '乙'], hint: '从子（幼子祝礼通达）' },
  湯: { parts: ['水', '日'], hint: '从水从易，温热沸汤（商王成汤同字）' },
  汤: { parts: ['水', '日'], hint: '从水，商朝开国君主成汤同源' },
  許: { parts: ['言', '午'], hint: '从言从午，应许之辞' },
  许: { parts: ['言', '午'], hint: '从言从午，应许之辞' },
  程: { parts: ['禾', '呈'], hint: '从禾，度衡量程' },
  蘇: { parts: ['草', '魚'], hint: '从艸从魚从禾，苏醒丰饶' },
  苏: { parts: ['草', '禾'], hint: '从艸，紫苏草木' },
  葉: { parts: ['草', '木'], hint: '从艸从木，枝叶繁茂' },
  叶: { parts: ['口', '十'], hint: '从口（协合）或指草叶' },
  梁: { parts: ['水', '木'], hint: '从水从木从刃，水上架木为桥梁' },
  陸: { parts: ['阜', '土'], hint: '从阜，高平大地' },
  陆: { parts: ['阜', '土'], hint: '从阜，高平陆地' },
  江: { parts: ['水', '工'], hint: '从水，大川江河' },
  汪: { parts: ['水', '王'], hint: '从水，深广水潭' },
  沈: { parts: ['水', '牛'], hint: '从水（古作沉水祭祀之象）' },
  鐘: { parts: ['金', '童'], hint: '从金，青铜钟磬礼乐' },
  钟: { parts: ['金', '中'], hint: '从金，青铜重器编钟' },
};

export const RADICAL_DISCLOSURE: Record<LangCode, { badge: string; note: (hint?: string) => string }> = {
  zh: {
    badge: '推演 · 非原字',
    note: (hint) =>
      `后起字（商代尚无出土甲骨原字），以下据汉字构形偏旁拆解推演，仅供文化意象参考${hint ? `：${hint}` : ''}。`,
  },
  en: {
    badge: 'Derived · Not Original',
    note: (hint) =>
      `Post-Shang character (no excavated oracle-bone original). Decomposed into attested Shang radicals for reference only${hint ? ` (${hint})` : ''}.`,
  },
  fr: {
    badge: 'Dérivé · Non attesté',
    note: (hint) =>
      `Caractère postérieur aux Shang (aucun original ossécaille exhumé). Décomposé en radicaux attestés${hint ? ` (${hint})` : ''}.`,
  },
  de: {
    badge: 'Abgeleitet · Nicht original',
    note: (hint) =>
      `Nach-Shang-Zeichen (kein ausgegrabenes Orakelknochen-Original). Aus belegten Radikalen hergeleitet${hint ? ` (${hint})` : ''}.`,
  },
  es: {
    badge: 'Derivado · No original',
    note: (hint) =>
      `Carácter posterior a Shang (sin original excavado). Descompuesto en radicales atestiguados${hint ? ` (${hint})` : ''}.`,
  },
  ja: {
    badge: '推演・原字なし',
    note: (hint) =>
      `殷代以降の後起字（出土甲骨原字なし）。偏旁部品を既存の考証甲骨文字に分解して参考表示しています${hint ? `（${hint}）` : ''}。`,
  },
  ru: {
    badge: 'Выведено · Не оригинал',
    note: (hint) =>
      `Поздний знак (оригинал эпохи Шан не найден). Разложено на засвидетельствованные графемы для справки${hint ? ` (${hint})` : ''}.`,
  },
};

export function getRadicalDerivation(ch: string): { parts: string[]; hint?: string } | null {
  if (!ch) return null;
  const hit = EXPLICIT_DECOMPOSITIONS[ch];
  if (hit) return { parts: hit.parts, hint: hit.hint };
  return null;
}
