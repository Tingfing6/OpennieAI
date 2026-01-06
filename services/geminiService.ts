
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction, Account, Category } from "../types";

// Always use new GoogleGenAI({ apiKey: process.env.API_KEY }) strictly
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFinancialInsights = async (
  transactions: Transaction[],
  accounts: Account[],
  categories: Category[],
  query: string
) => {
  const context = `
    User Transactions: ${JSON.stringify(transactions)}
    User Accounts: ${JSON.stringify(accounts)}
    Categories: ${JSON.stringify(categories)}
    
    Current Date: ${new Date().toISOString().split('T')[0]}
  `;

  // Correctly using ai.models.generateContent with both model name and prompt
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `
      You are Opennie, an intelligent financial advisor. Based on the following context, answer the user's query or provide financial advice.
      Keep it professional, helpful, and concise. Use markdown for formatting.
      
      Context: ${context}
      User Query: ${query}
    `,
    config: {
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
    }
  });

  // Extracting text using the .text property (not a method)
  return response.text;
};

export const analyzeSpendingTrends = async (transactions: Transaction[]) => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these transactions and provide 3 actionable bullet points to save money: ${JSON.stringify(transactions)}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.STRING
        }
      }
    }
  });

  try {
    // Correctly accessing the .text property
    return JSON.parse(response.text || '[]');
  } catch (e) {
    return ["Review your monthly subscriptions", "Cut down on dining out", "Create a budget for leisure activities"];
  }
};
