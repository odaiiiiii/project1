// services/aiService.js
require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateAIReport(prompt, dataSummary) {
  try {
    const fullPrompt = `${prompt}\n\nHere is the dataset summary:\n${dataSummary}\n`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // أو أي موديل متاح عندك
      contents: fullPrompt,
    });

    // الناتج النصي من AI
    return response.text;
  } catch (err) {
    console.error("Gemini API error:", err);
    throw err;
  }
}

module.exports = generateAIReport;
