export enum AppView {
  ONBOARDING = 'ONBOARDING',
  HOME = 'HOME',
  STATS = 'STATS',
  WORKOUT = 'WORKOUT',
  PROFILE = 'PROFILE',
}

export interface UserData {
  name: string;
  gender: 'male' | 'female' | null;
  weight: number;
  height: number;
  age: number;
  stressLevel: number;
  sleepDuration: number;
}

export interface DailyStats {
  steps: number;
  calories: number;
  distance: number; // km
  heartRate: number[];
}

export interface Workout {
  id: string;
  title: string;
  duration: number;
  exercises: number;
  calories: number;
  image: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
}
