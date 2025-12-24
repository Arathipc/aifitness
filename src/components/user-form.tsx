"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { userProfileSchema, type UserProfile } from "@/lib/schemas"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { motion, AnimatePresence } from "framer-motion"
import { Check, ChevronRight, ChevronLeft, Loader2 } from "lucide-react"

export function UserForm({ onSubmit }: { onSubmit: (data: UserProfile) => void }) {
    const [step, setStep] = React.useState(1)
    const form = useForm<UserProfile>({
        resolver: zodResolver(userProfileSchema),
        defaultValues: {
            name: "",
            age: 25,
            gender: "Male",
            height: 170,
            weight: 70,
            activityLevel: "Moderately Active",
            goal: "Muscle Gain",
            dietType: "Standard",
            workoutLocation: "Gym",
            daysPerWeek: 4,
            durationPerSession: "60 mins",
        },
    })

    const nextStep = async () => {
        // Validate fields for current step before moving
        let fieldsToValidate: any[] = []
        if (step === 1) fieldsToValidate = ["name", "age", "gender"]
        if (step === 2) fieldsToValidate = ["height", "weight", "activityLevel"]
        if (step === 3) fieldsToValidate = ["goal", "workoutLocation", "daysPerWeek", "durationPerSession"]
        if (step === 4) fieldsToValidate = ["dietType", "medicalHistory"]

        const isValid = await form.trigger(fieldsToValidate)
        if (isValid) setStep((s) => s + 1)
    }

    const prevStep = () => setStep((s) => s - 1)

    const handleSubmit = (data: UserProfile) => {
        onSubmit(data)
    }

    return (
        <div className="w-full max-w-2xl mx-auto p-4">
            <Card className="border-none shadow-xl bg-card/80 backdrop-blur-sm">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
                        Let&apos;s Personalize Your Plan
                    </CardTitle>
                    <CardDescription>
                        Step {step} of 4: {
                            step === 1 ? "Basic Details" :
                                step === 2 ? "Body Stats" :
                                    step === 3 ? "Fitness Goals" :
                                        "Preferences"
                        }
                    </CardDescription>
                    {/* Progress Bar */}
                    <div className="h-2 w-full bg-secondary rounded-full overflow-hidden mt-2">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: 0 }}
                            animate={{ width: `${(step / 4) * 100}%` }}
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-4"
                                    >
                                        <FormField
                                            control={form.control}
                                            name="name"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Name</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="John Doe" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="age"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Age</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="gender"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Gender</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select gender" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                <SelectItem value="Male">Male</SelectItem>
                                                                <SelectItem value="Female">Female</SelectItem>
                                                                <SelectItem value="Other">Other</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-4"
                                    >
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="height"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Height (cm)</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="weight"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Weight (kg)</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <FormField
                                            control={form.control}
                                            name="activityLevel"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Activity Level</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select activity level" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="Sedentary">Sedentary (Office job)</SelectItem>
                                                            <SelectItem value="Lightly Active">Lightly Active (1-2 days/week)</SelectItem>
                                                            <SelectItem value="Moderately Active">Moderately Active (3-5 days/week)</SelectItem>
                                                            <SelectItem value="Very Active">Very Active (6-7 days/week)</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-4"
                                    >
                                        <FormField
                                            control={form.control}
                                            name="goal"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Main Goal</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select Goal" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="Weight Loss">Weight Loss</SelectItem>
                                                            <SelectItem value="Muscle Gain">Muscle Gain</SelectItem>
                                                            <SelectItem value="Maintenance">Maintenance</SelectItem>
                                                            <SelectItem value="Endurance">Endurance</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="workoutLocation"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Where do you workout?</FormLabel>
                                                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                                            <FormControl>
                                                                <RadioGroupItem value="Gym" />
                                                            </FormControl>
                                                            <FormLabel className="font-normal">Gym</FormLabel>
                                                        </FormItem>
                                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                                            <FormControl>
                                                                <RadioGroupItem value="Home" />
                                                            </FormControl>
                                                            <FormLabel className="font-normal">Home</FormLabel>
                                                        </FormItem>
                                                        <FormItem className="flex items-center space-x-3 space-y-0">
                                                            <FormControl>
                                                                <RadioGroupItem value="Outdoor" />
                                                            </FormControl>
                                                            <FormLabel className="font-normal">Outdoor</FormLabel>
                                                        </FormItem>
                                                    </RadioGroup>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="daysPerWeek"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Days/Week</FormLabel>
                                                        <FormControl>
                                                            <Input type="number" min={1} max={7} {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="durationPerSession"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Duration</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select Duration" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                <SelectItem value="30 mins">30 mins</SelectItem>
                                                                <SelectItem value="45 mins">45 mins</SelectItem>
                                                                <SelectItem value="60 mins">60 mins</SelectItem>
                                                                <SelectItem value="90 mins">90 mins</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                {step === 4 && (
                                    <motion.div
                                        key="step4"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="space-y-4"
                                    >
                                        <FormField
                                            control={form.control}
                                            name="dietType"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Dietary Preference</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select Diet" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="Standard">Standard (No restriction)</SelectItem>
                                                            <SelectItem value="Vegetarian">Vegetarian</SelectItem>
                                                            <SelectItem value="Vegan">Vegan</SelectItem>
                                                            <SelectItem value="Keto">Keto</SelectItem>
                                                            <SelectItem value="Paleo">Paleo</SelectItem>
                                                            <SelectItem value="Pescatarian">Pescatarian</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="medicalHistory"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Medical Issues / Injuries (Optional)</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="e.g. Knee pain, Back issues..." {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="flex justify-between mt-6">
                                {step > 1 && (
                                    <Button type="button" variant="outline" onClick={prevStep}>
                                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                                    </Button>
                                )}
                                {step < 4 ? (
                                    <Button type="button" onClick={nextStep} className="ml-auto">
                                        Next <ChevronRight className="ml-2 h-4 w-4" />
                                    </Button>
                                ) : (
                                    <Button type="submit" className="ml-auto bg-gradient-to-r from-primary to-purple-500 text-white shadow-lg hover:shadow-xl transition-all">
                                        Generate Plan <Check className="ml-2 h-4 w-4" />
                                    </Button>
                                )}
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    )
}
