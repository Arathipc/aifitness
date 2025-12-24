import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { UserProfile, userProfileSchema } from "@/lib/schemas";
import { GeneratedPlan } from "@/types";

export const runtime = "edge"; // Optional: for edge runtime if needed, but standard is fine usually. keeping standard if creating issues.

const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const result = userProfileSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json({ error: "Invalid input data", details: result.error }, { status: 400 });
        }

        const user: UserProfile = result.data;

        // Mock response if no API key
        if (!apiKey) {
            console.warn("No GEMINI_API_KEY found, returning mock data.");
            return NextResponse.json(generateMockPlan(user));
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
      You are an expert fitness trainer and nutritionist. Create a personalized workout and diet plan for the following user:
      ${JSON.stringify(user, null, 2)}

      Output MUST be valid JSON matching this structure:
      {
        "workoutPlan": [
          { "day": "Monday", "focus": "...", "exercises": [{ "name": "...", "sets": "...", "reps": "...", "rest": "...", "notes": "..." }] }
        ],
        "dietPlan": [
          { "mealName": "Breakfast", "items": [{ "name": "...", "quantity": "...", "calories": "..." }], "tips": "..." }
        ],
        "tips": ["Tip 1", "Tip 2"],
        "motivationQuote": "..."
      }
      
      Ensure the plan helps them achieve their goal of ${user.goal}.
      Do not include markdown formatting like \`\`\`json. Just raw JSON.
    `;

        const resultGen = await model.generateContent(prompt);
        const response = await resultGen.response;
        const text = response.text();

        // Cleanup potential markdown backticks
        const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        const generatedData = JSON.parse(cleanedText);

        const plan: GeneratedPlan = {
            userProfile: user,
            ...generatedData
        };

        return NextResponse.json(plan);

    } catch (error) {
        console.error("Error generating plan:", error);
        return NextResponse.json({ error: "Failed to generate plan" }, { status: 500 });
    }
}

function generateMockPlan(user: UserProfile): GeneratedPlan {
    return {
        userProfile: user,
        workoutPlan: [
            {
                day: "Monday",
                focus: "Full Body",
                exercises: [
                    { name: "Push Ups", sets: "3", reps: "10-12", rest: "60s", notes: "Keep core tight" },
                    { name: "Bodyweight Squats", sets: "3", reps: "15", rest: "60s", notes: "Go deep" }
                ]
            },
            {
                day: "Wednesday",
                focus: "Cardio & Core",
                exercises: [
                    { name: "Jogging", sets: "1", reps: "20 mins", rest: "N/A", notes: "Steady pace" },
                    { name: "Plank", sets: "3", reps: "30s", rest: "45s", notes: "Don't sag hips" }
                ]
            }
        ],
        dietPlan: [
            {
                mealName: "Breakfast",
                items: [
                    { name: "Oatmeal", quantity: "1 cup", calories: "150" },
                    { name: "Banana", quantity: "1", calories: "100" }
                ],
                tips: "Add cinnamon for flavor."
            },
            {
                mealName: "Lunch",
                items: [
                    { name: "Grilled Chicken Breast", quantity: "150g", calories: "250" },
                    { name: "Mixed Vegetables", quantity: "1 cup", calories: "50" }
                ],
                tips: "Steam veggies to retain nutrients."
            }
        ],
        tips: ["Drink at least 3L of water.", "Sleep 7-8 hours."],
        motivationQuote: "The only bad workout is the one that didn't happen."
    };
}
