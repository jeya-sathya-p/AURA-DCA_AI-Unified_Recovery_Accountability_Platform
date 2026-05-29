
import { GoogleGenAI, Type } from "@google/genai";
import { RecoveryIntelligenceScore, RiskCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAuraInsights = async (caseData: any): Promise<RecoveryIntelligenceScore> => {
  const prompt = `
    ACT AS: Senior Debt Recovery Strategist.
    TASK: Analyze a collection case and generate a Recovery Intelligence Score (RIS).
    
    DATA: ${JSON.stringify(caseData)}
    
    CRITERIA:
    1. Probability: 0.0 (Impossible) to 1.0 (Certain).
    2. Category: LOW, MEDIUM, or HIGH risk.
    3. Suggested SLA: Dynamic strategy (e.g., 'Soft-Touch Reminder', 'Aggressive 7-Day', 'Legal Immediate').
    4. Reasoning: 3 highly specific, data-driven bullet points.
    
    Return strictly JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            probability: { type: Type.NUMBER },
            category: { type: Type.STRING, enum: Object.values(RiskCategory) },
            suggestedSLA: { type: Type.STRING },
            reasoning: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["probability", "category", "suggestedSLA", "reasoning"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result as RecoveryIntelligenceScore;
  } catch (error) {
    console.error("Gemini API Error:", error);
    // Fallback logic for demo stability
    return {
      probability: 0.5,
      category: RiskCategory.MEDIUM,
      suggestedSLA: "Standard Follow-up",
      reasoning: ["Analysis service interrupted", "Defaulting to safety protocol"]
    };
  }
};
