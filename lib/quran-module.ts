export interface QuranInsightResult {
  surahName: string;
  ayahNo: string;
  arabicText: string;
  meal: string;
  tafsirSummary: string;
  hikmetNote: string;
  source: string;
  tafsirSource: string;
}

type QuranRecord = QuranInsightResult & {
  topics: string[];
  keywords: string[];
};

const QURAN_RECORDS: QuranRecord[] = [
  {
    surahName: 'Talak',
    ayahNo: '65:3',
    arabicText:
      'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ۚ قَدْ جَعَلَ اللَّهُ لِكُلِّ شَيْءٍ قَدْرًا',
    meal:
      'Kim Allah’a tevekkül ederse, O ona yeter. Şüphesiz Allah emrini yerine getirendir.',
    tafsirSummary:
      'Ayet, tedbir alındıktan sonra kalbin Allah’a dayanmasını emreder. Nüzul bağlamında aile-hukuk süreçlerindeki belirsizliklerde mümine güven telkin eder. Diyanet tefsirinde ilahi takdirin ölçüye bağlı olduğu vurgulanır.',
    hikmetNote:
      'Rızık sadece kazanç değil, kalbin emniyetidir. Tedbir alıp sonucu Allah’a bırakmak kaygıyı dengeler.',
    source: 'Diyanet İşleri Başkanlığı Meali',
    tafsirSource: 'Diyanet Kur’an Yolu Tefsiri (özet)',
    topics: ['rızık', 'tevekkül', 'geçim'],
    keywords: ['rızık', 'rizik', 'para', 'geçim', 'işsizlik', 'maaş', 'borç'],
  },
  {
    surahName: 'Bakara',
    ayahNo: '2:286',
    arabicText:
      'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ',
    meal:
      'Allah hiçbir kimseye gücünün yettiğinden fazlasını yüklemez. Herkesin kazandığı iyilik lehine, kötülük aleyhinedir.',
    tafsirSummary:
      'Bu ayet, sorumluluğun insan kapasitesiyle sınırlı olduğunu bildirir. Nüzul ortamında müminlerin ağır sorumluluk kaygısını yatıştıran bir rahmet beyanı olarak okunur. Diyanet tefsiri, kulun iradesi ve ilahi adalet dengesini öne çıkarır.',
    hikmetNote:
      'Zorluk döneminde bu ayet, yükün sınırsız olmadığını hatırlatır. Sabır ve planlı adım, manevi dayanıklılığı artırır.',
    source: 'Diyanet İşleri Başkanlığı Meali',
    tafsirSource: 'Diyanet Kur’an Yolu Tefsiri (özet)',
    topics: ['zorluk', 'sabır', 'sınav'],
    keywords: ['zor', 'dayanamıyorum', 'sınav', 'bunaldım', 'yük', 'stres'],
  },
  {
    surahName: 'İnşirah',
    ayahNo: '94:5-6',
    arabicText: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    meal:
      'Elbette zorlukla beraber bir kolaylık vardır. Gerçekten zorlukla beraber bir kolaylık vardır.',
    tafsirSummary:
      'Tekrar üslubu, ilahi vaadin kesinliğini pekiştirir. Sure bağlamı Hz. Peygamber’in tebliğ sürecindeki baskılara teselli sunar. Diyanet tefsiri, her güçlüğün içinde veya ardından birden fazla kolaylık imkanı bulunduğunu belirtir.',
    hikmetNote:
      'Tekrar edilen vurgu, umudun kesinliğini öğretir. Her kriz, içinde bir açılış imkanı taşır.',
    source: 'Diyanet İşleri Başkanlığı Meali',
    tafsirSource: 'Diyanet Kur’an Yolu Tefsiri (özet)',
    topics: ['umut', 'zor zaman'],
    keywords: ['umutsuz', 'zor zaman', 'kriz', 'çıkmaz', 'daralma'],
  },
  {
    surahName: 'Taha',
    ayahNo: '20:25-28',
    arabicText:
      'قَالَ رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي',
    meal:
      'Musa dedi ki: Rabbim! Göğsüme genişlik ver. İşimi kolaylaştır. Dilimdeki düğümü çöz ki sözümü anlasınlar.',
    tafsirSummary:
      'Hz. Musa’nın risalet öncesi duası, görev bilinciyle yardım istemenin örneğidir. Bağlam, Firavun’a tebliğ gibi ağır bir sorumluluk öncesindeki hazırlığı anlatır. Diyanet tefsirinde kalp genişliği, iş kolaylığı ve doğru iletişimin birlikte talep edildiği belirtilir.',
    hikmetNote:
      'Sınav, mülakat ve sunum öncesi odak duasıdır. İç ferahlık isteyip emekle devam etmek başarıyı bereketlendirir.',
    source: 'Diyanet İşleri Başkanlığı Meali',
    tafsirSource: 'Diyanet Kur’an Yolu Tefsiri (özet)',
    topics: ['sınav', 'konuşma', 'başarı'],
    keywords: ['sınav', 'mülakat', 'sunum', 'konuşma', 'heyecan', 'okul'],
  },
  {
    surahName: 'İbrahim',
    ayahNo: '14:7',
    arabicText:
      'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ',
    meal:
      'Eğer şükrederseniz elbette size nimetimi artırırım; nankörlük ederseniz azabım gerçekten çok şiddetlidir.',
    tafsirSummary:
      'Ayet, nimetin korunması ve artışını şükür ahlakına bağlar. Nüzul bağlamında İsrailoğulları kıssası üzerinden evrensel bir ilke öğretilir. Diyanet tefsiri, şükrün kalp, dil ve davranış boyutlarını birlikte ele alır.',
    hikmetNote:
      'Şükür, nimeti fark edip doğru kullanmaktır. Bu bilinç, bolluk dönemini israfa değil olgunluğa taşır.',
    source: 'Diyanet İşleri Başkanlığı Meali',
    tafsirSource: 'Diyanet Kur’an Yolu Tefsiri (özet)',
    topics: ['şükür', 'bereket'],
    keywords: ['şükür', 'bereket', 'nimet', 'nankörlük', 'artış'],
  },
  {
    surahName: 'Enbiya',
    ayahNo: '21:87',
    arabicText:
      'وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    meal:
      'Zünnun’u da an; hani öfkelenerek gitmişti de kendisini sıkıştırmayacağımızı sanmıştı. Sonra karanlıklar içinde: Senden başka ilah yoktur, seni tenzih ederim, gerçekten ben zalimlerden oldum diye dua etti.',
    tafsirSummary:
      'Hz. Yunus kıssası, hata sonrası tevbe kapısının açıklığını gösterir. Ayet bağlamında darlık anında tevhid ve istiğfarın kurtarıcı rolü vurgulanır. Diyanet tefsiri, bu duanın samimi dönüşün anahtarı olduğunu belirtir.',
    hikmetNote:
      'Hata sonrası Allah’a dönüş kapısı açıktır. Samimi tevbe, suçluluk döngüsünü onarıcı bir farkındalığa çevirir.',
    source: 'Diyanet İşleri Başkanlığı Meali',
    tafsirSource: 'Diyanet Kur’an Yolu Tefsiri (özet)',
    topics: ['tevbe', 'bunaltı', 'pişmanlık'],
    keywords: ['pişmanım', 'günah', 'bunaldım', 'çaresizim', 'tevbe'],
  },
];

const normalize = (value: string) =>
  value
    .toLocaleLowerCase('tr-TR')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const tokenize = (value: string) => normalize(value).split(' ').filter(word => word.length > 1);

const TOPIC_HINTS: Record<string, string[]> = {
  rizik: ['rızık', 'rizik', 'geçim', 'para', 'borç', 'işsizlik', 'bereket', 'şükür', 'tevekkül'],
  sabir: ['sabır', 'zor', 'zorluk', 'kriz', 'daralma', 'yük', 'umut'],
  sinav: ['sınav', 'okul', 'mülakat', 'sunum', 'başarı', 'heyecan', 'stres'],
  tevbe: ['tevbe', 'pişmanlık', 'günah', 'çaresizlik', 'bunaldım'],
};

function getSemanticBoostTokens(normalizedQuery: string): string[] {
  const boosted: string[] = [];

  if (TOPIC_HINTS.rizik.some(token => normalizedQuery.includes(token))) {
    boosted.push(...TOPIC_HINTS.rizik);
  }
  if (TOPIC_HINTS.sabir.some(token => normalizedQuery.includes(token))) {
    boosted.push(...TOPIC_HINTS.sabir);
  }
  if (TOPIC_HINTS.sinav.some(token => normalizedQuery.includes(token))) {
    boosted.push(...TOPIC_HINTS.sinav);
  }
  if (TOPIC_HINTS.tevbe.some(token => normalizedQuery.includes(token))) {
    boosted.push(...TOPIC_HINTS.tevbe);
  }

  return [...new Set(boosted)];
}

export function searchQuranInsights(query: string): QuranInsightResult[] {
  const normalized = normalize(query);
  if (!normalized) return [];

  const tokens = tokenize(query);
  const semanticTokens = getSemanticBoostTokens(normalized);
  const allTokens = [...new Set([...tokens, ...semanticTokens])];

  const scoredRecords = QURAN_RECORDS.map(item => {
    let score = 0;
    const topicText = item.topics.map(normalize);
    const keywordText = item.keywords.map(normalize);
    const surahText = normalize(item.surahName);

    for (const token of allTokens) {
      if (keywordText.some(keyword => keyword.includes(token))) score += 3;
      if (topicText.some(topic => topic.includes(token))) score += 2;
      if (surahText.includes(token)) score += 4;
      if (item.ayahNo.includes(token)) score += 4;
    }

    if (normalized.includes('rızık') || normalized.includes('rizik')) {
      if (item.ayahNo === '65:3') score += 5;
    }

    return { item, score };
  }).sort((a, b) => b.score - a.score);

  const positiveMatches = scoredRecords.filter(entry => entry.score > 0);
  const topicQuery = /(hakkında|ayetler|konu|tema|ilgili)/i.test(query) || semanticTokens.length > 0;

  const selection = topicQuery
    ? (positiveMatches.length >= 3 ? positiveMatches.slice(0, 3) : scoredRecords.slice(0, 3))
    : positiveMatches.slice(0, 3);

  return selection
    .filter(entry => entry.score > 0 || topicQuery)
    .map(({ item }) => ({
      surahName: item.surahName,
      ayahNo: item.ayahNo,
      arabicText: item.arabicText,
      meal: item.meal,
      tafsirSummary: item.tafsirSummary,
      hikmetNote: item.hikmetNote,
      source: item.source,
      tafsirSource: item.tafsirSource,
    }));
}

export function buildQuranInsightJson(results: QuranInsightResult[]) {
  return results.map(({ surahName, ayahNo, meal, hikmetNote }) => ({
    'Sure Adı': surahName,
    'Ayet No': ayahNo,
    Meal: meal,
    'Hikmet Notu': hikmetNote,
  }));
}

export function formatQuranInsightBlock(item: QuranInsightResult): string {
  const arabic = item.arabicText?.trim() || 'Bu veriye şu an ulaşılamıyor.';
  const meal = item.meal?.trim() || 'Bu veriye şu an ulaşılamıyor.';
  const tafsir = item.tafsirSummary?.trim() || 'Bu veriye şu an ulaşılamıyor.';
  const hikmet = item.hikmetNote?.trim() || 'Bu veriye şu an ulaşılamıyor.';

  return (
    `📖 ${item.surahName} | Ayet: ${item.ayahNo}\n\n` +
    `🟢 ARAPÇA METİN:\n${arabic}\n\n` +
    `🔵 DİYANET MEALİ:\n${meal}\n\n` +
    `📙 DERİNLİKLİ TEFSİR (ÖZET):\n${tafsir}\n\n` +
    `✨ HİKMET NOTU:\n${hikmet}`
  );
}
