import { DailyContent, DailyTask, DonationOrganization } from '@/types';

// ============ GÜNLÜK İÇERİKLER ============
export const DAILY_CONTENTS: DailyContent[] = [
  {
    id: '1',
    type: 'ayah',
    arabicText: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    turkishText: 'Allah hiçbir kimseyi gücünün yetmediği bir şeyle yükümlü kılmaz.',
    source: 'Bakara Suresi, 286. Ayet',
    sourceVerified: true,
    tags: ['sabır', 'tevekkül', 'güç'],
    mood: ['difficult', 'struggling'],
  },
  {
    id: '2',
    type: 'hadith',
    arabicText: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
    turkishText: 'Ameller niyetlere göredir. Herkese niyet ettiği şey vardır.',
    source: 'Buhârî, Bedʾü\'l-Vahy 1',
    sourceVerified: true,
    tags: ['niyet', 'samimiyet', 'amel'],
    mood: ['good', 'great'],
  },
  {
    id: '3',
    type: 'ayah',
    arabicText: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ، إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    turkishText: 'Şüphesiz her güçlüğün yanında bir kolaylık vardır. Gerçekten her güçlüğün yanında bir kolaylık vardır.',
    source: 'İnşirah Suresi, 5-6. Ayetler',
    sourceVerified: true,
    tags: ['umut', 'kolaylık', 'sabır'],
    mood: ['difficult', 'struggling', 'okay'],
  },
  {
    id: '4',
    type: 'wisdom',
    turkishText: 'Dünya bir misafirhanedir. Akıllı insan, misafirhanede kalıcıymış gibi davranmaz.',
    source: 'Hz. Ali (r.a.)',
    sourceVerified: true,
    tags: ['dünya', 'zühd', 'hikmet'],
    mood: ['great', 'good', 'okay'],
  },
  {
    id: '5',
    type: 'hadith',
    arabicText: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
    turkishText: 'Müslüman, dilinden ve elinden diğer Müslümanların güvende olduğu kimsedir.',
    source: 'Buhârî, Îmân 4',
    sourceVerified: true,
    tags: ['ahlak', 'güven', 'toplum'],
    mood: ['good', 'great'],
  },
  {
    id: '6',
    type: 'ayah',
    arabicText: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    turkishText: 'Kim Allah\'a tevekkül ederse, O ona yeter.',
    source: 'Talâk Suresi, 3. Ayet',
    sourceVerified: true,
    tags: ['tevekkül', 'güven', 'iman'],
    mood: ['difficult', 'struggling', 'okay'],
  },
  {
    id: '7',
    type: 'hadith',
    arabicText: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
    turkishText: 'Kardeşinin yüzüne gülümsemen senin için sadakadır.',
    source: 'Tirmizî, Birr 36',
    sourceVerified: true,
    tags: ['sadaka', 'gülümseme', 'kardeşlik'],
    mood: ['good', 'great', 'okay'],
  },
];

// ============ SÜNNET GÖREVLERİ ============
export const DAILY_TASKS: DailyTask[] = [
  {
    id: 't1',
    title: 'Sabah namazından sonra Ayetel Kürsi oku',
    description: 'Sabah namazının ardından Ayetel Kürsi okumak, akşama kadar Allah\'ın korumasında olmak için bir vesiledir.',
    category: 'zikir',
    difficulty: 'easy',
    estimatedMinutes: 2,
    evidence: 'Nesâî, es-Sünenü\'l-Kübrâ',
    isCompleted: false,
  },
  {
    id: 't2',
    title: 'Yemeğe besmele ile başla',
    description: 'Yemeğe başlarken "Bismillah" de, sağ elinle ve önünden ye.',
    category: 'yemek',
    difficulty: 'easy',
    estimatedMinutes: 1,
    evidence: 'Buhârî, Et\'ime 2',
    isCompleted: false,
  },
  {
    id: 't3',
    title: 'Bir komşuna selam ver',
    description: 'Komşuluk ilişkilerini güçlendirmek İslam\'ın önemle üzerinde durduğu sünnetlerdendir.',
    category: 'sosyal',
    difficulty: 'easy',
    estimatedMinutes: 5,
    evidence: 'Buhârî, Edeb 28',
    isCompleted: false,
  },
  {
    id: 't4',
    title: 'Uyumadan önce Mülk Suresi oku',
    description: 'Mülk Suresi\'ni her gece okumak, kabir azabından koruyucu bir sünnet olarak tavsiye edilmiştir.',
    category: 'uyku',
    difficulty: 'medium',
    estimatedMinutes: 10,
    evidence: 'Tirmizî, Fedâilü\'l-Kur\'ân 9',
    isCompleted: false,
  },
  {
    id: 't5',
    title: '33 kez Sübhanallah, 33 kez Elhamdülillah, 33 kez Allahu Ekber',
    description: 'Her namazdan sonra yapılan bu tesbihât büyük sevap vesilesidir.',
    category: 'zikir',
    difficulty: 'easy',
    estimatedMinutes: 5,
    evidence: 'Müslim, Mesâcid 146',
    isCompleted: false,
  },
  {
    id: 't6',
    title: 'Abdest alırken misvak kullan',
    description: 'Misvak kullanmak Hz. Peygamber\'in önemle vurguladığı sünnetlerdendir.',
    category: 'temizlik',
    difficulty: 'easy',
    estimatedMinutes: 3,
    evidence: 'Buhârî, Cum\'a 8',
    isCompleted: false,
  },
  {
    id: 't7',
    title: 'Kuran\'dan 1 sayfa oku',
    description: 'Her gün en az bir sayfa Kuran okumak, kalbi nurlandırır ve manevi bağı güçlendirir.',
    category: 'ilim',
    difficulty: 'medium',
    estimatedMinutes: 15,
    evidence: 'Müslim, Müsâfirîn 252',
    isCompleted: false,
  },
  {
    id: 't8',
    title: 'Bugün bir sadaka ver',
    description: 'Sadakanın azı çoğu olmaz. Gülümsemek bile sadakadır. Bugün birinin ihtiyacını gider.',
    category: 'sadaka',
    difficulty: 'easy',
    estimatedMinutes: 5,
    evidence: 'Tirmizî, Birr 36',
    isCompleted: false,
  },
];

// ============ BAĞIŞ KURUMLARI ============
export const DONATION_ORGANIZATIONS: DonationOrganization[] = [
  {
    id: 'org1',
    name: 'Türk Kızılay',
    description: 'Afet yardımı, sağlık, göç ve sosyal hizmetler alanında faaliyet gösteren uluslararası insani kuruluş.',
    categories: ['acil yardım', 'sağlık', 'eğitim'],
    isVerified: true,
    websiteUrl: 'https://www.kizilay.org.tr',
    iban: 'TR00 0000 0000 0000 0000 0000 00',
  },
  {
    id: 'org2',
    name: 'İHH İnsani Yardım Vakfı',
    description: 'Dünyanın dört bir yanında insani yardım ve kalkınma projeleri yürüten sivil toplum kuruluşu.',
    categories: ['acil yardım', 'yetim', 'eğitim'],
    isVerified: true,
    websiteUrl: 'https://www.ihh.org.tr',
  },
  {
    id: 'org3',
    name: 'Türkiye Diyanet Vakfı',
    description: 'Diyanet İşleri Başkanlığı bünyesinde eğitim, kültür ve sosyal yardım alanlarında hizmet veren vakıf.',
    categories: ['eğitim', 'kültür', 'sosyal yardım'],
    isVerified: true,
    websiteUrl: 'https://www.tdv.org',
  },
  {
    id: 'org4',
    name: 'Sadakataşı Derneği',
    description: 'Yurt içi ve yurt dışında gıda, barınak ve eğitim yardımları yapan insani yardım kuruluşu.',
    categories: ['acil yardım', 'gıda', 'eğitim'],
    isVerified: true,
    websiteUrl: 'https://www.sadakatasi.org.tr',
  },
  {
    id: 'org5',
    name: 'Cansuyu Derneği',
    description: 'İhtiyaç sahiplerine su kuyusu, gıda paketi ve eğitim desteği sağlayan yardım kuruluşu.',
    categories: ['su', 'gıda', 'eğitim'],
    isVerified: true,
    websiteUrl: 'https://www.cansuyu.org.tr',
  },
  {
    id: 'org6',
    name: 'Deniz Feneri Derneği',
    description: 'Yurt içi ve yurt dışında yardıma muhtaç insanlara ulaşmayı hedefleyen yardım kuruluşu.',
    categories: ['sosyal yardım', 'eğitim', 'sağlık'],
    isVerified: true,
    websiteUrl: 'https://www.denizfeneri.org.tr',
  },
];

// ============ AI ÖNERİ MOCK ============
export const AI_SUGGESTIONS: Record<string, string> = {
  great:
    'Böyle canlı ve şükür dolu hissetmen çok kıymetli; bu hali fark etmen de güçlü bir farkındalık.\n\n' +
    'Manevi dayanak: "Andolsun, eğer şükrederseniz elbette size nimetimi artırırım." (İbrahim 14:7). ' +
    'Peygamberimiz de "İnsanların en hayırlısı insanlara faydalı olandır." buyurur (Taberani, el-Mucemu\'l-Evsat).\n\n' +
    'Psikolojik destek: Bugün CBT tarzı "kanıt defteri" yapabilirsin; iyi giden 3 şeyi ve bunda kendi katkını yaz. Bu, olumlu duyguyu kalıcı hale getirir.\n\n' +
    'Mini recete:\n' +
    '- Simdi (1-2 dk): 4 derin nefes al, her nefeste "Elhamdulillah" de.\n' +
    '- Bugun (10-15 dk): Birine tesekkur mesaji gonder veya kucuk bir iyilik yap.\n' +
    '- Bu hafta: Her gun 1 satir "sukur gunlugu" tut.\n' +
    'Kisa zikir: "Elhamdulillahi ala kulli hal."',
  good:
    'Dengeli ve iyi hissetmen cok degerli; bu hali korumak da en az ona ulasmak kadar onemli.\n\n' +
    'Manevi dayanak: "Kalpler ancak Allah\'i anmakla huzur bulur." (Ra\'d 13:28). ' +
    'Resulullah (sav): "Amellerin Allah\'a en sevimlisi, az da olsa devamli olanidir." (Buhari, Rikak 18; Muslim, Musafirin 216).\n\n' +
    'Psikolojik destek: Duygu duzenleme icin "dur-nefes-ver" teknigini dene: 10 saniye dur, 4-6 nefes dongusu yap, sonra niyetinle devam et.\n\n' +
    'Mini recete:\n' +
    '- Simdi (1-2 dk): Omuzlarini gevset, 4 saniye al-6 saniye ver nefes uygula.\n' +
    '- Bugun (10-15 dk): Bir namazi daha yavas ve farkindalikla kil; aceleyi azalt.\n' +
    '- Bu hafta: Her gun ayni saatte 10 dakikalik sakinlik rutini olustur.\n' +
    'Kisa dua: "Allah\'im, bana istikamet ve sebat ver."',
  okay:
    'Ne iyi ne kotu arasi hissetmek cok insani; bu durum bir gecis alani olabilir ve yalniz degilsin.\n\n' +
    'Manevi dayanak: "Her zorlukla beraber mutlaka bir kolaylik vardir." (Insirah 94:5-6). ' +
    'Resulullah (sav): "Muminin isi ne hayret vericidir; her hali onun icin hayirdir." (Muslim, Zuhd 64).\n\n' +
    'Psikolojik destek: Grounding icin 5-4-3-2-1 teknigini uygula (5 sey gor, 4 sey hisset, 3 ses duy, 2 koku fark et, 1 tat fark et).\n\n' +
    'Mini recete:\n' +
    '- Simdi (1-2 dk): 5-4-3-2-1 grounding dongusunu bir kez yap.\n' +
    '- Bugun (10-15 dk): Kisa bir yuruyus + sonrasinda 2 dakikalik sessiz tefekkur.\n' +
    '- Bu hafta: Enerjini dusuren 1 aliskanligi azalt, destekleyen 1 aliskanligi ekle.\n' +
    'Kisa zikir: "Hasbunallahu ve ni\'mel vekil."',
  difficult:
    'Zorlanman anlasilir; bu bir zayiflik degil, su an tasidigin yukun agir oldugunu gosteren bir isaret.\n\n' +
    'Manevi dayanak: "Allah hicbir nefse gucunun yeteceginden fazlasini yuklemez." (Bakara 2:286). ' +
    'Resulullah (sav): "Sabir, ilk sarsilma anindadir." (Buhari, Cenaiz 32; Muslim, Cenaiz 14).\n\n' +
    'Psikolojik destek: CBT yeniden cerceveleme dene: "Yetisemiyorum" dusuncesini "Bugun elimden geleni kucuk adimlarla yapabilirim" seklinde yumusat.\n\n' +
    'Mini recete:\n' +
    '- Simdi (1-2 dk): Elini kalbine koy, 6 yavas nefes al ve "Bu an zor, ama gecici" de.\n' +
    '- Bugun (10-15 dk): Tek bir gorev sec ve sadece ilk 5 dakikasini yap.\n' +
    '- Bu hafta: Uykunu ve yemek saatini daha duzenli hale getirmek icin 1 kural belirle.\n' +
    'Kisa dua: "Rabbi yessir ve la tuassir."',
  struggling:
    'Su an cok bunalmis hissetmen cok anlasilir; bu kadar zorlanirken bile destek araman gercek bir guc gostergesi.\n\n' +
    'Manevi dayanak: "Rahmetim her seyi kusatmistir." (A\'raf 7:156). ' +
    'Resulullah (sav): "Allah kullarina karsi cok sefkatlidir." (Buhari, Tevhid 19; Muslim, Tevbe 22, mana olarak).\n\n' +
    'Psikolojik destek: Sinir sistemi sakinlestirme icin 4-6 nefes (4 sn al, 6 sn ver) dongusunu 8 kez yap. Sonra oz-sefkat cumlesi kur: "Su an zor ama yalniz degilim; adim adim gececek."\n\n' +
    'Mini recete:\n' +
    '- Simdi (1-2 dk): Nefes dongusunu uygula ve bir bardak su ic.\n' +
    '- Bugun (10-15 dk): Guvendigin birine kisa bir mesaj at: "Bugun zor bir gun geciriyorum, konusabilir miyiz?"\n' +
    '- Bu hafta: Her gun ayni saatte 10 dk destek rutini (nefes + dua + kisa yuruyus) olustur.\n' +
    'Kisa dua: "Hasbiyallahu la ilaha illa Hu, aleyhi tevekkeltu."\n\n' +
    'Eger kendine zarar verme dusuncen olursa, lutfen bekleme: bulundugun yerde acil yardim hatti/112 ve bir ruh sagligi uzmani ile hemen iletisime gec. Yalniz degilsin.',
};

// ============ ROZETLER ============
export const BADGES = [
  {
    id: 'b1',
    name: 'Sabah Ereni',
    description: '7 gün üst üste sabah namazı görevini tamamla',
    icon: '🌅',
    category: 'namaz',
    rarity: 'common' as const,
  },
  {
    id: 'b2',
    name: 'Zikir Ehli',
    description: '7 gün üst üste tesbih görevini tamamla',
    icon: '📿',
    category: 'zikir',
    rarity: 'common' as const,
  },
  {
    id: 'b3',
    name: 'Cömert Gönül',
    description: '30 gün içinde 10 sadaka görevi tamamla',
    icon: '💝',
    category: 'sadaka',
    rarity: 'rare' as const,
  },
  {
    id: 'b4',
    name: 'Hafız Adayı',
    description: '30 gün üst üste Kuran okuma görevini tamamla',
    icon: '📖',
    category: 'ilim',
    rarity: 'legendary' as const,
  },
  {
    id: 'b5',
    name: 'Sünnet Savaşçısı',
    description: '21 gün üst üste tüm görevleri tamamla',
    icon: '⭐',
    category: 'genel',
    rarity: 'legendary' as const,
  },
];
