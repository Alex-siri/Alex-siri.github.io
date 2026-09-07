require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function test() {
  try {
    console.log("Key loaded:", !!process.env.GEMINI_API_KEY);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Say hi'
    });
    console.log("Success! Response is:", typeof response.text === 'function' ? response.text() : response.text);
  } catch(e) {
    console.error("Error:", e);
  }
}
test();
