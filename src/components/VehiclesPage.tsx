import React, { useState } from 'react';
import { Calendar, Fuel, Users, ArrowRight, Filter, Search, MapPin } from 'lucide-react';

const allCars = [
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
    available: true,
    category: 'sedan',
    transmission: 'Automatic',
    color: 'Silver'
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
    available: true,
    category: 'suv',
    transmission: 'Automatic',
    color: 'Black'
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
    available: false,
    category: 'suv',
    transmission: 'Automatic',
    color: 'White'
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
    available: true,
    category: 'sedan',
    transmission: 'Automatic',
    color: 'Blue'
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
    available: true,
    category: 'suv',
    transmission: 'Automatic',
    color: 'Red'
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
    available: true,
    category: 'sedan',
    transmission: 'Automatic',
    color: 'Gray'
  },
  {
    id: 7,
    make: 'Nissan',
    model: 'Altima',
    year: 2020,
    price: '$16,800',
    mileage: '52,000 km',
    fuel: 'Petrol',
    seats: 5,
    location: 'Japan',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=500',
    available: true,
    category: 'sedan',
    transmission: 'CVT',
    color: 'White'
  },
  {
    id: 8,
    make: 'Ford',
    model: 'Explorer',
    year: 2019,
    price: '$24,500',
    mileage: '48,000 km',
    fuel: 'Petrol',
    seats: 7,
    location: 'UK',
    image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=500',
    available: true,
    category: 'suv',
    transmission: 'Automatic',
    color: 'Black'
  }
];

export function VehiclesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredCars = allCars.filter(car => {
    const matchesSearch = car.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    const matchesLocation = selectedLocation === 'all' || car.location === selectedLocation;
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      const price = parseInt(car.price.replace(/[$,]/g, ''));
      switch (priceRange) {
        case 'under20k':
          matchesPrice = price < 20000;
          break;
        case '20k-30k':
          matchesPrice = price >= 20000 && price <= 30000;
          break;
        case 'over30k':
          matchesPrice = price > 30000;
          break;
      }
    }
    
    return matchesSearch && matchesCategory && matchesLocation && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Available Vehicles</h1>
          <p className="text-xl text-gray-600">
            Browse our complete inventory of quality pre-inspected vehicles ready for import to Zimbabwe.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by make or model..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
            >
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </button>
          </div>

          {showFilters && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-gray-200">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="all">All Categories</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="hatchback">Hatchback</option>
                  <option value="truck">Truck</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="all">All Locations</option>
                  <option value="Japan">Japan</option>
                  <option value="UK">United Kingdom</option>
                  <option value="Dubai">Dubai</option>
                  <option value="Singapore">Singapore</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  <option value="all">All Prices</option>
                  <option value="under20k">Under $20,000</option>
                  <option value="20k-30k">$20,000 - $30,000</option>
                  <option value="over30k">Over $30,000</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredCars.length} of {allCars.length} vehicles
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
            <div key={car.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="relative">
                <img 
                  src={car.image} 
                  alt={`${car.make} ${car.model}`}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{car.location}</span>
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
                
                <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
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
                
                <div className="mb-4 space-y-1 text-sm text-gray-600">
                  <p>Mileage: <span className="font-semibold">{car.mileage}</span></p>
                  <p>Transmission: <span className="font-semibold">{car.transmission}</span></p>
                  <p>Color: <span className="font-semibold">{car.color}</span></p>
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

        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">No vehicles found matching your criteria.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSelectedLocation('all');
                setPriceRange('all');
              }}
              className="mt-4 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}