
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const suggestCategory = async (description) => {

    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',

        contents: `You are an expense categorization assistant.

        Categorize this expense description: "${description}"

        Choose exactly ONE category from:
        Food, Utilities, Transportation, Entertainment,
        Personal, Family, Work, Other.

        Return only the category name.
        Do not explain your answer.`
    });

    return response.text.trim();
};

module.exports = {
    suggestCategory
};
