"use client"

import { useState } from "react"
import { UserForm } from "@/components/user-form"
import { ModeToggle } from "@/components/mode-toggle"
import { UserProfile } from "@/lib/schemas"
import { toast } from "sonner"
import { motion } from "framer-motion"

import { GeneratedPlan } from "@/types"
import { PlanDisplay } from "@/components/plan-display"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [plan, setPlan] = useState<GeneratedPlan | null>(null)
  const [loading, setLoading] = useState(false)

  const handleFormSubmit = async (data: UserProfile) => {
    setLoading(true)
    toast.info("Generating your personalized plan... This may take a moment.")

    try {
      const response = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (!response.ok) throw new Error("Failed to generate")

      const result = await response.json()
      setPlan(result)
    } catch (error) {
      console.error(error)
      toast.error("Failed to generate plan. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <nav className="p-4 flex justify-between items-center border-b sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent cursor-pointer" onClick={() => setPlan(null)}>
          FitnessAI
        </h1>
        <ModeToggle />
      </nav>

      <main className="container mx-auto py-10 px-4">
        {!plan ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {loading ? (
              <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <div className="relative w-24 h-24">
                  <motion.div
                    className="absolute inset-0 border-4 border-primary/30 rounded-full"
                  />
                  <motion.div
                    className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                </div>
                <p className="text-xl font-medium animate-pulse">Crafting your perfect routine...</p>
                <p className="text-sm text-muted-foreground">Analyzing your goals and stats</p>
              </div>
            ) : (
              <>
                <div className="text-center mb-10">
                  <h2 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4">
                    Your AI Fitness Journey Starts Here
                  </h2>
                  <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Tell us about yourself, and our advanced AI will build a personalized workout and diet plan just for you.
                  </p>
                </div>

                <UserForm onSubmit={handleFormSubmit} />
              </>
            )}

          </div>
        ) : (
          <div className="space-y-6">
            <Button variant="ghost" onClick={() => setPlan(null)} className="mb-4 print:hidden">
              ← Create New Plan
            </Button>
            <PlanDisplay plan={plan} />
          </div>
        )}
      </main>
    </div>
  )
}
