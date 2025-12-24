"use client"

import { useState } from "react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Loader2, Sparkles } from "lucide-react"

interface ImageModalProps {
    term: string;
    type: "workout" | "food";
    trigger: React.ReactNode;
}

export function ImageModal({ term, type, trigger }: ImageModalProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [generated, setGenerated] = useState(false); // To avoid re-generating on re-open unless wanted

    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (open && !generated && !loading) {
            generateImage();
        }
    };

    const generateImage = async () => {
        setLoading(true);
        try {
            const prompt = type === "workout"
                ? `A realistic gym photo of someone doing ${term}, fitness photography, 4k`
                : `A delicious professional food photography shot of ${term}, 4k, appetizing`;

            const res = await fetch('/api/generate-image', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt })
            });
            const data = await res.json();
            if (data.url) {
                setImageUrl(data.url);
                setGenerated(true);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogTrigger asChild>
                {trigger}
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        {term} <Sparkles className="w-4 h-4 text-primary" />
                    </DialogTitle>
                    <DialogDescription>
                        AI Generated visualization for {term}.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex items-center justify-center min-h-[300px] bg-muted/20 rounded-lg overflow-hidden relative">
                    {loading ? (
                        <div className="flex flex-col items-center">
                            <Loader2 className="w-8 h-8 animate-spin text-primary mb-2" />
                            <p className="text-sm text-muted-foreground">Dreaming up an image...</p>
                        </div>
                    ) : imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={imageUrl} alt={term} className="w-full h-full object-cover rounded-md animate-in fade-in duration-500" />
                    ) : (
                        <div className="text-center p-4">
                            <p className="text-sm text-muted-foreground mb-4">Click below to visualize</p>
                            <Button onClick={generateImage} variant="outline">Generate Image</Button>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
