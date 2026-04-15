import { getDayIndex } from '@/lib/daily-content';

export interface DailyFocus {
  theme: string;
  ayahArabic: string;
  ayahTurkish: string;
  source: string;
  shortTafsir: string;
}

const FOCUS_POOL: DailyFocus[] = [
  {
    theme: 'Sabır',
    ayahArabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    ayahTurkish: 'Şüphesiz Allah sabredenlerle beraberdir.',
    source: 'Bakara 2:153',
    shortTafsir: 'Sabır pasif bekleyiş değil, doğru yolda sebat etmektir. Zorlukta sakin kalıp ibadeti sürdürmek ilahi yardımı çeker.',
  },
  {
    theme: 'Çalışma ve Gayret',
    ayahArabic: 'وَأَنْ لَيْسَ لِلْإِنْسَانِ إِلَّا مَا سَعَى',
    ayahTurkish: 'İnsan için ancak çalıştığının karşılığı vardır.',
    source: 'Necm 53:39',
    shortTafsir: 'Bu ayet emek ahlakını öğretir. Sonuç Allah’tandır; kulun görevi niyetini temizleyip istikrarlı çaba göstermektir.',
  },
  {
    theme: 'Dürüstlük',
    ayahArabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اتَّقُوا اللَّهَ وَكُونُوا مَعَ الصَّادِقِينَ',
    ayahTurkish: 'Ey iman edenler! Allah’tan sakının ve doğrularla beraber olun.',
    source: 'Tevbe 9:119',
    shortTafsir: 'Dürüstlük sadece sözde değil, niyet ve davranışta da bütünlüktür. Doğru çevre seçimi bu ahlakı korur.',
  },
  {
    theme: 'Şükür',
    ayahArabic: 'لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    ayahTurkish: 'Eğer şükrederseniz elbette size nimetimi artırırım.',
    source: 'İbrahim 14:7',
    shortTafsir: 'Şükür nimeti fark edip doğru kullanmaktır. Kalpte şükür huzur, davranışta şükür bereket üretir.',
  },
  {
    theme: 'Merhamet',
    ayahArabic: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِلْعَالَمِينَ',
    ayahTurkish: 'Seni ancak alemlere rahmet olarak gönderdik.',
    source: 'Enbiya 21:107',
    shortTafsir: 'Peygamberi örnek almak, yumuşak dil ve şefkatli davranışla çevreye emniyet vermeyi gerektirir.',
  },
  {
    theme: 'Tevekkül',
    ayahArabic: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    ayahTurkish: 'Kim Allah’a tevekkül ederse O ona yeter.',
    source: 'Talak 65:3',
    shortTafsir: 'Tevekkül, tedbiri bırakmak değil tedbirden sonra kalbi Allah’a dayamaktır. Kaygıyı azaltır, kararlılığı artırır.',
  },
];

export function getDailyFocus(): DailyFocus {
  const index = getDayIndex() % FOCUS_POOL.length;
  return FOCUS_POOL[index];
}

