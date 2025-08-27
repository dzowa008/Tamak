import React from 'react';
import { Search, FileText, Ship, CheckCircle } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      icon: Search,
      title: 'Browse & Select',
      description: 'Choose from vehicles sourced through SBT and BeForward platforms from Japan.',
      duration: '1-2 days'
    },
    {
      icon: FileText,
      title: 'Documentation',
      description: 'We handle all paperwork including import permits, customs clearance, and Zimbabwe registration.',
      duration: '3-5 days'
    },
    {
      icon: Ship,
      title: 'Shipping & Road Transport',
      description: 'Vehicle shipped to Dar es Salaam or Maputo, then driven safely to Zimbabwe by our team.',
      duration: '4-8 weeks'
    },
    {
      icon: CheckCircle,
      title: 'Delivery & Handover',
      description: 'Final inspection, Zimbabwe customs clearance, and delivery to your preferred location.',
      duration: '2-3 days'
    }
  ];

  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our streamlined process makes importing your dream car simple and stress-free
          </p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-orange-200"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center relative z-10">
                    <div className="relative inline-block mb-6">
                      <div className="bg-orange-100 p-4 rounded-full">
                        <IconComponent className="h-8 w-8 text-orange-600" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {step.description}
                    </p>
                    
                    <div className="inline-block bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                      {step.duration}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 text-center">
          <div className="bg-orange-600 text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Import Your Car?</h3>
            <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have successfully imported their vehicles through Tamak
            </p>
            <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-orange-50 transition-colors duration-200">
              Start Your Import Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;

export { Process }