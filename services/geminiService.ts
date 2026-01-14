
import { GoogleGenAI, Type } from "@google/genai";

const getAIClient = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getIslamicGuidance = async (query: string) => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "أنت عالم إسلامي وباحث مطلع. قدم إجابات بناءً على المصادر الأصيلة مثل القرآن الكريم والسنة النبوية. حافظ على نبرة هادئة وداعمة باللغة المطلوبة.",
        tools: [{ googleSearch: {} }]
      },
    });
    return {
      text: response.text,
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Gemini API error:", error);
    return { text: "Error fetching response.", sources: [] };
  }
};

export const translateUIKeys = async (targetLang: string, keys: Record<string, string>) => {
  const ai = getAIClient();
  try {
    const prompt = `Translate the following UI labels into ${targetLang}. 
    Labels: ${JSON.stringify(keys)}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: Object.keys(keys).reduce((acc: any, key) => {
            acc[key] = { type: Type.STRING };
            return acc;
          }, {})
        }
      }
    });
    
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Translation error:", error);
    return null;
  }
};

export const getDailyInspiration = async () => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate a daily Islamic inspiration message.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ayahArabic: { type: Type.STRING },
            ayahEnglish: { type: Type.STRING },
            reference: { type: Type.STRING },
            reflection: { type: Type.STRING },
          },
          required: ["ayahArabic", "ayahEnglish", "reference", "reflection"],
        }
      }
    });
    return JSON.parse(response.text.trim());
  } catch (error) {
    return {
      ayahArabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
      ayahEnglish: "For indeed, with hardship [will be] ease.",
      reference: "94:5",
      reflection: "God's promise of ease is true."
    };
  }
};

export const getAdventureContent = async (surahName: string, ageGroup: string, style: string) => {
  const ai = getAIClient();
  try {
    const prompt = `أنت معلم قرآني متميز. قدم محتوى تعليمي تفاعلي لسورة ${surahName} مخصص لـ ${ageGroup}. 
    الأسلوب المطلوب: ${style}.
    يجب أن يتضمن الرد آية محورية واحدة هامة من السورة ليقوم المتعلم بحفظها واختبارها صوتباً. 
    تأكد من كتابة الآية بالتشكيل الصحيح والكامل كما في المصحف.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            lesson: { type: Type.STRING },
            ayah: { type: Type.STRING, description: "الآية المحورية المختارة للتعلم والحفظ" },
            task: { type: Type.STRING },
            reflection: { type: Type.STRING },
          },
          required: ["title", "lesson", "ayah", "task", "reflection"],
        }
      }
    });
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Adventure content error:", error);
    throw error;
  }
};

export const getHadithKnowledge = async (query: string) => {
  const ai = getAIClient();
  try {
    const prompt = `ابحث عن الأحاديث النبوية المتعلقة بـ: "${query}". استند للمصادر الموثوقة فقط.`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hadithText: { type: Type.STRING, description: "نص الحديث بالشكل والضبط" },
            explanation: { type: Type.STRING, description: "شرح ميسر وعميق للمعاني" },
          },
          required: ["hadithText", "explanation"],
        }
      }
    });
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Hadith knowledge error:", error);
    throw error;
  }
};

export const getAyahTafsir = async (ayahText: string, surahName: string, ayahNumber: number) => {
  const ai = getAIClient();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain this Ayah: "${ayahText}" from Surah ${surahName}, #${ayahNumber}.`,
    });
    return response.text || "No tafsir found.";
  } catch (error) {
    return "Error fetching tafsir.";
  }
};
