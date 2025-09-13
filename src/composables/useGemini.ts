import { ref } from 'vue';

const GEMINI_API_KEY = (import.meta as any).env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

export interface EcoAnalysis {
  category: 'chiqindilar' | 'suv' | 'havo' | 'umumiy';
  severity: 'past' | 'o\'rta' | 'yuqori';
  score: number;
  recommendations: string[];
  description: string;
}

export interface ImageAnalysis {
  summary: string;
  objects: string[];
}

export function useGemini() {
  const loading = ref(false);
  const error = ref<string | null>(null);

  const analyzeEcoReport = async (
    description: string, 
    location?: string, 
    imageBase64?: string
  ): Promise<EcoAnalysis> => {
    loading.value = true;
    error.value = null;

    try {
      // Haqiqiy Gemini API chaqiruv
      const prompt = `
        Ekologik muammo haqida ma'lumot tahlili:
        
        Tavsif: ${description}
        Joylashuv: ${location || 'Noma\'lum'}
        
        Quyidagi JSON formatida javob bering:
        {
          "category": "chiqindilar yoki suv yoki havo yoki umumiy",
          "severity": "past yoki o'rta yoki yuqori",
          "score": 1-100 oralig'ida raqam (muammoning jiddiyligiga qarab),
          "recommendations": ["tavsiya 1", "tavsiya 2", "tavsiya 3"],
          "description": "Muammo haqida qisqacha tahlil"
        }
        
        Mezonlar:
        - chiqindilar: plastik, qog', axlat, chiqindi
        - suv: ifloslanish, kimyoviy moddalar, daryo
        - havo: tutun, gaz, ifloslanish, dim
        - umumiy: boshqa ekologik muammolar
        
        Bal berish:
        - 10-30: kichik muammo
        - 31-60: o'rta muammo  
        - 61-100: jiddiy muammo
      `;

      const requestBody: any = {
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      };

      // Agar rasm mavjud bo'lsa, uni ham qo'shish
      if (imageBase64) {
        requestBody.contents[0].parts.push({
          inline_data: {
            mime_type: "image/jpeg",
            data: imageBase64
          }
        });
        requestBody.contents[0].parts[0].text += "\n\nYuklangan rasm ham tahlil qilinsin.";
      }

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`Gemini API xatolik: ${response.status}`);
      }

      const data = await response.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!content) {
        throw new Error('Gemini javob bermadi');
      }

      // JSON ni parse qilish
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('JSON format topilmadi');
      }

      const analysis = JSON.parse(jsonMatch[0]) as EcoAnalysis;
      console.log('Gemini AI tahlil natijasi:', analysis);
      
      return analysis;

    } catch (e: any) {
      console.error('Gemini tahlil xatoligi:', e);
      error.value = e.message;
      
      // Fallback: oddiy tahlil
      console.log('Fallback tahlil ishlatilmoqda...');
      return getFallbackAnalysis(description);
    } finally {
      loading.value = false;
    }
  };

  const getFallbackAnalysis = (description: string): EcoAnalysis => {
    const text = description.toLowerCase();
    
    let category: EcoAnalysis['category'] = 'umumiy';
    let score = 30;
    
    if (text.includes('plastik') || text.includes('qog') || text.includes('axlat') || text.includes('chiqindi')) {
      category = 'chiqindilar';
      score = 45;
    } else if (text.includes('suv') || text.includes('daryo') || text.includes('iflos') || text.includes('kirli')) {
      category = 'suv';
      score = 55;
    } else if (text.includes('havo') || text.includes('tutun') || text.includes('gaz') || text.includes('dim')) {
      category = 'havo';
      score = 50;
    }

    // Text uzunligiga qarab ball qo'shish
    if (text.length > 50) score += 10;
    if (text.length > 100) score += 5;

    // Joylashuv ma'lumoti bo'lsa bonus
    if (text.includes('toshkent') || text.includes('shahar') || text.includes('mahalla')) {
      score += 5;
    }

    const severity: EcoAnalysis['severity'] = score > 60 ? 'yuqori' : score > 35 ? 'o\'rta' : 'past';

    const recommendations = [
      'Mahalliy hokimiyatga xabar bering',
      'Atrofdagilarni ogohlantiring',
      'Tozalash ishlariga qatnashing'
    ];

    // Kategoriya asosida maxsus tavsiyalar
    if (category === 'chiqindilar') {
      recommendations.push('Chiqindilarni to\'g\'ri saralash');
      recommendations.m('Qayta ishlash markaziga olib boring');
    } else if (category === 'suv') {
      recommendations.push('Suv sifatini tekshiring');
      recommendations.push('Ifloslanish manbayini aniqlang');
    } else if (category === 'havo') {
      recommendations.push('Niqob kiyish tavsiya etiladi');
      recommendations.push('Transport vositalarini kamaytirishga harakat qiling');
    }

    return {
      category,
      severity,
      score: Math.min(score, 100), // maksimal 100 ball
      recommendations: recommendations.slice(0, 4), // maksimal 4 ta tavsiya
      description: `AI tahlili: ${description.substring(0, 100)}...`
    };
  };

  const analyzeImage = async (imageBase64: string): Promise<ImageAnalysis> => {
    loading.value = true;
    error.value = null;

    try {
      const prompt = `
        Berilgan rasmni tahlil qiling va undagi asosiy elementlar va umumiy vaziyat haqida o'zbek tilida qisqacha ma'lumot bering.
        
        Quyidagi JSON formatida javob bering:
        {
          "summary": "Rasmdagi umumiy vaziyat haqida qisqacha tavsif.",
          "objects": ["asosiy narsa 1", "asosiy narsa 2", "asosiy narsa 3"]
        }
      `;

      const requestBody: any = {
        contents: [{
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: "image/jpeg",
                data: imageBase64
              }
            }
          ]
        }]
      };

      const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`Gemini API xatolik: ${response.status}`);
      }

      const data = await response.json();
      const content = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!content) {
        throw new Error('Gemini javob bermadi');
      }
      
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('JSON format topilmadi');
      }

      const analysis = JSON.parse(jsonMatch[0]) as ImageAnalysis;
      console.log('Rasm tahlili natijasi:', analysis);
      
      return analysis;

    } catch (e: any) {
      console.error('Rasm tahlilida xatolik:', e);
      error.value = e.message;
      throw e; // xatolikni keyingi blokga o'tkazish
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    error,
    analyzeEcoReport,
    analyzeImage
  };
}