import React from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const agents = [
  {
    name: 'Michael Chiweshe',
    title: 'SBT Japan Representative',
    location: 'Harare, Zimbabwe',
    phone: '+263-712-345-678',
    email: 'michael@tamak.co.zw',
    whatsapp: '+263712345678',
    specialties: ['SBT Auctions', 'Japanese Imports'],
    experience: '8 Years',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    name: 'Sarah Mukamuri',
    title: 'BeForward Representative',
    location: 'Bulawayo, Zimbabwe',
    phone: '+263-773-456-789',
    email: 'sarah@tamak.co.zw',
    whatsapp: '+263773456789',
    specialties: ['BeForward Stock', 'Quality Inspection'],
    experience: '6 Years',
    image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    name: 'David Mangwende',
    title: 'SBT & BeForward Coordinator',
    location: 'Mutare, Zimbabwe',
    phone: '+263-784-567-890',
    email: 'david@tamak.co.zw',
    whatsapp: '+263784567890',
    specialties: ['Multi-Platform Sourcing', 'Logistics'],
    experience: '10 Years',
    image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];

export function Agents() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our Expert Agents
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our experienced team sources vehicles through SBT and BeForward, then handles the complete shipping process. 
            We ensure safe delivery by driving your vehicle from Dar es Salaam or Maputo directly to Zimbabwe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-center space-x-4 mb-6">
                  <img 
                    src={agent.image} 
                    alt={agent.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{agent.name}</h3>
                    <p className="text-orange-600 font-semibold">{agent.title}</p>
                    <p className="text-sm text-gray-600">{agent.experience} Experience</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span className="text-sm">{agent.location}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm">{agent.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">{agent.email}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {agent.specialties.map((specialty, i) => (
                      <span key={i} className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center space-x-2 bg-orange-600 text-white py-3 rounded-lg hover:bg-orange-700 transition-colors">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm font-semibold">Call</span>
                  </button>
                  <button className="flex items-center justify-center space-x-2 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors">
                    <MessageCircle className="h-4 w-4" />
                    <span className="text-sm font-semibold">WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need Personalized Assistance?
            </h3>
            <p className="text-gray-600 mb-6">
              Our agents are available 24/7 to answer your questions and provide personalized quotes. 
              Contact the specialist that matches your needs or reach our general support line.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors font-semibold">
                General Inquiry: +263-123-456-789
              </button>
              <button className="border-2 border-orange-600 text-orange-600 px-6 py-3 rounded-lg hover:bg-orange-50 transition-colors font-semibold">
                Email: info@tamak.co.zw
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}