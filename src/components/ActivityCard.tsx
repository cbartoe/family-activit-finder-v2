import { Activity } from '../types';

interface ActivityCardProps {
  activity: Activity;
  index: number;
}

export default function ActivityCard({ activity, index }: ActivityCardProps) {
  return (
    <div className="bg-gradient-to-r from-white to-primary-50 border border-primary-100 rounded-lg p-4 hover:shadow-md transition-all duration-200 hover:scale-105">
      <div className="flex items-start space-x-3">
        {/* Emoji and Number */}
        <div className="flex-shrink-0">
          <div className="relative">
            <div className="text-3xl">{activity.emoji}</div>
            <div className="absolute -top-1 -right-1 bg-accent-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {index + 1}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {activity.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            {activity.description}
          </p>

          {/* Cost Information */}
          {(activity.costPerAdult || activity.costPerChild) && (
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-gray-500">💰</span>
                <div className="flex space-x-3">
                  {activity.costPerAdult && (
                    <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs font-medium">
                      Adult: {activity.costPerAdult}
                    </span>
                  )}
                  {activity.costPerChild && (
                    <span className="bg-secondary-100 text-secondary-800 px-2 py-1 rounded-full text-xs font-medium">
                      Child: {activity.costPerChild}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}