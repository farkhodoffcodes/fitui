import { GoogleGenAI } from "@google/genai";
import { UserData, DailyStats } from "../types";

export const generateHealthInsight = async (user: UserData, stats: DailyStats): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.warn("API Key not found");
      return "Stay hydrated and keep moving to reach your goals!";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      You are a fitness coach. 
      User Profile: ${user.age} years old, ${user.gender}, ${user.weight}kg, ${user.height}cm.
      Today's Stats: ${stats.steps} steps, ${stats.calories} kcal burned.
      Stress Level (1-10): ${user.stressLevel}.
      Sleep: ${user.sleepDuration} hours.
      
      Provide a short, encouraging, 1-sentence daily tip or insight specifically based on this data. 
      Keep it under 30 words. Be friendly and professional.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Great job on your progress today!";
  } catch (error) {
    console.error("Error generating insight:", error);
    return "Consistency is key! Keep up the good work.";
  }
};

export const generateWorkoutPlan = async (user: UserData): Promise<any> => {
    try {
        const apiKey = process.env.API_KEY;
        if (!apiKey) return null;
    
        const ai = new GoogleGenAI({ apiKey });
        
        const prompt = `
          Generate a quick workout plan for a ${user.age} year old ${user.gender}.
          Focus: General fitness.
          Return ONLY a JSON object with this structure:
          {
            "title": "Workout Name",
            "duration": 20,
            "exercises": [
               { "name": "Exercise 1", "reps": "10 reps" },
               { "name": "Exercise 2", "reps": "30 sec" }
            ]
          }
        `;
    
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: { responseMimeType: 'application/json' }
        });
    
        return JSON.parse(response.text);
      } catch (error) {
        console.error("Error generating workout:", error);
        return null;
      }
}
