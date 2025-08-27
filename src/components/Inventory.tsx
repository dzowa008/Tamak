import React from 'react';
import { Calendar, Fuel, Users, ArrowRight } from 'lucide-react';

const cars = [
  {
    id: 1,
    make: 'Toyota',
    model: 'Camry',
    year: 2020,
    price: '$18,500',
    mileage: '45,000 km',
    fuel: 'Hybrid',
    seats: 5,
    location: 'Japan',
    image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=500',
    available: true
  },
  {
    id: 2,
    make: 'Honda',
    model: 'CR-V',
    year: 2019,
    price: '$22,800',
    mileage: '38,000 km',
    fuel: 'Petrol',
    seats: 7,
    location: 'UK',
    image: 'https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg?auto=compress&cs=tinysrgb&w=500',
    available: true
  },
  {
    id: 3,
    make: 'BMW',
    model: 'X3',
    year: 2021,
    price: '$35,200',
    mileage: '25,000 km',
    fuel: 'Petrol',
    seats: 5,
    location: 'Dubai',
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=500',
    available: false
  },
  {
    id: 4,
    make: 'Mercedes',
    model: 'C-Class',
    year: 2020,
    price: '$28,900',
    mileage: '32,000 km',
    fuel: 'Petrol',
    seats: 5,
    location: 'UK',
    image: 'https://images.pexels.com/photos/2108562/pexels-photo-2108562.jpeg?auto=compress&cs=tinysrgb&w=500',
    available: true
  },
  {
    id: 5,
    make: 'Mazda',
    model: 'CX-5',
    year: 2019,
    price: '$19,700',
    mileage: '42,000 km',
    fuel: 'Petrol',
    seats: 5,
    location: 'Japan',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=500',
    available: true
  },
  {
    id: 6,
    make: 'Audi',
    model: 'A4',
    year: 2021,
    price: '$32,400',
    mileage: '28,000 km',
    fuel: 'Petrol',
    seats: 5,
    location: 'Dubai',
    image: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=500',
    available: true
  }
];

export function Inventory() {
  return (
    <section id="inventory" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Vehicle Inventory
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our selection of quality pre-inspected vehicles available for import. 
            All cars come with detailed inspection reports and service history.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <div key={car.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img 
                  src={car.image} 
                  alt={`${car.make} ${car.model}`}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {car.location}
                  </span>
                </div>
                {!car.available && (
                  <div className="absolute top-4 right-4">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Sold
                    </span>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900">
                    {car.make} {car.model}
                  </h3>
                  <p className="text-2xl font-bold text-orange-600">{car.price}</p>
                </div>
                
                <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{car.year}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Fuel className="h-4 w-4" />
                    <span>{car.fuel}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{car.seats} seats</span>
                  </div>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-600">Mileage: <span className="font-semibold">{car.mileage}</span></p>
                </div>
                
                <button 
                  className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-colors ${
                    car.available 
                      ? 'bg-orange-600 text-white hover:bg-orange-700' 
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                  disabled={!car.available}
                >
                  <span>{car.available ? 'Contact Agent' : 'Sold Out'}</span>
                  {car.available && <ArrowRight className="h-4 w-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-orange-600 text-white px-8 py-4 rounded-lg hover:bg-orange-700 transition-colors font-semibold">
            View All Inventory
          </button>
        </div>
      </div>
    </section>
  );
}