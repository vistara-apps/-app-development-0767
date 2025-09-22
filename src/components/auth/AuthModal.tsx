import React, { useState } from 'react';
import { X, Scissors } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';
import { useApp } from '../../contexts/AppContext';
import { User } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [userRole, setUserRole] = useState<'customer' | 'barber'>('customer');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const { setCurrentUser } = useApp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newUser: User = {
      userId: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      role: userRole
    };

    setCurrentUser(newUser);
    onClose();
  };

  if (!isOpen) return null;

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
            <Scissors className="h-12 w-12 text-accent mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-textPrimary dark:text-dark-text">
              {isLogin ? 'Welcome Back' : 'Join Cuts & Connect'}
            </h2>
            <p className="text-textSecondary dark:text-dark-textSecondary mt-2">
              {isLogin ? 'Sign in to your account' : 'Create your account'}
            </p>
          </div>

          {!isLogin && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-textPrimary dark:text-dark-text mb-3">
                I am a:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setUserRole('customer')}
                  className={`p-3 rounded-md border text-sm font-medium transition-all ${
                    userRole === 'customer'
                      ? 'bg-primary text-white border-primary dark:bg-dark-primary'
                      : 'bg-gray-50 text-textPrimary border-gray-300 hover:bg-gray-100 dark:bg-dark-surface dark:text-dark-text dark:border-gray-600'
                  }`}
                >
                  Customer
                </button>
                <button
                  type="button"
                  onClick={() => setUserRole('barber')}
                  className={`p-3 rounded-md border text-sm font-medium transition-all ${
                    userRole === 'barber'
                      ? 'bg-primary text-white border-primary dark:bg-dark-primary'
                      : 'bg-gray-50 text-textPrimary border-gray-300 hover:bg-gray-100 dark:bg-dark-surface dark:text-dark-text dark:border-gray-600'
                  }`}
                >
                  Barber
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <Input
                label="Full Name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            )}
            
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />

            {!isLogin && (
              <>
                <Input
                  label="Phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
                <Input
                  label="Address"
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  required
                />
              </>
            )}

            <Button type="submit" className="w-full">
              {isLogin ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:text-primary/80 text-sm dark:text-dark-primary"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}