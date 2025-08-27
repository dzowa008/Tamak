import React from 'react';
import { Car, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Car className="h-8 w-8 text-orange-400" />
              <span className="text-2xl font-bold">Tamak</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Your trusted partner for importing quality vehicles from Japan to Zimbabwe via SBT and BeForward. 
              We ensure safe road transport from Dar es Salaam and Maputo ports since 2009.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-orange-600 p-2 rounded-full hover:bg-orange-700 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-orange-400 p-2 rounded-full hover:bg-orange-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-pink-600 p-2 rounded-full hover:bg-pink-700 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-orange-700 p-2 rounded-full hover:bg-orange-800 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Vehicle Sourcing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Logistics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Customs Clearance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Insurance Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pre-delivery Inspection</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Our Process</h3>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">SBT Platform Sourcing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">BeForward Platform Sourcing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dar es Salaam Port</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Maputo Port</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Road Transport to Zimbabwe</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Door-to-Door Delivery</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-orange-400 mt-1" />
                <div className="text-gray-300">
                  <p>123 Samora Machel Avenue</p>
                  <p>Harare, Zimbabwe</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-orange-400" />
                <span className="text-gray-300">+263-123-456-789</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-orange-400" />
                <span className="text-gray-300">info@tamak.co.zw</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              <p>&copy; 2025 Tamak. All rights reserved.</p>
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}