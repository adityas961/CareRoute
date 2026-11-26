const History = require('../models/History');
const { GoogleGenAI, Type } = require('@google/genai');

let ai;
if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

exports.analyzeSymptoms = async (req, res) => {
    const { symptoms } = req.body;
    if (!symptoms) return res.status(400).json({ error: "No symptoms provided" });

    if (!ai) {
        console.error("AI is undefined! GEMINI_API_KEY was:", process.env.GEMINI_API_KEY);
        return res.status(500).json({ error: "AI client not initialized" });
    }

    const prompt = `
    You are an AI medical assistant. A user has reported the following symptoms:
    "${symptoms}"
    
    Provide relatable solutions for the medical condition, some home remedies, suggest over-the-counter medicines, and give a brief reasoning on why this condition might be happening based on the symptoms.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        condition_guess: { type: Type.STRING },
                        reasoning: { type: Type.STRING },
                        medicines: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        },
                        solutions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        },
                        home_remedies: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        },
                        disclaimer: { type: Type.STRING }
                    },
                    required: [
                        "condition_guess",
                        "reasoning",
                        "medicines",
                        "solutions",
                        "home_remedies",
                        "disclaimer"
                    ]
                }
            }
        });
        
        const resultData = JSON.parse(response.text);

        const newHistory = new History({
            userId: req.user.userId,
            type: 'symptom',
            input_text: symptoms,
            result_data: resultData
        });
        await newHistory.save();

        res.json(resultData);
    } catch (error) {
        console.error("analyzeSymptoms error:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.getQuestions = (req, res) => {
    const questions = [
        {id: 1, text: "How many hours of sleep do you get on average?", options: ["Less than 5", "5-6", "7-8", "More than 8"]},
        {id: 2, text: "How often do you exercise?", options: ["Rarely", "1-2 times a week", "3-4 times a week", "Daily"]},
        {id: 3, text: "How many glasses of water do you drink daily?", options: ["Less than 3", "3-5", "6-8", "More than 8"]},
        {id: 4, text: "How often do you consume fast food or processed meals?", options: ["Daily", "Few times a week", "Rarely", "Never"]},
        {id: 5, text: "How would you rate your daily stress levels?", options: ["Very High", "High", "Moderate", "Low"]},
        {id: 6, text: "How much screen time do you have outside of work?", options: ["More than 4 hours", "2-4 hours", "1-2 hours", "Less than 1 hour"]},
        {id: 7, text: "How often do you take breaks during long periods of sitting?", options: ["Never", "Rarely", "Every few hours", "Every hour"]}
    ];
    res.json(questions);
};

exports.analyzeRoutine = async (req, res) => {
    const { answers } = req.body;
    
    if (!ai) return res.status(500).json({ error: "AI client not initialized" });

    const prompt = `
    You are an AI health coach. A user has answered a routine questionnaire:
    ${JSON.stringify(answers)}
    
    Evaluate their daily routine. Provide:
    1. An overall score out of 100.
    2. A breakdown of scores (out of 100) for 4 categories: "Sleep", "Activity", "Diet", "Stress".
    3. 3-4 specific recommendations to improve their routine.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        overall_score: { type: Type.INTEGER },
                        category_scores: {
                            type: Type.OBJECT,
                            properties: {
                                Sleep: { type: Type.INTEGER },
                                Activity: { type: Type.INTEGER },
                                Diet: { type: Type.INTEGER },
                                Stress: { type: Type.INTEGER }
                            },
                            required: ["Sleep", "Activity", "Diet", "Stress"]
                        },
                        recommendations: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        }
                    },
                    required: ["overall_score", "category_scores", "recommendations"]
                }
            }
        });
        
        const resultData = JSON.parse(response.text);

        const newHistory = new History({
            userId: req.user.userId,
            type: 'routine',
            answers: answers,
            result_data: resultData
        });
        await newHistory.save();

        res.json(resultData);
    } catch (error) {
        console.error("analyzeRoutine error:", error);
        res.status(500).json({ error: error.message });
    }
};

exports.getHistory = async (req, res) => {
    try {
        const history = await History.find({ userId: req.user.userId }).sort({ createdAt: -1 });
        res.json(history);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};