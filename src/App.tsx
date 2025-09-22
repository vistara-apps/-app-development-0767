import React, { useState, useEffect } from 'react';
import { Search, MapPin, Filter, Star } from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { AuthModal } from './components/auth/AuthModal';
import { BarberCard } from './components/barber/BarberCard';
import { BookingCalendar } from './components/booking/BookingCalendar';
import { PaymentModal } from './components/payment/PaymentModal';
import { BarberDashboard } from './components/dashboard/BarberDashboard';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { Input } from './components/ui/Input';
import { AppProvider, useApp } from './contexts/AppContext';
import { BarberProfile } from './types';

// Mock data for barbers
const mockBarbers: BarberProfile[] = [
  {
    barberId: '1',
    userId: '1',
    specialties: ['Classic Cuts', 'Beard Styling', 'Fades'],
    pricing: { 'Basic Haircut': 25, 'Haircut + Beard': 35, 'Premium Cut': 45 },
    availability: {},
    location: { lat: 40.7128, lng: -74.0060, address: '123 Main St, NYC' },
    rating: 4.8,
    bio: 'Professional barber with 10+ years of experience',
    experience: '10+ years'
  },
  {
    barberId: '2',
    userId: '2',
    specialties: ['Modern Styles', 'Hot Towel Shaves', 'Hair Washing'],
    pricing: { 'Basic Haircut': 30, 'Haircut + Beard': 40, 'Premium Cut': 50 },
    availability: {},
    location: { lat: 40.7589, lng: -73.9851, address: '456 Broadway, NYC' },
    rating: 4.9,
    bio: 'Specializing in modern cuts and traditional barbering',
    experience: '8+ years'
  },
  {
    barberId: '3',
    userId: '3',
    specialties: ['Beard Trims', 'Mustache Styling', 'Classic Cuts'],
    pricing: { 'Basic Haircut': 28, 'Haircut + Beard': 38, 'Premium Cut': 48 },
    availability: {},
    location: { lat: 40.7505, lng: -73.9934, address: '789 5th Ave, NYC' },
    rating: 4.7,
    bio: 'Expert in facial hair grooming and classic styles',
    experience: '12+ years'
  }
];

function AppContent() {
  const { currentUser, selectedBarber, setSelectedBarber, setBarbers } = useApp();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [currentBooking, setCurrentBooking] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setBarbers(mockBarbers);
    document.documentElement.classList.add('dark');
  }, [setBarbers]);

  const handleBarberSelect = (barber: BarberProfile) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    setSelectedBarber(barber);
    setShowBookingModal(true);
  };

  const handleBookingConfirm = (booking: any) => {
    setCurrentBooking(booking);
    setShowBookingModal(false);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    alert('Booking confirmed! You will receive a confirmation email shortly.');
    setCurrentBooking(null);
    setSelectedBarber(null);
  };

  // Show barber dashboard if user is logged in as barber
  if (currentUser?.role === 'barber') {
    return (
      <div className="min-h-screen bg-bg dark:bg-dark-bg">
        <Navbar />
        <BarberDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-dark-bg">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-dark-bg via-dark-surface to-dark-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-dark-text mb-6">
              Your on-demand barber,
              <span className="text-accent block">booked and paid in a tap.</span>
            </h1>
            <p className="text-xl text-dark-textSecondary max-w-2xl mx-auto mb-8">
              Connect with professional barbers in your area. Book instantly or schedule recurring appointments.
            </p>
            
            {!currentUser && (
              <Button 
                onClick={() => setShowAuthModal(true)}
                size="lg"
                className="px-8 py-4 text-lg"
              >
                Get Started Now
              </Button>
            )}
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <Card className="p-2">
              <div className="flex items-center space-x-2">
                <div className="flex-1 flex items-center space-x-2">
                  <Search className="h-5 w-5 text-textSecondary dark:text-dark-textSecondary ml-2" />
                  <Input
                    placeholder="Search for barbers or services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="border-0 focus:ring-0"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    Near me
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Filter className="h-4 w-4" />
                  </Button>
                  <Button size="sm">
                    Search
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Available Barbers */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-textPrimary dark:text-dark-text">
              Available Barbers Near You
            </h2>
            <p className="text-textSecondary dark:text-dark-textSecondary mt-2">
              {mockBarbers.length} barbers available in your area
            </p>
          </div>
          
          <div className="flex items-center space-x-2 text-sm text-textSecondary dark:text-dark-textSecondary">
            <Star className="h-4 w-4 text-yellow-400" />
            <span>All highly rated</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockBarbers.map((barber) => (
            <BarberCard
              key={barber.barberId}
              barber={barber}
              variant="detailed"
              onSelect={handleBarberSelect}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-surface dark:bg-dark-surface py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-textPrimary dark:text-dark-text mb-4">
              Why Choose Cuts & Connect?
            </h2>
            <p className="text-textSecondary dark:text-dark-textSecondary text-lg">
              The future of barbering is here
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-textPrimary dark:text-dark-text mb-2">
                On-Demand Booking
              </h3>
              <p className="text-textSecondary dark:text-dark-textSecondary">
                Book instantly with available barbers in your area, including house calls.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-textPrimary dark:text-dark-text mb-2">
                Quality Guaranteed
              </h3>
              <p className="text-textSecondary dark:text-dark-textSecondary">
                All barbers are verified professionals with excellent ratings and reviews.
              </p>
            </Card>

            <Card className="text-center">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-textPrimary dark:text-dark-text mb-2">
                Seamless Payments
              </h3>
              <p className="text-textSecondary dark:text-dark-textSecondary">
                Secure blockchain-based payments with no hidden fees or surprises.
              </p>
            </Card>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />

      {showBookingModal && selectedBarber && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <Card className="relative">
              <button
                onClick={() => setShowBookingModal(false)}
                className="absolute top-4 right-4 text-textSecondary hover:text-textPrimary dark:text-dark-textSecondary dark:hover:text-dark-text z-10"
              >
                ✕
              </button>
              <h2 className="text-2xl font-bold text-textPrimary dark:text-dark-text mb-6">
                Book with Mike Johnson
              </h2>
              <BookingCalendar 
                variant="customer"
                onBookingConfirm={handleBookingConfirm}
              />
            </Card>
          </div>
        </div>
      )}

      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        amount={currentBooking?.price + (currentBooking?.isHouseCall ? 10 : 0) || 0}
        booking={currentBooking}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;