import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { claudeService } from './services/claudeService.js';
import { ActivityFormData, ApiResponse } from './types/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Vite dev server
  credentials: true
}));
app.use(express.json());

// Input validation middleware
const validateActivityRequest = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const { city, ages, availability, distance } = req.body as ActivityFormData;

  const errors: string[] = [];

  if (!city || typeof city !== 'string' || city.trim().length === 0) {
    errors.push('City is required and must be a non-empty string');
  }

  if (!ages || typeof ages !== 'string' || ages.trim().length === 0) {
    errors.push('Ages is required and must be a non-empty string');
  }

  if (!availability || typeof availability !== 'string' || availability.trim().length === 0) {
    errors.push('Availability is required and must be a non-empty string');
  }

  if (distance === undefined || typeof distance !== 'number' || distance < 5 || distance > 50) {
    errors.push('Distance must be a number between 5 and 50');
  }

  if (errors.length > 0) {
    const response: ApiResponse = {
      success: false,
      error: 'Validation failed',
      message: errors.join('; ')
    };
    return res.status(400).json(response);
  }

  next();
};

// Routes
// Simple test endpoint
app.get('/api/activities/test', (req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: 'test-1',
        emoji: '🧪',
        title: 'Test Activity',
        description: 'This is a test activity to verify the API is working correctly.'
      }
    ],
    message: 'API test successful'
  });
});

// POST /api/activities/search - Real Claude API integration
app.post('/api/activities/search', validateActivityRequest, async (req, res) => {
  try {
    const formData: ActivityFormData = req.body;

    console.log('🎯 Received activity search request:', {
      city: formData.city,
      ages: formData.ages,
      availability: formData.availability,
      distance: formData.distance,
      hasPreferences: !!formData.preferences
    });

    const startTime = Date.now();
    console.log('🤖 Calling Claude API for personalized recommendations...');

    const activities = await claudeService.getActivityRecommendations(formData);
    const duration = Date.now() - startTime;

    console.log(`⚡ Generated ${activities.length} activities in ${duration}ms`);

    const response: ApiResponse = {
      success: true,
      data: activities,
      message: `Found ${activities.length} activity recommendations for ${formData.city}`
    };

    res.json(response);

  } catch (error) {
    console.error('❌ Error in activity search:', error);

    const response: ApiResponse = {
      success: false,
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'An unexpected error occurred'
    };

    res.status(500).json(response);
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API Health: http://localhost:${PORT}/api/health`);
  console.log(`🎯 Activities Test: http://localhost:${PORT}/api/activities/test`);
  console.log(`🔍 Activities Search: POST http://localhost:${PORT}/api/activities/search`);
});