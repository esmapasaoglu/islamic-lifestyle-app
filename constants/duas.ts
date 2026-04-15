import { DuaCategory, DuaEntry } from '@/types';

export const DUA_CATEGORIES: { id: 'hepsi' | DuaCategory; label: string }[] = [
  { id: 'hepsi', label: 'Hepsi' },
  { id: 'cevsenul-kebir', label: 'Cevşen-ül Kebir' },
  { id: 'peygamber-dualari', label: "Kur'an'daki Peygamber Duaları" },
  { id: 'esma-zikirleri', label: 'Günlük Esma-ül Hüsna Zikirleri' },
  { id: 'zor-zaman-dualari', label: 'Zor Zaman Duaları' },
];

export const DUA_ARCHIVE: DuaEntry[] = [
  {
    id: 'dua-1',
    title: 'Cevşen-ül Kebir - Rahmet Kapısı',
    category: 'cevsenul-kebir',
    arabicText: 'يَا مَنْ اَرْجُوهُ لِكُلِّ خَيْرٍ وَآمَنُ سَخَطَهُ عِنْدَ كُلِّ شَرٍّ',
    transcription: 'Ya men ercuhu likulli hayrin ve amenu sakhatuhu inde kulli sharrin.',
    deepMeaning:
      'Kul, her hayrın yalnız Allah’ın lütfundan geldiğini itiraf eder. Bu dua, korku ve ümit dengesini kurar; insana "kontrol bende değil ama Rabbim beni görür" şuurunu verir.',
    source: 'Cevşen-ül Kebir, başlangıç bölümü',
    useCases: ['belirsizlik', 'gelecek kaygısı', 'iç huzur'],
    keywords: ['kaygı', 'gelecek', 'belirsizlik', 'huzur', 'korku'],
  },
  {
    id: 'dua-2',
    title: 'Cevşen-ül Kebir - Korunma Nidası',
    category: 'cevsenul-kebir',
    arabicText: 'سُبْحَانَكَ يَا لاَ اِلٰهَ اِلَّا اَنْتَ الْاَمَانَ الْاَمَانَ خَلِّصْنَا مِنَ النَّارِ',
    transcription: 'Subhaneke ya la ilahe illa ente, el-eman el-eman, hallisna minen nar.',
    deepMeaning:
      'İnsan kendi yetersizliğini fark ederek ilahi emana sığınır. Bu teslimiyet, panik ve suçluluk duygusunu yumuşatır; kalbe emniyet ve tevbe ümidi verir.',
    source: 'Cevşen-ül Kebir, tekrar cümlesi',
    useCases: ['korku', 'günah yükü', 'gece huzursuzluğu'],
    keywords: ['korku', 'suçluluk', 'tevbe', 'korunma', 'gece'],
  },
  {
    id: 'dua-3',
    title: 'Hz. Musa Duası (Taha 25-28)',
    category: 'peygamber-dualari',
    arabicText:
      'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي اَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي',
    transcription:
      'Rabbi ishrah li sadri ve yessir li emri vehlul uqdaten min lisani yefqahu qawli.',
    deepMeaning:
      'Bu dua sadece konuşma kolaylığı değil, zihinsel açıklık ve iç genişlik talebidir. Özellikle sınav, sunum ve mülakat öncesinde zihni dağınıklıktan toparlayıp odak kazandırır.',
    source: "Kur'an-ı Kerim, Taha Suresi 25-28",
    useCases: ['sınav', 'mülakat', 'sunum', 'konuşma heyecanı'],
    keywords: ['sınav', 'mülakat', 'sunum', 'stres', 'heyecan', 'okul'],
  },
  {
    id: 'dua-4',
    title: 'Hz. Yunus Duası (Enbiya 87)',
    category: 'peygamber-dualari',
    arabicText: 'لَا اِلٰهَ اِلَّا اَنْتَ سُبْحَانَكَ اِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    transcription: 'La ilahe illa ente subhaneke inni kuntu minez-zalimin.',
    deepMeaning:
      'Daralmış kalpte tevhit bilincini yeniden kurar: "Çaresizlikte bile Allah var." Kul kusurunu kabul ederek ilahi rahmete yönelir; bu da umutsuzluk yerine arınma hissi doğurur.',
    source: "Kur'an-ı Kerim, Enbiya Suresi 87",
    useCases: ['bunalmışlık', 'pişmanlık', 'çaresizlik'],
    keywords: ['bunaldım', 'çaresizim', 'pişmanım', 'günah', 'sıkıntı', 'daralma'],
  },
  {
    id: 'dua-5',
    title: 'Hz. Eyyub Duası (Enbiya 83)',
    category: 'peygamber-dualari',
    arabicText: 'اَنِّي مَسَّنِيَ الضُّرُّ وَاَنْتَ اَرْحَمُ الرَّاحِمِينَ',
    transcription: 'Enni messeniyed-durru ve ente erhamur-rahimin.',
    deepMeaning:
      'Acıyı inkâr etmeden Allah’a arz etmenin en zarif örneğidir. Hastalık veya uzun süren zorluklarda sabrı, merhamet ümidiyle birlikte taşımayı öğretir.',
    source: "Kur'an-ı Kerim, Enbiya Suresi 83",
    useCases: ['hastalık', 'şifa', 'uzun sınavlar'],
    keywords: ['hastayım', 'şifa', 'ağrı', 'hasta', 'sabır', 'tedavi'],
  },
  {
    id: 'dua-6',
    title: 'Ya Fettah - Açılış ve Kolaylık Zikri',
    category: 'esma-zikirleri',
    arabicText: 'يَا فَتَّاحُ',
    transcription: 'Ya Fettah.',
    deepMeaning:
      'Kapalı görünen yolların Allah tarafından açılabileceğini hatırlatır. Zihni "tıkanmışlık" hissinden çıkarır, yeni ihtimallere kalbi hazırlar.',
    source: 'Esma-ül Hüsna zikri',
    useCases: ['iş başvurusu', 'sınav hazırlığı', 'karar anı'],
    keywords: ['iş', 'mülakat', 'sınav', 'tıkanma', 'kapı', 'fırsat'],
  },
  {
    id: 'dua-7',
    title: 'Ya Rezzak - Rızık ve Bereket Zikri',
    category: 'esma-zikirleri',
    arabicText: 'يَا رَزَّاقُ',
    transcription: 'Ya Rezzak.',
    deepMeaning:
      'Rızkın yalnızca maaş değil, emniyet, huzur ve helal bereket olduğunu hatırlatır. Gelecek kaygısını azaltıp tevekkül bilinci güçlendirir.',
    source: 'Esma-ül Hüsna zikri',
    useCases: ['maddi sıkıntı', 'işsizlik', 'bereket talebi'],
    keywords: ['para', 'borç', 'işsizlik', 'maddi', 'rızık', 'geçim'],
  },
  {
    id: 'dua-8',
    title: 'Ya Selam - İç Huzur Zikri',
    category: 'esma-zikirleri',
    arabicText: 'يَا سَلَامُ',
    transcription: 'Ya Selam.',
    deepMeaning:
      'Kalbin kırık parçalarını sakinlikte birleştiren bir zikirdir. Anksiyete, panik ve iç çatışma anlarında nefesle birlikte tekrarlandığında sinir sistemini yatıştırır.',
    source: 'Esma-ül Hüsna zikri',
    useCases: ['kaygı', 'panik', 'uyku öncesi sakinleşme'],
    keywords: ['anksiyete', 'panik', 'huzursuzluk', 'uyuyamıyorum', 'stres', 'kalp çarpıntısı'],
  },
  {
    id: 'dua-9',
    title: 'Rabbi Yessir Duası',
    category: 'zor-zaman-dualari',
    arabicText: 'رَبِّ يَسِّرْ وَلَا تُعَسِّرْ رَبِّ تَمِّمْ بِالْخَيْرِ',
    transcription: 'Rabbi yessir ve la tuassir, rabbi temmim bil hayr.',
    deepMeaning:
      'Zor görünen süreci "adım adım kolaylaştır" niyetiyle Allah’a emanet eder. Hedefe değil sürece odaklanmayı sağlar; aceleciliği yatıştırır.',
    source: 'Mecmuatü’l-Ezkar',
    useCases: ['sınav haftası', 'yoğun iş', 'evrak süreçleri'],
    keywords: ['zor', 'yetişemiyorum', 'sınav haftası', 'yoğunluk', 'stres', 'yorgunluk'],
  },
  {
    id: 'dua-10',
    title: 'Hasbunallahu ve Ni’mel Vekil',
    category: 'zor-zaman-dualari',
    arabicText: 'حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيلُ',
    transcription: "Hasbunallahu ve ni'mel vekil.",
    deepMeaning:
      'Kontrol edemediğin meseleleri Allah’a vekalet etmenin ifadesidir. Özellikle korku, haksızlık ve baskı anında iç dayanıklılığı yükseltir.',
    source: "Kur'an-ı Kerim, Al-i İmran 173",
    useCases: ['haksızlık', 'korku', 'gelecek baskısı'],
    keywords: ['korkuyorum', 'haksızlık', 'baskı', 'gelecek', 'endişe'],
  },
];

const CATEGORY_WEIGHTS: Record<DuaCategory, number> = {
  'cevsenul-kebir': 1,
  'peygamber-dualari': 1.1,
  'esma-zikirleri': 1,
  'zor-zaman-dualari': 1.15,
};

const normalizeText = (text: string) =>
  text
    .toLocaleLowerCase('tr-TR')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export function getSmartMatchedDua(userSituation: string): DuaEntry | null {
  const normalizedInput = normalizeText(userSituation);
  if (!normalizedInput) {
    return null;
  }

  const tokens = normalizedInput.split(' ').filter(token => token.length > 1);
  let bestScore = 0;
  let bestMatch: DuaEntry | null = null;

  for (const dua of DUA_ARCHIVE) {
    let score = 0;

    const titleNorm = normalizeText(dua.title);
    const useCaseNorm = dua.useCases.map(normalizeText);

    for (const token of tokens) {
      if (dua.keywords.some(keyword => normalizeText(keyword).includes(token))) {
        score += 4;
      }

      if (titleNorm.includes(token)) {
        score += 2;
      }

      if (useCaseNorm.some(useCase => useCase.includes(token))) {
        score += 2;
      }
    }

    if (normalizedInput.includes('sınav') && dua.id === 'dua-3') {
      score += 5;
    }

    score *= CATEGORY_WEIGHTS[dua.category];

    if (score > bestScore) {
      bestScore = score;
      bestMatch = dua;
    }
  }

  return bestScore > 0 ? bestMatch : null;
}
