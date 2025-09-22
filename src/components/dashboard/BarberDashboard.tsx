import React, { useState } from 'react';
import { Calendar, Users, DollarSign, Clock, Star, Plus } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { format } from 'date-fns';

export function BarberDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const mockStats = {
    todayBookings: 8,
    monthlyRevenue: 2850,
    averageRating: 4.8,
    totalClients: 124
  };

  const mockBookings = [
    {
      id: '1',
      customerName: 'John Smith',
      service: 'Haircut + Beard',
      time: '2:00 PM',
      price: 35,
      status: 'confirmed'
    },
    {
      id: '2',
      customerName: 'Mike Johnson',
      service: 'Basic Haircut',
      time: '3:30 PM',
      price: 25,
      status: 'pending'
    },
    {
      id: '3',
      customerName: 'David Wilson',
      service: 'Premium Cut + Style',
      time: '5:00 PM',
      price: 45,
      status: 'confirmed'
    }
  ];

  const StatCard = ({ icon: Icon, title, value, color }: any) => (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-textSecondary dark:text-dark-textSecondary text-sm">{title}</p>
          <p className="text-2xl font-bold text-textPrimary dark:text-dark-text">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-textPrimary dark:text-dark-text">
          Barber Dashboard
        </h1>
        <p className="text-textSecondary dark:text-dark-textSecondary mt-2">
          Manage your appointments and grow your business
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Calendar}
          title="Today's Bookings"
          value={mockStats.todayBookings}
          color="bg-primary"
        />
        <StatCard
          icon={DollarSign}
          title="Monthly Revenue"
          value={`$${mockStats.monthlyRevenue}`}
          color="bg-accent"
        />
        <StatCard
          icon={Star}
          title="Average Rating"
          value={mockStats.averageRating}
          color="bg-yellow-500"
        />
        <StatCard
          icon={Users}
          title="Total Clients"
          value={mockStats.totalClients}
          color="bg-purple-500"
        />
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="flex space-x-8">
          {[
            { id: 'overview', name: 'Overview' },
            { id: 'appointments', name: 'Appointments' },
            { id: 'clients', name: 'Clients' },
            { id: 'settings', name: 'Settings' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary text-primary dark:border-dark-primary dark:text-dark-primary'
                  : 'border-transparent text-textSecondary hover:text-textPrimary dark:text-dark-textSecondary dark:hover:text-dark-text'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Today's Schedule */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-textPrimary dark:text-dark-text">
                Today's Schedule
              </h2>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Add Booking
              </Button>
            </div>
            
            <div className="space-y-4">
              {mockBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-textSecondary dark:text-dark-textSecondary" />
                      <span className="font-medium text-textPrimary dark:text-dark-text">
                        {booking.time}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-textPrimary dark:text-dark-text">
                        {booking.customerName}
                      </p>
                      <p className="text-sm text-textSecondary dark:text-dark-textSecondary">
                        {booking.service}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <span className="font-semibold text-accent">
                      ${booking.price}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      booking.status === 'confirmed'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card>
            <h2 className="text-xl font-semibold text-textPrimary dark:text-dark-text mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button variant="outline" className="p-4 h-auto flex-col">
                <Calendar className="h-6 w-6 mb-2" />
                <span>Manage Schedule</span>
              </Button>
              <Button variant="outline" className="p-4 h-auto flex-col">
                <Users className="h-6 w-6 mb-2" />
                <span>View Clients</span>
              </Button>
              <Button variant="outline" className="p-4 h-auto flex-col">
                <DollarSign className="h-6 w-6 mb-2" />
                <span>Update Pricing</span>
              </Button>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'appointments' && (
        <Card>
          <h2 className="text-xl font-semibold text-textPrimary dark:text-dark-text mb-4">
            All Appointments
          </h2>
          <p className="text-textSecondary dark:text-dark-textSecondary">
            Appointment management interface would go here...
          </p>
        </Card>
      )}

      {activeTab === 'clients' && (
        <Card>
          <h2 className="text-xl font-semibold text-textPrimary dark:text-dark-text mb-4">
            Client Management
          </h2>
          <p className="text-textSecondary dark:text-dark-textSecondary">
            Client management interface would go here...
          </p>
        </Card>
      )}

      {activeTab === 'settings' && (
        <Card>
          <h2 className="text-xl font-semibold text-textPrimary dark:text-dark-text mb-4">
            Business Settings
          </h2>
          <p className="text-textSecondary dark:text-dark-textSecondary">
            Settings interface would go here...
          </p>
        </Card>
      )}
    </div>
  );
}