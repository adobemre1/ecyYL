
import { GoogleGenAI, Type } from "@google/genai";

// Strictly adhering to the naming and initialization rules.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Analyzes a trend and generates high-performance YouTube SEO data.
 * Optimized for low-latency using gemini-3-flash-preview.
 */
export const analyzeTrendAndGenerateSEO = async (trendTitle: string, category: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `High-Performance YouTube Automation SEO Task:
      Trend: "${trendTitle}"
      Category: "${category}"
      
      Requirements:
      1. CTR-Optimized Titles (5 options)
      2. Meta-Description with SEO hooks
      3. 20 Ranking Tags
      4. Visual Hook strategies for Thumbnail
      5. Viral Sentiment Analysis (Score 0-100)`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            titles: { type: Type.ARRAY, items: { type: Type.STRING } },
            description: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
            thumbnailHooks: { type: Type.ARRAY, items: { type: Type.STRING } },
            viralScore: { type: Type.NUMBER }
          },
          required: ["titles", "description", "tags", "thumbnailHooks", "viralScore"]
        }
      }
    });
    
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini High-Perf Analysis Error:", error);
    return null;
  }
};

/**
 * Generates batches of high-retention automation strategies.
 */
export const generateStrategiesBatch = async (batchNumber: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate batch #${batchNumber} of high-performance YouTube automation strategies. 
      Focus on niches with high RPM and Creative Commons availability.
      Output exactly 10 unique strategies with precise prompts.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              niche: { type: Type.STRING },
              strategyName: { type: Type.STRING },
              hook: { type: Type.STRING },
              editorPrompt: { type: Type.STRING },
              targetAudience: { type: Type.STRING }
            },
            required: ["niche", "strategyName", "hook", "editorPrompt", "targetAudience"]
          }
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Strategy Generation Error:", error);
    return [];
  }
};
