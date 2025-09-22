export interface User {
  userId: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  role: 'customer' | 'barber';
  paymentDetails?: any;
}

export interface BarberProfile {
  barberId: string;
  userId: string;
  specialties: string[];
  pricing: Record<string, number>;
  availability: any;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  rating: number;
  bio?: string;
  experience?: string;
}

export interface Booking {
  bookingId: string;
  customerId: string;
  barberId: string;
  serviceType: string;
  dateTime: Date;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  isHouseCall?: boolean;
  address?: string;
  notes?: string;
}

export interface Review {
  reviewId: string;
  bookingId: string;
  customerId: string;
  barberId: string;
  rating: number;
  comment: string;
  dateTime: Date;
}

export interface Promotion {
  promotionId: string;
  barberId: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  startDate: Date;
  endDate: Date;
  usageLimit: number;
}