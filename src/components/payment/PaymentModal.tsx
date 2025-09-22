import React, { useState } from 'react';
import { X, CreditCard, Shield } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { usePaymentContext } from '../../hooks/usePaymentContext';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  amount: number;
  booking: any;
  onPaymentSuccess: () => void;
}

export function PaymentModal({ isOpen, onClose, amount, booking, onPaymentSuccess }: PaymentModalProps) {
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePayment = async () => {
    try {
      setLoading(true);
      await createSession(`$${amount.toFixed(2)}`);
      setPaid(true);
      setTimeout(() => {
        onPaymentSuccess();
        onClose();
      }, 1500);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  if (paid) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="w-full max-w-md mx-4">
          <Card className="text-center">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-textPrimary dark:text-dark-text mb-2">
              Payment Successful!
            </h2>
            <p className="text-textSecondary dark:text-dark-textSecondary">
              Your booking has been confirmed. You'll receive a confirmation shortly.
            </p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md mx-4">
        <Card className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-textSecondary hover:text-textPrimary dark:text-dark-textSecondary dark:hover:text-dark-text"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="text-center mb-6">
            <CreditCard className="h-12 w-12 text-primary dark:text-dark-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-textPrimary dark:text-dark-text">
              Complete Payment
            </h2>
            <p className="text-textSecondary dark:text-dark-textSecondary mt-2">
              Secure payment via blockchain
            </p>
          </div>

          {/* Booking Summary */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-textPrimary dark:text-dark-text mb-3">Booking Details</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-textSecondary dark:text-dark-textSecondary">Service:</span>
                <span className="text-textPrimary dark:text-dark-text">{booking?.service}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary dark:text-dark-textSecondary">Date & Time:</span>
                <span className="text-textPrimary dark:text-dark-text">
                  {booking?.date && new Date(booking.date).toLocaleDateString()} at {booking?.time}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-textSecondary dark:text-dark-textSecondary">Location:</span>
                <span className="text-textPrimary dark:text-dark-text">
                  {booking?.isHouseCall ? 'House Call' : 'Barbershop'}
                </span>
              </div>
              <div className="border-t border-gray-200 dark:border-gray-600 pt-2 mt-3">
                <div className="flex justify-between font-semibold">
                  <span className="text-textPrimary dark:text-dark-text">Total Amount:</span>
                  <span className="text-accent text-lg">${amount.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="mb-6">
            <h3 className="font-semibold text-textPrimary dark:text-dark-text mb-3">Payment Method</h3>
            <div className="p-4 border border-primary rounded-lg bg-primary/5 dark:border-dark-primary dark:bg-dark-primary/5">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">W3</span>
                </div>
                <span className="text-textPrimary dark:text-dark-text font-medium">
                  Web3 Wallet Payment
                </span>
              </div>
              <p className="text-sm text-textSecondary dark:text-dark-textSecondary mt-2">
                Pay securely using your connected wallet
              </p>
            </div>
          </div>

          <Button 
            onClick={handlePayment}
            className="w-full"
            disabled={loading}
          >
            {loading ? 'Processing Payment...' : `Pay $${amount.toFixed(2)}`}
          </Button>

          <div className="mt-4 text-center">
            <p className="text-xs text-textSecondary dark:text-dark-textSecondary">
              🔒 Your payment is secured by blockchain technology
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}