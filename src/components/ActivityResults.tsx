import { Activity } from '../types';
import ActivityCard from './ActivityCard';

interface ActivityResultsProps {
  activities: Activity[];
  isLoading: boolean;
  hasSearched: boolean;
  error?: string | null;
}

export default function ActivityResults({ activities, isLoading, hasSearched, error }: ActivityResultsProps) {
  // Loading state
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mb-4"></div>
        <p className="text-gray-600 text-center">
          Searching for amazing activities with Claude AI...
        </p>
        <p className="text-sm text-gray-500 mt-2">
          This may take a few moments while we find the perfect activities for your family
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="text-6xl mb-4">⚠️</div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Oops! Something went wrong</h3>
        <p className="text-gray-600 max-w-md mx-auto mb-4">
          {error}
        </p>
        <p className="text-sm text-gray-500">
          Please try again with different search criteria or check your internet connection.
        </p>
      </div>
    );
  }

  // No search performed yet
  if (!hasSearched) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="text-6xl mb-4">🎯</div>
        <p className="text-gray-600">
          Fill out the form to get personalized activity recommendations for your family!
        </p>
      </div>
    );
  }

  // No activities found
  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="text-6xl mb-4">😔</div>
        <p className="text-gray-600">
          No activities found. Try expanding your search distance or adjusting your preferences.
        </p>
      </div>
    );
  }

  // Activities found
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-600">
          Found {activities.length} perfect activities for your family!
        </p>
        <div className="flex items-center text-sm text-accent-600">
          <span className="mr-1">✨</span>
          Personalized for you
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {activities.map((activity, index) => (
          <ActivityCard
            key={activity.id}
            activity={activity}
            index={index}
          />
        ))}
      </div>

      <div className="mt-6 p-4 bg-secondary-50 rounded-lg border border-secondary-200">
        <p className="text-sm text-secondary-700 text-center">
          💡 <strong>Pro tip:</strong> Save these activities or share them with other family members for planning your perfect weekend!
        </p>
      </div>
    </div>
  );
}