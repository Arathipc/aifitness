import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || "dummy",
});

export async function POST(req: Request) {
    let imagePrompt = "";
    try {
        const body = await req.json();
        imagePrompt = body.prompt;

        if (!imagePrompt) {
            return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
        }

        if (process.env.OPENAI_API_KEY) {
            const response = await openai.images.generate({
                model: "dall-e-3",
                prompt: imagePrompt,
                n: 1,
                size: "1024x1024",
            });
            return NextResponse.json({ url: response.data[0].url });
        } else {
            // Fallback to Pollinations.ai (Free AI Image Generation)
            const enhancedPrompt = encodeURIComponent(imagePrompt + ", realistic, 4k, high quality");
            const url = `https://image.pollinations.ai/prompt/${enhancedPrompt}`;
            return NextResponse.json({ url });
        }

    } catch (error) {
        console.error("Image Gen Error:", error);
        // Fallback
        const enhancedPrompt = encodeURIComponent(imagePrompt || "fitness");
        const url = `https://image.pollinations.ai/prompt/${enhancedPrompt}`;
        return NextResponse.json({ url });
    }
}
