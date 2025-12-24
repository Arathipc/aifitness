import { z } from "zod";

export const userProfileSchema = z.object({
    // Basic Info
    name: z.string().min(2, "Name must be at least 2 characters"),
    age: z.coerce.number().min(10, "Age must be at least 10").max(100, "Age must be less than 100"),
    gender: z.enum(["Male", "Female", "Other"]),

    // Physical Stats
    height: z.coerce.number().min(50, "Height must be valid (cm)"),
    weight: z.coerce.number().min(20, "Weight must be valid (kg)"),
    activityLevel: z.enum(["Sedentary", "Lightly Active", "Moderately Active", "Very Active", "Super Active"]),

    // Goals
    goal: z.enum(["Weight Loss", "Muscle Gain", "Maintenance", "Endurance"]),
    targetWeight: z.coerce.number().optional(),

    // Preferences
    dietType: z.enum(["Standard", "Vegetarian", "Vegan", "Keto", "Paleo", "Pescatarian"]),
    allergies: z.string().optional(),
    workoutLocation: z.enum(["Gym", "Home", "Outdoor"]),
    equipment: z.array(z.string()).optional(), // e.g. "Dumbbells", "Yoga Mat"

    // Extra
    medicalHistory: z.string().optional(),
    daysPerWeek: z.coerce.number().min(1).max(7).default(3),
    durationPerSession: z.enum(["30 mins", "45 mins", "60 mins", "90 mins"]).default("60 mins"),
});

export type UserProfile = z.infer<typeof userProfileSchema>;
