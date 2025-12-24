"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Volume2, Loader2, StopCircle } from "lucide-react"
import { toast } from "sonner"

export function VoicePlayer({ textToRead, label = "Read Plan" }: { textToRead: string, label?: string }) {
    const [loading, setLoading] = useState(false)
    const [playing, setPlaying] = useState(false)
    const audioRef = useRef<HTMLAudioElement | null>(null)

    const handlePlay = async () => {
        if (playing) {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
            window.speechSynthesis.cancel();
            setPlaying(false);
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('/api/generate-speech', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text: textToRead.substring(0, 1000) }) // Limit length
            });

            if (response.status === 501 || response.status === 500) {
                // Fallback to browser API
                const utterance = new SpeechSynthesisUtterance(textToRead);
                utterance.onend = () => setPlaying(false);
                window.speechSynthesis.speak(utterance);
                setPlaying(true);
                setLoading(false);
                return;
            }

            if (!response.ok) throw new Error("TTS Failed");

            const blob = await response.blob();
            const url = URL.createObjectURL(blob);
            const audio = new Audio(url);
            audioRef.current = audio;

            audio.onended = () => {
                setPlaying(false);
                URL.revokeObjectURL(url);
            };

            audio.play();
            setPlaying(true);

        } catch (error) {
            console.error(error);
            toast.error("Audio generation failed, using fallback.");
            // Fallback
            const utterance = new SpeechSynthesisUtterance(textToRead);
            utterance.onend = () => setPlaying(false);
            window.speechSynthesis.speak(utterance);
            setPlaying(true);
        } finally {
            setLoading(false);
        }
    }

    return (
        <Button variant="outline" size="sm" onClick={handlePlay} disabled={loading} className="gap-2">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : playing ? <StopCircle className="h-4 w-4 text-red-500" /> : <Volume2 className="h-4 w-4" />}
            {playing ? "Stop Reading" : label}
        </Button>
    )
}
