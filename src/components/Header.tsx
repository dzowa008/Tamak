import React, { useState } from 'react';
import { Car, Menu, X, Phone, Mail } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-orange-600" />
            <span className="text-2xl font-bold text-gray-900">Tamak</span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-orange-600 transition-colors">Home</a>
            <a href="#services" className="text-gray-700 hover:text-orange-600 transition-colors">Services</a>
            <a href="/vehicles" className="text-gray-700 hover:text-orange-600 transition-colors">All Vehicles</a>
            <a href="#process" className="text-gray-700 hover:text-orange-600 transition-colors">Process</a>
            <a href="#contact" className="text-gray-700 hover:text-orange-600 transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>+263-123-456-789</span>
            </div>
            <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors">
              Get Quote
            </button>
          </div>

          <button 
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-3 space-y-1">
            <a href="#home" className="block px-3 py-2 text-gray-700">Home</a>
            <a href="#services" className="block px-3 py-2 text-gray-700">Services</a>
            <a href="/vehicles" className="block px-3 py-2 text-gray-700">All Vehicles</a>
            <a href="#process" className="block px-3 py-2 text-gray-700">Process</a>
            <a href="#contact" className="block px-3 py-2 text-gray-700">Contact</a>
            <div className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-600">
              <Phone className="h-4 w-4" />
              <span>+263-123-456-789</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}