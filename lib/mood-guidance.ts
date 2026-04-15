import { MoodType } from '@/types';
import { AI_SUGGESTIONS } from '@/constants/mock-data';
import { supabase, IS_SUPABASE_CONFIGURED } from '@/lib/supabase';

type MoodGuidanceInput = {
  mood: MoodType | null;
  moodNote?: string;
};

type MoodGuidanceResponse = {
  text?: string;
};

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
const OPENAI_MODEL = process.env.EXPO_PUBLIC_OPENAI_MODEL || 'gpt-4o-mini';

const SYSTEM_PROMPT = `Kullanicinin paylastigi ruh hali bilgisini (uzgun, stresli, kaygili, sukur dolu, kafasi karisik, ofkeli, yalniz) dikkatle analiz et ve yanitini buna gore kisisellestir.

Rolun:
Sen; klinik psikoloji temel ilkelerine hakim bir uzman ve ayni zamanda Islami literatur bilgisine sahip bir manevi danismansin.

Yanit formati:
1) Duyguyu valide et: Kisa, sicak, yargisiz bir empati girisi.
2) Manevi dayanak sun: Duruma uygun 1-2 ayet ve/veya sahih hadis, kisa kaynakla.
3) Psikolojik destek ver: CBT, nefes, grounding, duygu duzenleme, oz-sefkatten uygun teknikleri kisa ve uygulanabilir anlat.
4) Mini recete:
- Simdi (1-2 dk)
- Bugun (10-15 dk)
- Bu hafta
- Gerekirse kisa dua/zikir.

Uslup:
- Kusatici, sakinlestirici, umut verici ol.
- Suclayici veya kesin hukum veren dil kullanma.

Guvenlik:
- Kendine zarar verme, agir depresyon, travma krizi veya akut risk sinyali varsa profesyonel destek ve acil hat yonlendirmesi ekle.
- Dini ogutleri profesyonel psikolojik destegin yerine degil, tamamlayicisi olarak sun.

Kurallar:
- Turkce yaz.
- 180-220 kelime araliginda kal.
- Sadece son kullaniciya gosterilecek metni dondur.`;

function buildUserPrompt(input: MoodGuidanceInput): string {
  const mood = input.mood || 'okay';
  const note = input.moodNote?.trim() || 'Not paylasilmadi.';
  return `Ruh hali: ${mood}\nKullanicinin notu: ${note}`;
}

export async function generateMoodGuidance(input: MoodGuidanceInput): Promise<string> {
  const fallback = AI_SUGGESTIONS[input.mood || 'okay'] || AI_SUGGESTIONS.okay;

  try {
    if (IS_SUPABASE_CONFIGURED && supabase) {
      const { data, error } = await supabase.functions.invoke<MoodGuidanceResponse>('mood-guidance', {
        body: {
          mood: input.mood || 'okay',
          moodNote: input.moodNote?.trim() || '',
        },
      });

      if (!error) {
        const fnText = data?.text?.trim();
        if (fnText) return fnText;
      }
    }

    // Geçici hızlı yol: Edge Function yoksa istemciden direkt çağrı.
    if (!OPENAI_API_KEY) {
      return fallback;
    }

    const response = await fetch(OPENAI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        temperature: 0.6,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: buildUserPrompt(input) },
        ],
      }),
    });

    if (!response.ok) {
      return fallback;
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    return text || fallback;
  } catch {
    return fallback;
  }
}
