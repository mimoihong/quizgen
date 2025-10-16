const { Configuration, OpenAIApi } = require("openai");

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY, // store key in .env
});

const openai = new OpenAIApi(configuration);

async function generateQuestions(topic, subject, grade, count = 15) {
  const prompt = `
Generate ${count} multiple choice questions for grade ${grade} ${subject} on topic "${topic}".
Format output as JSON array with fields: question, options (array of 4), answer.
`;

  const response = await openai.createChatCompletion({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });

  const text = response.data.choices[0].message.content;

  try {
    const questions = JSON.parse(text);
    return questions;
  } catch (err) {
    console.error("Error parsing AI response:", err);
    return [];
  }
}

module.exports = { generateQuestions };
