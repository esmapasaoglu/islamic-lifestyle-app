/**
 * Sufi App — Tarih Yardımcı Fonksiyonları
 * Miladi ve Hicri takvim formatlaması sağlar.
 */

export function getTurkishDate(): string {
  return new Date().toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getHijriDate(): string {
  try {
    // Saudi Arabia locale provides best Islamic calendar support in modern engines
    return new Date().toLocaleDateString('ar-SA-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  } catch (error) {
    console.warn('Hijri date formatting failed, falling back to Turkish Miladi:', error);
    return getTurkishDate();
  }
}
