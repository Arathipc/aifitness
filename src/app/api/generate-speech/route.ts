import { NextResponse } from "next/server";

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = "21m00Tcm4TlvDq8ikWAM"; // Adam voice ID (premade)

export async function POST(req: Request) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: "Text is required" }, { status: 400 });
        }

        if (!ELEVENLABS_API_KEY) {
            // Fallback or Mock
            console.warn("No ElevenLabs API Key");
            return NextResponse.json({ error: "API Key missing", useFallback: true }, { status: 501 });
        }

        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "xi-api-key": ELEVENLABS_API_KEY,
            },
            body: JSON.stringify({
                text,
                model_id: "eleven_monolingual_v1",
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.5,
                },
            }),
        });

        if (!response.ok) {
            const err = await response.text();
            console.error("ElevenLabs API Error:", err);
            return NextResponse.json({ error: "TTS Failed", useFallback: true }, { status: 500 });
        }

        const audioBuffer = await response.arrayBuffer();

        return new NextResponse(audioBuffer, {
            headers: {
                "Content-Type": "audio/mpeg",
            }
        });

    } catch (error) {
        console.error("TTS Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
