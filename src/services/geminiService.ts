
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getWordDetails = async (word: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Hãy phân tích từ tiếng Anh "${word}". Trả về kết quả dưới dạng JSON cho người học tiếng Anh cấp độ cơ bản.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          ipa: { type: Type.STRING, description: "Phiên âm IPA" },
          definition: { type: Type.STRING, description: "Nghĩa tiếng Việt ngắn gọn" },
          example: { type: Type.STRING, description: "Một câu ví dụ đơn giản" },
          category: { type: Type.STRING, enum: ["Noun", "Verb", "Adjective", "Adverb", "Phrase"] }
        },
        required: ["term", "ipa", "definition", "example", "category"]
      }
    }
  });

  return JSON.parse(response.text);
};

export const explainGrammar = async (topic: string) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Giải thích điểm ngữ pháp "${topic}" cho người mới học lại tiếng Anh một cách cực kỳ đơn giản, có ví dụ minh họa và mẹo ghi nhớ. Dùng tiếng Việt.`,
  });

  return response.text;
};

export const generateQuiz = async (words: string[]) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Tạo 3 câu hỏi trắc nghiệm để kiểm tra các từ sau: ${words.join(", ")}.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswer: { type: Type.STRING }
          },
          required: ["question", "options", "correctAnswer"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};
