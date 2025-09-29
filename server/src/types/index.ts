export interface ActivityFormData {
  city: string;
  ages: string;
  availability: string;
  distance: number;
  preferences?: string;
}

export interface Activity {
  id: string;
  emoji: string;
  title: string;
  description: string;
  costPerAdult?: string;
  costPerChild?: string;
}

export interface ApiResponse {
  success: boolean;
  data?: Activity[];
  error?: string;
  message?: string;
}