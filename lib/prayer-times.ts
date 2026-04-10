// Sufi App — Aladhan API ile ezan vakitleri

export interface PrayerTimesResponse {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export async function fetchPrayerTimes(
  lat: number,
  lon: number,
  madhab: string = 'hanafi'
): Promise<PrayerTimesResponse> {
  const school = madhab === 'hanafi' ? 1 : 0;
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();

  const url = `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${lat}&longitude=${lon}&method=13&school=${school}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    const timings = data.data.timings;
    return {
      Fajr: timings.Fajr,
      Sunrise: timings.Sunrise,
      Dhuhr: timings.Dhuhr,
      Asr: timings.Asr,
      Maghrib: timings.Maghrib,
      Isha: timings.Isha,
    };
  } catch (error) {
    console.error('Ezan vakitleri alınamadı:', error);
    // Fallback — İstanbul default vakitleri
    return {
      Fajr: '04:32',
      Sunrise: '06:12',
      Dhuhr: '13:08',
      Asr: '16:41',
      Maghrib: '19:58',
      Isha: '21:32',
    };
  }
}

export function getPrayerIcon(prayer: string): string {
  const icons: Record<string, string> = {
    Fajr: '🌅',
    Sunrise: '🌄',
    Dhuhr: '☀️',
    Asr: '🌇',
    Maghrib: '🌆',
    Isha: '🌙',
  };
  return icons[prayer] || '🕌';
}

export function getPrayerNameTr(prayer: string): string {
  const names: Record<string, string> = {
    Fajr: 'İmsak',
    Sunrise: 'Güneş',
    Dhuhr: 'Öğle',
    Asr: 'İkindi',
    Maghrib: 'Akşam',
    Isha: 'Yatsı',
  };
  return names[prayer] || prayer;
}

export function timeStringToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function getCurrentPrayerIndex(times: PrayerTimesResponse): number {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const prayerOrder = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;

  for (let i = prayerOrder.length - 1; i >= 0; i--) {
    const prayerMinutes = timeStringToMinutes(times[prayerOrder[i]]);
    if (currentMinutes >= prayerMinutes) {
      return i;
    }
  }
  return 5; // After Isha (next day)
}

export function getNextPrayer(times: PrayerTimesResponse): { name: string; time: string; remainingMinutes: number } {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const prayerOrder = ['Fajr', 'Sunrise', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'] as const;

  for (const prayer of prayerOrder) {
    const prayerMinutes = timeStringToMinutes(times[prayer]);
    if (prayerMinutes > currentMinutes) {
      return {
        name: getPrayerNameTr(prayer),
        time: times[prayer],
        remainingMinutes: prayerMinutes - currentMinutes,
      };
    }
  }

  // After Isha — next is tomorrow's Fajr
  const fajrMinutes = timeStringToMinutes(times.Fajr);
  const remaining = (24 * 60 - currentMinutes) + fajrMinutes;
  return {
    name: getPrayerNameTr('Fajr'),
    time: times.Fajr,
    remainingMinutes: remaining,
  };
}

export function formatRemainingTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) {
    return `${h}s ${m}dk`;
  }
  return `${m}dk`;
}
