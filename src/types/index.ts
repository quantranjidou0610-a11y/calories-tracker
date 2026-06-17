// src/types/index.ts
export type Mode = 'Bulking' | 'Cutting';

export interface FoodCategories {
  id: number;
  name: string;
  calories: number;
  unit: number;
  date: Date;
}

export interface UserGoal {
  targetCalories: number;
  mode: Mode;
}