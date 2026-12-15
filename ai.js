require("dotenv").config();

async function askAI(question) {
  const apiKey = process.env.AI_API_KEY;

  if (!apiKey) {
    return "لسه خدمة الذكاء الاصطناعي مش متوصلة.";
  }

  try {
    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: process.env.AI_MODEL || "gpt-4.1-mini",
          input: question
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error?.message || "AI request failed");
    }

    return data.output_text || "مش قادر أجاوب دلوقتي.";
  } catch (error) {
    console.error("AI Error:", error.message);
    return "حصلت مشكلة، حاول تاني.";
  }
}

module.exports = { askAI };