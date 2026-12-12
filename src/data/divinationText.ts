import { LangCode } from '../types/oracle';

interface DivinationCopy {
  modes: [string, string];
  intro: string;
  question: string;
  begin: string;
  split: string;
  hang: string;
  count: string;
  setAside: string;
  recordLine: string;
  line: string;
  round: string;
  piles: string;
  remainders: string;
  remaining: string;
  progress: string;
  ritual: string;
  records: string;
  original: string;
  changed: string;
  explain: string;
  main: string;
  companion: string;
  source: string;
  restart: string;
  lineNames: [string, string, string, string];
}

export const DIVINATION: Record<LangCode, DivinationCopy> = {
  zh: {
    modes: ['商代灼骨', '周易起卦'], intro: '依朱熹《周易本义·筮仪》演示大衍蓍草法。',
    question: '写下这次想问的事', begin: '置一支，以四十九支起筮',
    split: '分为两堆', hang: '从右堆挂一支', count: '两堆各按四支一数', setAside: '取余并合回过揲之策',
    recordLine: '记下这一爻', line: '爻', round: '变', piles: '左堆／右堆', remainders: '左余／右余',
    remaining: '余下蓍策', progress: '已完成的变', ritual: '原书设蓍室、备蓍、焚香命筮。这里以写下问题代行命筮，每轮计数均可查。完成后收蓍。',
    records: '查看十八变记录', original: '本卦', changed: '之卦', explain: '卦象解读',
    main: '主辞', companion: '参读', source: '取辞依据', restart: '重新起卦',
    lineNames: ['老阴 · 变', '少阳', '少阴', '老阳 · 变'],
  },
  en: {
    modes: ['Shang bone divination', 'Zhouyi casting'], intro: 'An interactive yarrow-stalk casting following Zhu Xi’s Instructions for Divination.',
    question: 'Write the question you want to consider', begin: 'Set one aside and begin with forty-nine',
    split: 'Divide into two piles', hang: 'Set one stalk aside from the right', count: 'Count each pile in fours', setAside: 'Set the remainders aside and combine the counted stalks',
    recordLine: 'Record this line', line: 'Line', round: 'Round', piles: 'Left / right pile', remainders: 'Left / right remainder',
    remaining: 'Stalks carried forward', progress: 'Rounds completed', ritual: 'The original instructions prepare a clean space, set out the stalks, offer incense and state the question. Here you state it in writing. The record preserves each count, and the stalks are put away at the end.',
    records: 'Review all eighteen rounds', original: 'Initial hexagram', changed: 'Resulting hexagram', explain: 'Reading the hexagram',
    main: 'Primary text', companion: 'Read alongside', source: 'Reading rule', restart: 'Cast again',
    lineNames: ['Old yin · changing', 'Young yang', 'Young yin', 'Old yang · changing'],
  },
  fr: {
    modes: ['Divination Shang sur os', 'Tirage du Zhouyi'], intro: 'Tirage interactif à l’achillée selon les instructions de Zhu Xi.',
    question: 'Écrivez votre question', begin: 'Mettre une tige à part et commencer avec quarante-neuf',
    split: 'Diviser en deux tas', hang: 'Retirer une tige du tas droit', count: 'Compter chaque tas par quatre', setAside: 'Écarter les restes et réunir les tiges comptées',
    recordLine: 'Inscrire ce trait', line: 'Trait', round: 'Tour', piles: 'Tas gauche / droit', remainders: 'Reste gauche / droit',
    remaining: 'Tiges conservées', progress: 'Tours effectués', ritual: 'Le rite décrit prépare un lieu propre, dispose les tiges, offre de l’encens et formule la question. Ici, vous la formulez par écrit. Chaque compte est conservé et les tiges sont rangées à la fin.',
    records: 'Consulter les dix-huit tours', original: 'Hexagramme initial', changed: 'Hexagramme résultant', explain: 'Lecture de l’hexagramme',
    main: 'Texte principal', companion: 'Texte associé', source: 'Règle de lecture', restart: 'Recommencer le tirage',
    lineNames: ['Vieux yin · mutant', 'Jeune yang', 'Jeune yin', 'Vieux yang · mutant'],
  },
  de: {
    modes: ['Shang-Knochenorakel', 'Zhouyi mit Schafgarbe'], intro: 'Interaktive Schafgarbenmethode nach Zhu Xis Anleitung.',
    question: 'Schreibe deine Frage auf', begin: 'Einen Stängel beiseitelegen und mit neunundvierzig beginnen',
    split: 'In zwei Stapel teilen', hang: 'Einen Stängel vom rechten Stapel ablegen', count: 'Beide Stapel in Vierergruppen zählen', setAside: 'Reste ablegen und gezählte Stängel vereinen',
    recordLine: 'Diese Linie festhalten', line: 'Linie', round: 'Runde', piles: 'Linker / rechter Stapel', remainders: 'Linker / rechter Rest',
    remaining: 'Verbleibende Stängel', progress: 'Abgeschlossene Runden', ritual: 'Die Anleitung beschreibt einen sauberen Ort, vorbereitete Stängel, Weihrauch und das Aussprechen der Frage. Hier wird die Frage geschrieben. Alle Zählungen bleiben sichtbar, am Schluss werden die Stängel weggelegt.',
    records: 'Alle achtzehn Runden ansehen', original: 'Ausgangshexagramm', changed: 'Folgehexagramm', explain: 'Deutung des Hexagramms',
    main: 'Haupttext', companion: 'Ergänzender Text', source: 'Leseregel', restart: 'Neu beginnen',
    lineNames: ['Altes Yin · wandelnd', 'Junges Yang', 'Junges Yin', 'Altes Yang · wandelnd'],
  },
  es: {
    modes: ['Adivinación Shang con hueso', 'Consulta del Zhouyi'], intro: 'Método interactivo de tallos de milenrama según las instrucciones de Zhu Xi.',
    question: 'Escribe tu pregunta', begin: 'Apartar un tallo y empezar con cuarenta y nueve',
    split: 'Dividir en dos montones', hang: 'Apartar un tallo del montón derecho', count: 'Contar cada montón de cuatro en cuatro', setAside: 'Apartar los restos y reunir los tallos contados',
    recordLine: 'Registrar esta línea', line: 'Línea', round: 'Ronda', piles: 'Montón izquierdo / derecho', remainders: 'Resto izquierdo / derecho',
    remaining: 'Tallos que quedan', progress: 'Rondas completadas', ritual: 'El rito original prepara un lugar limpio, dispone los tallos, ofrece incienso y enuncia la pregunta. Aquí se escribe la pregunta. Cada cuenta queda registrada y al final se guardan los tallos.',
    records: 'Ver las dieciocho rondas', original: 'Hexagrama inicial', changed: 'Hexagrama resultante', explain: 'Lectura del hexagrama',
    main: 'Texto principal', companion: 'Lectura complementaria', source: 'Regla de lectura', restart: 'Empezar de nuevo',
    lineNames: ['Yin viejo · mutante', 'Yang joven', 'Yin joven', 'Yang viejo · mutante'],
  },
  ja: {
    modes: ['商代の灼骨', '周易の筮法'], intro: '朱熹『周易本義』「筮儀」に基づく大衍筮法の体験です。',
    question: '今回の問いを書いてください', begin: '一本を置き、四十九本で始める',
    split: '左右二つに分ける', hang: '右から一本を取り分ける', count: '左右を四本ずつ数える', setAside: '余りを除き、数えた筮竹を合わせる',
    recordLine: 'この爻を記録する', line: '爻', round: '変', piles: '左／右の束', remainders: '左／右の余り',
    remaining: '次に使う筮竹', progress: '完了した変', ritual: '原典では場を整え、筮竹を用意し、焚香して問いを述べます。ここでは問いを書いて始めます。各回の計数を残し、終了後に筮竹を収めます。',
    records: '十八変の記録を見る', original: '本卦', changed: '之卦', explain: '卦の読み解き',
    main: '主に読む辞', companion: 'あわせて読む辞', source: '読み方の根拠', restart: 'もう一度起卦する',
    lineNames: ['老陰・変爻', '少陽', '少陰', '老陽・変爻'],
  },
  ru: {
    modes: ['Гадание Шан на кости', 'Гадание по Чжоу И'], intro: 'Интерактивное гадание на стеблях тысячелистника по наставлениям Чжу Си.',
    question: 'Запишите ваш вопрос', begin: 'Отложить один стебель и начать с сорока девяти',
    split: 'Разделить на две кучки', hang: 'Отложить один стебель справа', count: 'Отсчитывать обе кучки по четыре', setAside: 'Отложить остатки и соединить отсчитанные стебли',
    recordLine: 'Записать эту черту', line: 'Черта', round: 'Круг', piles: 'Левая / правая кучка', remainders: 'Левый / правый остаток',
    remaining: 'Оставшиеся стебли', progress: 'Завершённые круги', ritual: 'По древнему уставу очищают место, раскладывают стебли, возжигают благовония и формулируют вопрос. Здесь вы записываете вопрос, каждый подсчёт сохраняется, а в конце стебли убирают.',
    records: 'Просмотреть все восемнадцать кругов', original: 'Исходная гексаграмма', changed: 'Итоговая гексаграмма', explain: 'Толкование гексаграммы',
    main: 'Основной текст', companion: 'Дополнительное чтение', source: 'Правило толкования', restart: 'Гадать заново',
    lineNames: ['Старый инь · перемена', 'Молодой ян', 'Молодой инь', 'Старый ян · перемена'],
  },
};
