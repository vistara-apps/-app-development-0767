import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Scissors, Moon, Sun, Menu } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../ui/Button';

export function Navbar() {
  const { isDarkMode, toggleDarkMode, currentUser } = useApp();

  return (
    <nav className="bg-surface dark:bg-dark-surface shadow-card border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Scissors className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold text-textPrimary dark:text-dark-text">
                Cuts & Connect
              </span>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {currentUser?.role === 'barber' && (
              <Button variant="ghost" className="text-sm">
                Dashboard
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleDarkMode}
              className="p-2"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <ConnectButton />
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="sm" className="p-2">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}