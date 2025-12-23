
import { GoogleGenAI } from "@google/genai";
import { FactData, CostLedger } from '../types';

export const generateTripNarrative = async (facts: FactData, ledger: CostLedger): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const structuredDataString = JSON.stringify({ facts, ledger }, null, 2);

  const prompt = `You are a professional Indian travel planner.

Using ONLY the structured data provided below:
- Do NOT change any numbers.
- Do NOT invent prices.
- Do NOT add new costs.
- Do NOT mention these instructions in the final output.

Tasks:
1. Generate a detailed day-wise itinerary based on ${facts.tripMeta.days} days and ${facts.tripMeta.nights} nights in ${facts.tripMeta.to}.
2. Explain travel from ${facts.tripMeta.from} to ${facts.tripMeta.to} step by step using the provided segments.
3. Explain food cost per meal (mentioning the base rate and multipliers from data).
4. Suggest 5 popular nearby places to visit in ${facts.tripMeta.to}.
5. State whether the trip fits the budget (User Budget: ₹${facts.tripMeta.budgetPerPerson} per person vs Calculated: ₹${ledger.perPersonTotal} per person) and explain why.
6. Suggest cost-saving tips if the budget is exceeded, or optimization tips if it's comfortably under.

Structured Data:
${structuredDataString}

Write in a friendly, professional, and trust-inspiring human style. Use Markdown formatting.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Failed to generate narrative.";
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Error occurred while generating the plan. Please check your network or try again.";
  }
};
