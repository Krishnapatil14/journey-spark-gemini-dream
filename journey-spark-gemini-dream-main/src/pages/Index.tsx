
import React from 'react';
import TravelPlannerForm from '../components/TravelPlannerForm';
import { MapPin, Compass, Calendar, Users } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-orange-50 to-blue-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Compass className="w-10 h-10" />
            <h1 className="text-4xl md:text-5xl font-bold">TravelGenie</h1>
          </div>
          <p className="text-xl md:text-2xl text-blue-100 mb-2">AI-Powered Travel Planning</p>
          <p className="text-lg text-blue-200">Let our AI create the perfect itinerary for your next adventure</p>
        </div>
      </div>

      {/* Features */}
      <div className="container mx-auto py-8 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-lg text-center transform hover:scale-105 transition-transform">
            <MapPin className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Smart Destinations</h3>
            <p className="text-gray-600">AI-curated recommendations based on your preferences</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg text-center transform hover:scale-105 transition-transform">
            <Calendar className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Perfect Timing</h3>
            <p className="text-gray-600">Optimized schedules and seasonal recommendations</p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-lg text-center transform hover:scale-105 transition-transform">
            <Users className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Group Planning</h3>
            <p className="text-gray-600">Tailored experiences for any group size</p>
          </div>
        </div>

        {/* Travel Planner Form */}
        <TravelPlannerForm />
      </div>
    </div>
  );
};

export default Index;
