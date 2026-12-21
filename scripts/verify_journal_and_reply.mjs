import fs from 'node:fs';
import { buildJournalScene } from '../src/utils/journalScene';
import { analyzeAndBuildOracleReply } from '../src/utils/oracleReply';
import { getLocationTime } from '../src/utils/geoAndIntent';
import { lookupStandardGlyph } from '../src/utils/glyphDictionary';
import { formatDateKey, listDiaryEntriesByDate, saveDiaryEntry } from '../src/utils/diaryArchive';
import { compareVersions } from '../src/utils/appUpdater';
import { buildQuestionSpecificVerdict, classifyQuestionTopic } from '../src/utils/divinationAnswer';
import { DAILY_TIMELINE, getTodaysArtifact } from '../src/data/dailyCurated';
import { getMonthlyTheme } from '../src/data/monthlyThemes';
import {
  awardExcavationPass,
  excavatePastDate,
  getCalendarWallet,
  markTodayDiscovered,
  resetCalendarArchiveForTest,
} from '../src/utils/calendarArchive';

const corpusArr = JSON.parse(fs.readFileSync('d:/安阳APP设计/public/data/oracleCorpus.json', 'utf-8'));
const corpusMap = new Map();
for (const item of corpusArr) {
  if (item.char && !corpusMap.has(item.char)) corpusMap.set(item.char, item);
}

const CASES = [
  // [text, lang, expectedCategory, expectedSceneCharsSubset]
  ['我的领导又骂我了', 'zh', 'workplace_scold', ['君', '噪', '臣']],
  ['跟人吵架了气死我了', 'zh', 'anger_unfair', []],
  ['今天不开心', 'zh', 'comfort_sad', []],
  ['一点也不快乐', 'zh', 'comfort_sad', []],
  ['今天并没有很顺利', 'zh', 'comfort_sad', []],
  ['没有下雨，今天好开心！', 'zh', 'joy_encourage', ['喜']],
  ['早上挨了领导骂，但晚上朋友请吃饭好开心', 'zh', 'joy_encourage', ['喜']],
  ['加班到半夜好累啊', 'zh', 'fatigue_rest', ['困']],
  ['连续失眠两天睡不着', 'zh', 'insomnia_night', []],
  ['发烧感冒头好疼', 'zh', 'illness_care', []],
  ['我想哭，好委屈', 'zh', 'comfort_sad', ['哭']],
  ['分手了，心里空落落的', 'zh', 'heartbreak_miss', []],
  ['好迷茫，不知道该不该辞职', 'zh', 'confused_crossroads', []],
  ['明天就要面试考试了好紧张', 'zh', 'study_exam', []],
  ['考试没过挂科了好难受', 'zh', 'comfort_sad', []],
  ['今天发工资啦！还拿了奖金', 'zh', 'wealth_career', ['貝']],
  ['恋爱一周年纪念日，好幸福', 'zh', 'love_sweet', []],
  ['明天坐飞机去成都旅行', 'zh', 'travel_journey', []],
  ['下暴雨没带伞淋湿了', 'zh', 'weather_rain', ['雨']],
  ['今天我生日，新的一年开始了', 'zh', 'new_beginning', []],
  ['周末泡了一壶好茶在家看书', 'zh', 'feast_cozy', []],
  ['清晨与朋友喝茶看书，今天好开心！', 'zh', 'joy_encourage', ['友', '饮', '喜']],
  ['周末和好朋友一起聚会聊天', 'zh', 'companionship', ['友']],
  ['月光下看见一只狗，但没有下雨。后来下雨了，河里有鱼。', 'zh', 'nature_wonder', ['月', '犬', '雨', '河', '魚']],
  ['唉呀妈呀绝了', 'zh', 'calm_mindful', ['心']],
  ['My boss scolded me at work today', 'en', 'workplace_scold', ['君', '噪']],
  ['I am not happy today', 'en', 'comfort_sad', []],
  ['Failed the exam today and feeling down', 'en', 'comfort_sad', []],
  ['I did not see rain, so happy!', 'en', 'joy_encourage', ['喜']],
  ['I am exhausted from overtime', 'en', 'fatigue_rest', ['困']],
  ['Insomnia again, I cannot sleep at all', 'en', 'insomnia_night', []],
  ['Flying to Kyoto on vacation tomorrow', 'en', 'travel_journey', []],
  ['Got praised by my team, excited!', 'en', 'joy_encourage', ['喜']],
  ['Je ne suis pas heureux aujourd’hui', 'fr', 'comfort_sad', []],
  ['Mon patron m’a grondé', 'fr', 'workplace_scold', ['君', '噪']],
  ['Ich bin heute nicht glücklich', 'de', 'comfort_sad', []],
  ['Hoy no estoy feliz', 'es', 'comfort_sad', []],
  ['今日は嬉しくないです', 'ja', 'comfort_sad', []],
  ['上司に叱られて悲しい', 'ja', 'workplace_scold', ['尹', '噪']],
  ['Меня сегодня отругал начальник, мне грустно', 'ru', 'workplace_scold', ['君', '噪']],
  ['Я сегодня сдал экзамен и очень рад', 'ru', 'study_exam', ['册', '喜']],
];

let failed = 0;
for (const [text, lang, expCat, expChars] of CASES) {
  const reply = analyzeAndBuildOracleReply(text, lang);
  const scene = buildJournalScene(text, lang, corpusMap);
  const allChars = scene.beats.flatMap((b) => b.glyphs.map((g) => g.glyph.char));
  const missingReplyGlyphs = reply.chars.filter((c) => !corpusMap.has(c));

  if (reply.category !== expCat) {
    console.error(`FAIL [Reply] "${text}" (${lang}): expected ${expCat}, got ${reply.category}`);
    failed++;
  }
  if (allChars.length === 0) {
    console.error(`FAIL [Scene Empty] "${text}" (${lang}) produced 0 glyphs!`);
    failed++;
  }
  for (const ch of expChars) {
    if (!allChars.includes(ch)) {
      console.error(`FAIL [Scene Char] "${text}" (${lang}) missing expected "${ch}". Got: [${allChars.join(', ')}]`);
      failed++;
    }
  }
  if (missingReplyGlyphs.length > 0) {
    console.error(`FAIL [Corpus Missing] Reply chars missing: ${missingReplyGlyphs}`);
    failed++;
  }
}

// Verify timezone helper on NYC vs Tokyo vs Anyang
const sampleUtc = new Date('2026-12-11T22:45:00Z'); // Dec 11 17:45 NYC vs Dec 12 06:45 Anyang
const nyc = getLocationTime({ name: 'New York', lat: 40.71, lng: -74.0, timezone: 'America/New_York' }, null, sampleUtc);
const anyang = getLocationTime({ name: 'Anyang', lat: 36.12, lng: 114.31, timezone: 'Asia/Shanghai' }, null, sampleUtc);
if (nyc.day !== 11 || anyang.day !== 12) {
  console.error('FAIL [Timezone]', { nycDay: nyc.day, anyangDay: anyang.day });
  failed++;
}

// Verify Standard Oracle Glyph Dictionary covers reply & scene glyphs without empty etymology
for (const ch of ['亡', '禍', '安', '君', '噪', '臣', '宿', '夢', '休', '寧', '月', '犬', '河', '魚']) {
  for (const l of ['zh', 'en', 'fr', 'de', 'es', 'ja', 'ru']) {
    const info = lookupStandardGlyph(ch, l, corpusMap);
    if (!info.gloss[l] || !info.etymology[l]) {
      console.error(`FAIL [GlyphDict] Missing ${ch} (${l})`);
      failed++;
    }
  }
}

// Verify multiple entries saved under the same dateKey
const testDate = formatDateKey(2026, 11, 11);
await saveDiaryEntry({
  dateKey: testDate,
  createdAt: 1000,
  timeLabel: '09:15',
  ganZhi: '己未日',
  cityLabel: 'Anyang (Yinxu), CN',
  distanceLabel: '0 km',
  lang: 'zh',
  sentence: '早安，去殷墟散步',
  scene: buildJournalScene('早安，去殷墟散步', 'zh', corpusMap),
  replyCategory: 'nature_wonder',
});
await saveDiaryEntry({
  dateKey: testDate,
  createdAt: 2000,
  timeLabel: '22:40',
  ganZhi: '己未日',
  cityLabel: 'Anyang (Yinxu), CN',
  distanceLabel: '0 km',
  lang: 'zh',
  sentence: '晚上喝茶看书好开心',
  scene: buildJournalScene('晚上喝茶看书好开心', 'zh', corpusMap),
  replyCategory: 'joy_encourage',
});
const sameDay = await listDiaryEntriesByDate(testDate);
if (sameDay.length !== 2 || sameDay[0].timeLabel !== '22:40') {
  console.error('FAIL [DiaryArchive]', sameDay);
  failed++;
}

if (
  compareVersions('1.0.1', '1.0.0') <= 0 ||
  compareVersions('v1.2.0', '1.1.9') <= 0 ||
  compareVersions('1.0.0', '1.0.0') !== 0
) {
  console.error('FAIL [VersionCompare]');
  failed++;
}

// Verify question-specific divination topics & weather/question answers in all 7 languages
if (
  classifyQuestionTopic('今天会下雨吗？') !== 'rain' ||
  classifyQuestionTopic('我想问生子顺利吗') !== 'pregnancy_child' ||
  classifyQuestionTopic('适合向她表白吗') !== 'love_confess' ||
  classifyQuestionTopic('Сдам ли я экзамен?') !== 'exam_study'
) {
  console.error('FAIL [DivinationTopicClassification]');
  failed++;
}
const sampleWeather = { tempC: 18, rainProb: 80, precipMm: 2.5, weatherCode: 61, conditionKey: 'rain', isDay: true, fetchedAt: Date.now() };
for (const l of ['zh', 'en', 'fr', 'de', 'es', 'ja', 'ru']) {
  const wAns = buildQuestionSpecificVerdict({
    question: 'Will it rain today?',
    polarity: 'auspicious',
    lang: l,
    weather: sampleWeather,
    cityName: 'Anyang',
    system: 'pyromancy',
    basisDetail: { zh: 'basis', en: 'basis', fr: 'basis', de: 'basis', es: 'basis', ja: 'basis', ru: 'basis' },
  });
  if (!wAns.headline.includes('80')) {
    console.error(`FAIL [DivinationWeather] ${l}:`, wAns.headline);
    failed++;
  }
}

// Verify Zero-Overlap Calendar Timeline & 12 Monthly Exhibition Halls
if (DAILY_TIMELINE.length < 1095) {
  console.error('FAIL [CalendarTimeline] Expected >= 1095 unique daily exhibits, got', DAILY_TIMELINE.length);
  failed++;
}
const seenTimelineChars = new Set();
for (let i = 0; i < DAILY_TIMELINE.length; i++) {
  const item = DAILY_TIMELINE[i];
  if (seenTimelineChars.has(item.char)) {
    console.error(`FAIL [CalendarOverlap] Duplicate char "${item.char}" at dayIndex=${i}`);
    failed++;
  }
  seenTimelineChars.add(item.char);
  if (!corpusMap.has(item.char)) {
    console.error(`FAIL [CalendarCorpus] Missing char "${item.char}" from oracleCorpus at dayIndex=${i}`);
    failed++;
  }
  for (const l of ['zh', 'en', 'fr', 'de', 'es', 'ja', 'ru']) {
    if (!item.title[l] || !item.reflection[l] || !item.artifactNote[l]) {
      console.error(`FAIL [CalendarI18n] Missing ${l} field on "${item.char}" (dayIndex=${i})`);
      failed++;
    }
  }
}

// Verify Nov 2026 vs Dec 2026 have zero overlapping characters or titles and distinct monthly themes
const novChars = new Set();
const decChars = new Set();
for (let d = 1; d <= 30; d++) {
  novChars.add(getTodaysArtifact(new Date(2026, 10, d)).char);
}
for (let d = 1; d <= 31; d++) {
  decChars.add(getTodaysArtifact(new Date(2026, 11, d)).char);
}
const novDecOverlap = [...novChars].filter((c) => decChars.has(c));
if (novChars.size !== 30 || decChars.size !== 31 || novDecOverlap.length > 0) {
  console.error('FAIL [NovDecOverlap]', { novSize: novChars.size, decSize: decChars.size, overlap: novDecOverlap });
  failed++;
}
if (getMonthlyTheme(11).title.zh === getMonthlyTheme(12).title.zh) {
  console.error('FAIL [MonthlyTheme] Nov and Dec themes must be distinct');
  failed++;
}

// Verify Scheme B Excavation Pass rules
resetCalendarArchiveForTest();
const simToday = '2026-12-21';
let w = getCalendarWallet(simToday);
if (w.totalPasses !== 2 || w.dailyFreeRemaining !== 2) {
  console.error('FAIL [SchemeB Init]', w);
  failed++;
}
// Today is free to reveal
w = markTodayDiscovered(simToday);
if (w.totalPasses !== 2 || !w.discoveredDates.has(simToday)) {
  console.error('FAIL [SchemeB FreeToday]', w);
  failed++;
}
// Timezone bounce should not double-grant today
w = getCalendarWallet('2026-12-20');
w = getCalendarWallet(simToday);
if (w.dailyFreeRemaining !== 2) {
  console.error('FAIL [SchemeB AntiDoubleGrant]', w);
  failed++;
}
// Excavate two past days -> hits 0 passes -> third fails
const r1 = excavatePastDate('2026-11-18', simToday);
const r2 = excavatePastDate('2026-11-19', simToday);
const r3 = excavatePastDate('2026-11-20', simToday);
if (!r1.ok || !r2.ok || r3.ok || r3.reason !== 'no_passes') {
  console.error('FAIL [SchemeB SpendPasses]', { r1: r1.ok, r2: r2.ok, r3 });
  failed++;
}
// Divination + Journal rewards (max 2/day each)
const d1 = awardExcavationPass('divination', simToday);
const d2 = awardExcavationPass('divination', simToday);
const d3 = awardExcavationPass('divination', simToday);
const j1 = awardExcavationPass('journal', simToday);
if (!d1.awarded || !d2.awarded || d3.awarded || !j1.awarded || j1.wallet.totalPasses !== 3) {
  console.error('FAIL [SchemeB Rewards]', { d1: d1.awarded, d2: d2.awarded, d3: d3.awarded, j1: j1.awarded, total: j1.wallet.totalPasses });
  failed++;
}
const r4 = excavatePastDate('2026-11-20', simToday);
if (!r4.ok || !r4.wallet.discoveredDates.has('2026-11-20')) {
  console.error('FAIL [SchemeB SpendAfterEarn]', r4);
  failed++;
}

console.log(`Verification complete: ${CASES.length} semantic/reply cases + ${DAILY_TIMELINE.length} unique daily exhibits + Scheme B + archive + semver passed=${failed === 0}, failures=${failed}`);
if (failed > 0) process.exit(1);
