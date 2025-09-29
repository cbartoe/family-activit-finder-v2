import { ActivityFormData, Activity } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

export interface ApiResponse {
  success: boolean;
  data?: Activity[];
  error?: string;
  message?: string;
}

class ApiService {
  async getActivityRecommendations(formData: ActivityFormData): Promise<Activity[]> {
    try {
      console.log('🔄 Calling backend API with form data:', formData);

      const response = await fetch(`${API_BASE_URL}/activities/search`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      if (!result.success) {
        throw new Error(result.message || result.error || 'API request failed');
      }

      console.log('✅ Received activities from backend:', result.data?.length || 0);

      return result.data || [];

    } catch (error) {
      console.error('❌ API service error:', error);

      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Unable to connect to the server. Please make sure the backend is running.');
      }

      throw error;
    }
  }

  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      const result = await response.json();
      return result.status === 'OK';
    } catch (error) {
      console.error('Backend connection test failed:', error);
      return false;
    }
  }

  async testActivitiesEndpoint(): Promise<Activity[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/activities/test`);
      const result: ApiResponse = await response.json();
      return result.data || [];
    } catch (error) {
      console.error('Test activities endpoint failed:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();