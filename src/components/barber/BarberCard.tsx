import React from 'react';
import { Star, MapPin, Clock, DollarSign } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { BarberProfile } from '../../types';

interface BarberCardProps {
  barber: BarberProfile;
  variant?: 'compact' | 'detailed';
  onSelect: (barber: BarberProfile) => void;
}

export function BarberCard({ barber, variant = 'compact', onSelect }: BarberCardProps) {
  const mockBarberData = {
    name: 'Mike Johnson',
    image: `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face`,
    distance: '0.8 miles',
    nextAvailable: '2:30 PM'
  };

  return (
    <Card 
      variant="elevated" 
      className="cursor-pointer hover:shadow-hover transition-all duration-250"
      onClick={() => onSelect(barber)}
    >
      <div className="flex items-start space-x-4">
        <img
          src={mockBarberData.image}
          alt={mockBarberData.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-textPrimary dark:text-dark-text truncate">
              {mockBarberData.name}
            </h3>
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-textPrimary dark:text-dark-text">
                {barber.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <div className="mt-2 space-y-1">
            <div className="flex items-center text-sm text-textSecondary dark:text-dark-textSecondary">
              <MapPin className="h-4 w-4 mr-1" />
              <span>{mockBarberData.distance}</span>
            </div>
            
            <div className="flex items-center text-sm text-textSecondary dark:text-dark-textSecondary">
              <Clock className="h-4 w-4 mr-1" />
              <span>Next: {mockBarberData.nextAvailable}</span>
            </div>

            <div className="flex items-center text-sm text-textSecondary dark:text-dark-textSecondary">
              <DollarSign className="h-4 w-4 mr-1" />
              <span>From ${Math.min(...Object.values(barber.pricing))}</span>
            </div>
          </div>

          {variant === 'detailed' && (
            <>
              <div className="mt-3">
                <div className="flex flex-wrap gap-1">
                  {barber.specialties.slice(0, 3).map((specialty, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex space-x-2">
                <Button variant="primary" size="sm" className="flex-1">
                  Book Now
                </Button>
                <Button variant="outline" size="sm">
                  View Profile
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </Card>
  );
}