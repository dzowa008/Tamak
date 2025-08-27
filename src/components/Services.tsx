import React from 'react';
import { Truck, Shield, FileText, Wrench, DollarSign, Clock } from 'lucide-react';

const services = [
  {
    icon: Truck,
    title: 'Vehicle Sourcing',
    description: 'We source your desired vehicle through SBT and BeForward platforms, with thorough inspection.',
    color: 'blue'
  },
  {
    icon: FileText,
    title: 'Documentation',
    description: 'Complete handling of import permits, customs clearance, and all required paperwork for Zimbabwe.',
    color: 'teal'
  },
  {
    icon: Shield,
    title: 'Safe Transport',
    description: 'We drive your vehicle safely from Dar es Salaam or Maputo ports directly to Zimbabwe.',
    color: 'purple'
  },
  {
    icon: Wrench,
    title: 'Pre-delivery Inspection',
    description: 'Thorough inspection and basic servicing before delivery to your location in Zimbabwe.',
    color: 'orange'
  },
  {
    icon: DollarSign,
    title: 'Competitive Pricing',
    description: 'Transparent pricing with no hidden fees. Best rates in the market.',
    color: 'green'
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Round-the-clock customer support and real-time shipment tracking.',
    color: 'red'
  }
];

const colorMap = {
  blue: 'bg-orange-100 text-orange-600',
  teal: 'bg-teal-100 text-teal-600',
  purple: 'bg-purple-100 text-purple-600',
  orange: 'bg-orange-100 text-orange-600',
  green: 'bg-green-100 text-green-600',
  red: 'bg-red-100 text-red-600'
};

export function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Complete Car Import Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From sourcing to delivery, we handle every aspect of your car import process 
            with professional expertise and attention to detail.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <div className={`inline-flex p-3 rounded-full ${colorMap[service.color as keyof typeof colorMap]} mb-6`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}