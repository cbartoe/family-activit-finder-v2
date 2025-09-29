import { useState } from 'react';
import { ActivityFormData, Activity } from './types';
import { apiService } from './services/apiService';
import ActivityForm from './components/ActivityForm';
import ActivityResults from './components/ActivityResults';

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (formData: ActivityFormData) => {
    setIsLoading(true);
    setHasSearched(true);
    setError(null);

    try {
      console.log('🚀 Submitting form data:', formData);
      const newActivities = await apiService.getActivityRecommendations(formData);
      setActivities(newActivities);
      console.log('✅ Successfully received activities:', newActivities.length);
    } catch (err) {
      console.error('❌ Error getting activities:', err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
      setActivities([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-primary-700 mb-4">
            🎯 Family Activity Finder
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover amazing weekend activities perfect for your family!
            Tell us about your kids and preferences, and we'll find 5 great activities in your area.
          </p>
        </header>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Tell us about your family
              </h2>
              <ActivityForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            </div>

            {/* Results Section */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">
                Recommended Activities
              </h2>
              <ActivityResults
                activities={activities}
                isLoading={isLoading}
                hasSearched={hasSearched}
                error={error}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500">
          <p>Built with ❤️ for families everywhere</p>
        </footer>
      </div>
    </div>
  );
}

export default App;