"use client"

import { GeneratedPlan, WorkoutDay, DietMeal } from "@/types"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { motion } from "framer-motion"
import { Dumbbell, Utensils, Lightbulb, Quote } from "lucide-react"

// Simple Badge replacement if not installed
const SimpleBadge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80 ${className}`}>
        {children}
    </span>
)

import { VoicePlayer } from "@/components/voice-player"
import { ImageModal } from "@/components/image-modal"
import { Button } from "@/components/ui/button"
import { Download, FileDown } from "lucide-react"

// Helper to summarize workout for reading
function getWorkoutText(plan: GeneratedPlan): string {
    return `Your workout plan. ${plan.workoutPlan.map(day => `Day ${day.day}, focus on ${day.focus}. You have ${day.exercises.length} exercises.`).join(" ")}`;
}

// Helper for diet
function getDietText(plan: GeneratedPlan): string {
    return `Your diet plan. ${plan.dietPlan.map(meal => `${meal.mealName}: ${meal.items.map(i => i.name).join(", ")}.`).join(" ")}`;
}

export function PlanDisplay({ plan }: { plan: GeneratedPlan }) {
    const workoutText = getWorkoutText(plan);
    const dietText = getDietText(plan);

    const handlePrint = () => {
        window.print();
    }

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 print:max-w-none print:shadow-none">

            <div className="flex justify-end print:hidden">
                <Button variant="outline" onClick={handlePrint}>
                    <FileDown className="mr-2 h-4 w-4" /> Export PDF
                </Button>
            </div>

            {/* Motivation Section */}
            <Card className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-orange-200 dark:border-orange-900 print:break-inside-avoid print:border">
                <CardContent className="pt-6 text-center">
                    <Quote className="w-8 h-8 mx-auto text-orange-500 mb-2 opacity-50" />
                    <h3 className="text-xl md:text-2xl font-serif italic text-foreground/80 mb-4 px-4">
                        "{plan.motivationQuote}"
                    </h3>
                    <div className="print:hidden">
                        <VoicePlayer textToRead={plan.motivationQuote} label="Listen to Quote" />
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="workout" className="w-full print:hidden">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
                        <TabsTrigger value="workout" className="text-lg"><Dumbbell className="mr-2 h-4 w-4" /> Workout</TabsTrigger>
                        <TabsTrigger value="diet" className="text-lg"><Utensils className="mr-2 h-4 w-4" /> Diet</TabsTrigger>
                    </TabsList>
                    <div className="print:hidden">
                        <VoicePlayer textToRead={workoutText + " " + dietText} label="Read Full Plan" />
                    </div>
                </div>

                <TabsContent value="workout" className="space-y-4">
                    <div className="flex justify-end mb-2 print:hidden">
                        <VoicePlayer textToRead={workoutText} label="Read Workout Plan" />
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                        {plan.workoutPlan.map((day, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Card className="h-full hover:shadow-lg transition-shadow">
                                    <CardHeader>
                                        <div className="flex justify-between items-center">
                                            <CardTitle>{day.day}</CardTitle>
                                            <SimpleBadge>{day.focus}</SimpleBadge>
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-4">
                                            {day.exercises.map((ex, i) => (
                                                <ImageModal key={i} term={ex.name} type="workout" trigger={
                                                    <li className="bg-muted/50 p-3 rounded-md group cursor-pointer hover:bg-muted transition-colors">
                                                        <div className="flex justify-between font-medium">
                                                            <span className="group-hover:text-primary transition-colors flex items-center gap-2">
                                                                {ex.name}
                                                            </span>
                                                            <span className="text-muted-foreground text-sm">{ex.sets} x {ex.reps}</span>
                                                        </div>
                                                        <div className="text-xs text-muted-foreground mt-1 flex justify-between">
                                                            <span>Rest: {ex.rest}</span>
                                                            {ex.notes && <span className="italic">{ex.notes}</span>}
                                                        </div>
                                                    </li>
                                                } />
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="diet" className="space-y-4">
                    <div className="flex justify-end mb-2 print:hidden">
                        <VoicePlayer textToRead={dietText} label="Read Diet Plan" />
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {plan.dietPlan.map((meal, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Card className="h-full border-l-4 border-l-green-500">
                                    <CardHeader className="pb-2">
                                        <CardTitle className="text-lg text-green-600 dark:text-green-400">{meal.mealName}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <ul className="space-y-2 mb-4">
                                            {meal.items.map((item, i) => (
                                                <ImageModal key={i} term={item.name} type="food" trigger={
                                                    <li className="flex justify-between text-sm border-b pb-1 last:border-0 group cursor-pointer hover:bg-muted/50 p-1 rounded transition-colors">
                                                        <span className="group-hover:text-primary transition-colors">{item.name}</span>
                                                        <span className="font-semibold">{item.quantity}</span>
                                                    </li>
                                                } />
                                            ))}
                                        </ul>
                                        {meal.tips && (
                                            <div className="bg-green-50 dark:bg-green-900/10 p-2 rounded text-xs text-green-700 dark:text-green-300 italic">
                                                Tip: {meal.tips}
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>

            {/* Print Only View (Simplified) */}
            <div className="hidden print:block space-y-8">
                <h2 className="text-2xl font-bold">Your Workout Plan</h2>
                <div className="grid gap-4 grid-cols-2">
                    {plan.workoutPlan.map((day, idx) => (
                        <div key={idx} className="border p-4 rounded">
                            <h3 className="font-bold text-lg mb-2">{day.day} - {day.focus}</h3>
                            <ul className="list-disc pl-5">
                                {day.exercises.map((ex, i) => (
                                    <li key={i}>{ex.name}: {ex.sets} x {ex.reps} (Rest: {ex.rest})</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <h2 className="text-2xl font-bold mt-6">Your Diet Plan</h2>
                <div className="grid gap-4 grid-cols-2">
                    {plan.dietPlan.map((meal, idx) => (
                        <div key={idx} className="border p-4 rounded">
                            <h3 className="font-bold text-lg mb-2">{meal.mealName}</h3>
                            <ul className="list-disc pl-5">
                                {meal.items.map((item, i) => (
                                    <li key={i}>{item.name} - {item.quantity}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-8">
                    <h3 className="font-bold">Tips</h3>
                    <ul className="list-disc pl-5">
                        {plan.tips.map((t, i) => <li key={i}>{t}</li>)}
                    </ul>
                </div>
            </div>

            {/* Tips Section */}
            <div className="bg-muted/30 p-6 rounded-xl print:hidden">
                <h4 className="text-lg font-semibold flex items-center mb-4">
                    <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
                    Smart Tips for You
                </h4>
                <ul className="grid gap-2 sm:grid-cols-2">
                    {plan.tips.map((tip, i) => (
                        <li key={i} className="flex items-start">
                            <span className="mr-2 text-primary">•</span>
                            <span className="text-muted-foreground">{tip}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
