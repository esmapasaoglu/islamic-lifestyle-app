const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';
const OPENAI_MODEL = Deno.env.get('OPENAI_MODEL') || 'gpt-4o-mini';
const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY') || '';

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

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (!OPENAI_API_KEY) {
    return new Response(JSON.stringify({ error: 'OPENAI_API_KEY is missing.' }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }

  try {
    const body = await req.json();
    const mood = body?.mood || 'okay';
    const moodNote = (body?.moodNote || '').toString().trim();
    const userPrompt = `Ruh hali: ${mood}\nKullanicinin notu: ${moodNote || 'Not paylasilmadi.'}`;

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
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return new Response(JSON.stringify({ error: errorText }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content?.trim() || '';

    return new Response(JSON.stringify({ text }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
