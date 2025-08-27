import React, { useState } from 'react';
import { Car, Users, MessageSquare, Plus, Edit, Trash2, Eye, LogOut, BarChart3 } from 'lucide-react';

interface Vehicle {
  id: number;
  make: string;
  model: string;
  year: number;
  price: string;
  mileage: string;
  fuel: string;
  seats: number;
  location: string;
  available: boolean;
  category: string;
  transmission: string;
  color: string;
}

interface Query {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  status: 'new' | 'in-progress' | 'resolved';
}

interface AdminDashboardProps {
  onLogout: () => void;
}

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [vehicles, setVehicles] = useState<Vehicle[]>([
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
      available: true,
      category: 'suv',
      transmission: 'Automatic',
      color: 'Black'
    }
  ]);

  const [queries, setQueries] = useState<Query[]>([
    {
      id: 1,
      name: 'John Mukamuri',
      email: 'john@email.com',
      phone: '+263-712-345-678',
      subject: 'Vehicle Inquiry',
      message: 'I am interested in the Toyota Camry. Can you provide more details about shipping costs?',
      date: '2025-01-15',
      status: 'new'
    },
    {
      id: 2,
      name: 'Sarah Chiweshe',
      email: 'sarah@email.com',
      phone: '+263-773-456-789',
      subject: 'Import Process',
      message: 'What documents do I need to import a car from Japan?',
      date: '2025-01-14',
      status: 'in-progress'
    }
  ]);

  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);

  const toggleVehicleAvailability = (id: number) => {
    setVehicles(vehicles.map(vehicle => 
      vehicle.id === id ? { ...vehicle, available: !vehicle.available } : vehicle
    ));
  };

  const deleteVehicle = (id: number) => {
    if (confirm('Are you sure you want to delete this vehicle?')) {
      setVehicles(vehicles.filter(vehicle => vehicle.id !== id));
    }
  };

  const updateQueryStatus = (id: number, status: 'new' | 'in-progress' | 'resolved') => {
    setQueries(queries.map(query => 
      query.id === id ? { ...query, status } : query
    ));
  };

  const stats = {
    totalVehicles: vehicles.length,
    availableVehicles: vehicles.filter(v => v.available).length,
    soldVehicles: vehicles.filter(v => !v.available).length,
    newQueries: queries.filter(q => q.status === 'new').length,
    totalQueries: queries.length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Car className="h-8 w-8 text-orange-600" />
              <span className="text-2xl font-bold text-gray-900">Tamak Admin</span>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'vehicles', label: 'Vehicles', icon: Car },
              { id: 'queries', label: 'Customer Queries', icon: MessageSquare }
            ].map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-orange-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total Vehicles</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.totalVehicles}</p>
                  </div>
                  <Car className="h-12 w-12 text-orange-600" />
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Available</p>
                    <p className="text-3xl font-bold text-green-600">{stats.availableVehicles}</p>
                  </div>
                  <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Car className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Sold</p>
                    <p className="text-3xl font-bold text-red-600">{stats.soldVehicles}</p>
                  </div>
                  <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center">
                    <Car className="h-6 w-6 text-red-600" />
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">New Queries</p>
                    <p className="text-3xl font-bold text-orange-600">{stats.newQueries}</p>
                  </div>
                  <MessageSquare className="h-12 w-12 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Queries</h3>
                <div className="space-y-4">
                  {queries.slice(0, 3).map((query) => (
                    <div key={query.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold text-gray-900">{query.name}</p>
                        <p className="text-sm text-gray-600">{query.subject}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        query.status === 'new' ? 'bg-orange-100 text-orange-600' :
                        query.status === 'in-progress' ? 'bg-blue-100 text-blue-600' :
                        query.status === 'in-progress' ? 'bg-orange-100 text-orange-600' :
                        'bg-green-100 text-green-600'
                      }`}>
                        {query.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setActiveTab('vehicles')}
                    className="w-full flex items-center space-x-3 p-3 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors"
                  >
                    <Plus className="h-5 w-5" />
                    <span>Add New Vehicle</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('queries')}
                    className="w-full flex items-center space-x-3 p-3 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors"
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span>View All Queries</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Vehicles Tab */}
        {activeTab === 'vehicles' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900">Vehicle Management</h1>
              <button
                onClick={() => setShowAddVehicle(true)}
                className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span>Add Vehicle</span>
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {vehicles.map((vehicle) => (
                      <tr key={vehicle.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {vehicle.make} {vehicle.model}
                            </div>
                            <div className="text-sm text-gray-500">{vehicle.year} • {vehicle.color}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {vehicle.price}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {vehicle.location}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            vehicle.available 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {vehicle.available ? 'Available' : 'Sold'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button
                            onClick={() => toggleVehicleAvailability(vehicle.id)}
                            className={`${
                              vehicle.available ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'
                            }`}
                          >
                            {vehicle.available ? 'Mark as Sold' : 'Mark as Available'}
                          </button>
                          <button
                            onClick={() => setEditingVehicle(vehicle)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => deleteVehicle(vehicle.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Queries Tab */}
        {activeTab === 'queries' && (
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900">Customer Queries</h1>

            <div className="bg-white rounded-xl shadow-lg">
              <div className="p-6">
                <div className="space-y-6">
                  {queries.map((query) => (
                    <div key={query.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{query.name}</h3>
                          <p className="text-sm text-gray-600">{query.email} • {query.phone}</p>
                          <p className="text-sm text-gray-500">{query.date}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <select
                            value={query.status}
                            onChange={(e) => updateQueryStatus(query.id, e.target.value as any)}
                            className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                          >
                            <option value="new">New</option>
                            <option value="in-progress">In Progress</option>
                            <option value="resolved">Resolved</option>
                          </select>
                        </div>
                      </div>
                      <div className="mb-4">
                        <p className="font-medium text-gray-900 mb-2">Subject: {query.subject}</p>
                        <p className="text-gray-700">{query.message}</p>
                      </div>
                      <div className="flex space-x-3">
                        <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors text-sm">
                          Reply via Email
                        </button>
                        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                          Call Customer
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}