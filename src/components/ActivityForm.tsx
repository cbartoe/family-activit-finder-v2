import { useForm } from 'react-hook-form';
import { ActivityFormData } from '../types';

interface ActivityFormProps {
  onSubmit: (data: ActivityFormData) => void;
  isLoading: boolean;
}


export default function ActivityForm({ onSubmit, isLoading }: ActivityFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<ActivityFormData>({
    defaultValues: {
      ages: '',
      availability: '',
      distance: 15
    }
  });

  const watchDistance = watch('distance');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* City Input */}
      <div>
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
          What city are you in? *
        </label>
        <input
          type="text"
          id="city"
          {...register('city', { required: 'City is required' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="e.g., San Francisco, CA"
        />
        {errors.city && (
          <p className="mt-1 text-sm text-red-600">{errors.city.message}</p>
        )}
      </div>

      {/* Ages Text Input */}
      <div>
        <label htmlFor="ages" className="block text-sm font-medium text-gray-700 mb-2">
          What are your kids' ages? *
        </label>
        <input
          type="text"
          id="ages"
          {...register('ages', { required: 'Kids\' ages are required' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="e.g., 3, 7, 10 or 4-6 years old"
        />
        {errors.ages && (
          <p className="mt-1 text-sm text-red-600">{errors.ages.message}</p>
        )}
      </div>

      {/* Availability Text Input */}
      <div>
        <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-2">
          When are you free? *
        </label>
        <input
          type="text"
          id="availability"
          {...register('availability', { required: 'Please specify when you are available' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="e.g., Saturday afternoon, Sunday morning, weekday evenings"
        />
        {errors.availability && (
          <p className="mt-1 text-sm text-red-600">{errors.availability.message}</p>
        )}
      </div>

      {/* Distance Slider */}
      <div>
        <label htmlFor="distance" className="block text-sm font-medium text-gray-700 mb-2">
          How far will you drive? ({watchDistance} miles)
        </label>
        <input
          type="range"
          id="distance"
          min="5"
          max="50"
          step="5"
          {...register('distance')}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>5 miles</span>
          <span>50 miles</span>
        </div>
      </div>

      {/* Preferences Textarea */}
      <div>
        <label htmlFor="preferences" className="block text-sm font-medium text-gray-700 mb-2">
          Any other preferences? (Optional)
        </label>
        <textarea
          id="preferences"
          {...register('preferences')}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          placeholder="e.g., outdoor activities, educational, not too expensive..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-accent-500 hover:bg-accent-600 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-md transition-colors duration-200 flex items-center justify-center"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Finding Activities...
          </>
        ) : (
          '🔍 Find Activities'
        )}
      </button>
    </form>
  );
}