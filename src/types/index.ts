import { UserProfile } from "@/lib/schemas";

export interface Exercise {
    name: string;
    sets: string;
    reps: string;
    rest: string;
    notes?: string;
}

export interface WorkoutDay {
    day: string;
    focus: string; // e.g. "Push Day", "Cardio"
    exercises: Exercise[];
}

export interface MealItem {
    name: string;
    quantity: string; // e.g. "200g"
    calories?: string;
    macros?: string; // e.g. "20g P / 10g F / 50g C"
}

export interface DietMeal {
    mealName: string; // "Breakfast", "Lunch"
    items: MealItem[];
    tips?: string;
}

export interface GeneratedPlan {
    userProfile: UserProfile;
    workoutPlan: WorkoutDay[];
    dietPlan: DietMeal[];
    tips: string[]; // Lifestyle/Posture tips
    motivationQuote: string;
}
