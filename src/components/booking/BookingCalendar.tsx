import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Home } from 'lucide-react';
import { format, addDays, startOfWeek, addHours } from 'date-fns';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface BookingCalendarProps {
  variant?: 'customer' | 'barber';
  onBookingConfirm?: (booking: any) => void;
}

export function BookingCalendar({ variant = 'customer', onBookingConfirm }: BookingCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [isHouseCall, setIsHouseCall] = useState(false);
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const services = [
    { name: 'Basic Haircut', price: 25, duration: 30 },
    { name: 'Haircut + Beard', price: 35, duration: 45 },
    { name: 'Premium Cut + Style', price: 45, duration: 60 },
    { name: 'Beard Trim Only', price: 15, duration: 20 }
  ];

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 18; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = format(addHours(new Date().setHours(hour, minute, 0, 0), 0), 'h:mm a');
        slots.push(time);
      }
    }
    return slots;
  };

  const generateWeekDays = () => {
    const start = startOfWeek(new Date());
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  };

  const timeSlots = generateTimeSlots();
  const weekDays = generateWeekDays();

  const handleBooking = () => {
    const selectedServiceObj = services.find(s => s.name === selectedService);
    const booking = {
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      price: selectedServiceObj?.price || 0,
      isHouseCall,
      address: isHouseCall ? address : undefined,
      notes
    };
    
    onBookingConfirm?.(booking);
  };

  return (
    <div className="space-y-6">
      {/* Service Selection */}
      <Card>
        <h3 className="text-lg font-semibold text-textPrimary dark:text-dark-text mb-4">
          Select Service
        </h3>
        <div className="grid gap-3">
          {services.map((service) => (
            <button
              key={service.name}
              onClick={() => setSelectedService(service.name)}
              className={`p-3 rounded-lg border text-left transition-all ${
                selectedService === service.name
                  ? 'border-primary bg-primary/5 dark:border-dark-primary dark:bg-dark-primary/5'
                  : 'border-gray-300 hover:border-gray-400 dark:border-gray-600'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium text-textPrimary dark:text-dark-text">
                    {service.name}
                  </div>
                  <div className="text-sm text-textSecondary dark:text-dark-textSecondary">
                    {service.duration} minutes
                  </div>
                </div>
                <div className="text-lg font-semibold text-accent">
                  ${service.price}
                </div>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Date Selection */}
      <Card>
        <h3 className="text-lg font-semibold text-textPrimary dark:text-dark-text mb-4 flex items-center">
          <Calendar className="h-5 w-5 mr-2" />
          Select Date
        </h3>
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((day) => (
            <button
              key={day.toISOString()}
              onClick={() => setSelectedDate(day)}
              className={`p-3 rounded-lg text-center transition-all ${
                format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
                  ? 'bg-primary text-white dark:bg-dark-primary'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <div className="text-xs text-textSecondary dark:text-dark-textSecondary">
                {format(day, 'EEE')}
              </div>
              <div className="text-lg font-semibold text-textPrimary dark:text-dark-text">
                {format(day, 'd')}
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Time Selection */}
      <Card>
        <h3 className="text-lg font-semibold text-textPrimary dark:text-dark-text mb-4 flex items-center">
          <Clock className="h-5 w-5 mr-2" />
          Select Time
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {timeSlots.map((time) => (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`p-2 rounded-lg text-sm transition-all ${
                selectedTime === time
                  ? 'bg-primary text-white dark:bg-dark-primary'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-textPrimary dark:text-dark-text'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
      </Card>

      {/* Location Options */}
      <Card>
        <h3 className="text-lg font-semibold text-textPrimary dark:text-dark-text mb-4 flex items-center">
          <MapPin className="h-5 w-5 mr-2" />
          Service Location
        </h3>
        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <input
              type="radio"
              name="location"
              checked={!isHouseCall}
              onChange={() => setIsHouseCall(false)}
              className="text-primary focus:ring-primary"
            />
            <span className="text-textPrimary dark:text-dark-text">At the barbershop</span>
          </label>
          
          <label className="flex items-center space-x-3">
            <input
              type="radio"
              name="location"
              checked={isHouseCall}
              onChange={() => setIsHouseCall(true)}
              className="text-primary focus:ring-primary"
            />
            <span className="text-textPrimary dark:text-dark-text flex items-center">
              <Home className="h-4 w-4 mr-1" />
              House call (+$10)
            </span>
          </label>

          {isHouseCall && (
            <Input
              label="Your Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your address for house call"
            />
          )}
        </div>
      </Card>

      {/* Additional Notes */}
      <Card>
        <h3 className="text-lg font-semibold text-textPrimary dark:text-dark-text mb-4">
          Additional Notes (Optional)
        </h3>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any specific requests or preferences..."
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-dark-surface dark:border-gray-600 dark:text-dark-text"
          rows={3}
        />
      </Card>

      {/* Booking Summary & Confirm */}
      {selectedService && selectedTime && (
        <Card className="bg-accent/5 border border-accent/20">
          <h3 className="text-lg font-semibold text-textPrimary dark:text-dark-text mb-3">
            Booking Summary
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-textSecondary dark:text-dark-textSecondary">Service:</span>
              <span className="text-textPrimary dark:text-dark-text font-medium">{selectedService}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textSecondary dark:text-dark-textSecondary">Date:</span>
              <span className="text-textPrimary dark:text-dark-text font-medium">
                {format(selectedDate, 'MMM d, yyyy')}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-textSecondary dark:text-dark-textSecondary">Time:</span>
              <span className="text-textPrimary dark:text-dark-text font-medium">{selectedTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-textSecondary dark:text-dark-textSecondary">Location:</span>
              <span className="text-textPrimary dark:text-dark-text font-medium">
                {isHouseCall ? 'House Call' : 'Barbershop'}
              </span>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-700 pt-2 mt-3">
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-textPrimary dark:text-dark-text">Total:</span>
                <span className="text-accent">
                  ${(services.find(s => s.name === selectedService)?.price || 0) + (isHouseCall ? 10 : 0)}
                </span>
              </div>
            </div>
          </div>
          
          <Button 
            onClick={handleBooking}
            className="w-full mt-4"
            disabled={!selectedService || !selectedTime}
          >
            Confirm Booking
          </Button>
        </Card>
      )}
    </div>
  );
}