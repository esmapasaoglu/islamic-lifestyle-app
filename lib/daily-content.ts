/**
 * Sufi App — Günlük İçerik Motoru
 * Ayet, hadis ve görevlerin her gün saat 00:00'da değişmesini sağlar.
 */

// Günün index'ini hesapla (yılın kaçıncı günü olduğunu döner)
export function getDayIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = Number(now) - Number(start);
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

/**
 * Verilen listeden günün index'ine göre bir öğe seçer.
 * Liste uzunluğu dolduğunda başa döner (modulo).
 */
export function getDailyItem<T>(items: T[]): T {
  if (!items || items.length === 0) return null as any;
  const index = getDayIndex() % items.length;
  return items[index];
}
