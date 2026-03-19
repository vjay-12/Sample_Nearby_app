import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import apiClient from '../api/client';
import BusinessCard from '../components/BusinessCard';
import { Search } from 'lucide-react';

const BusinessListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const categoryParam = searchParams.get('category') || '';
  const locationParam = searchParams.get('location') || '';

  const [category, setCategory] = useState(categoryParam);
  const [location, setLocation] = useState(locationParam);

  const fetchBusinesses = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/businesses/', {
        params: {
          category: categoryParam,
          location: locationParam
        }
      });
      setBusinesses(response.data);
    } catch (error) {
      console.error("Failed to fetch businesses", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, [categoryParam, locationParam]);

  const handleFilter = (e) => {
    e.preventDefault();
    setSearchParams({ category, location });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col md:flex-row items-center justify-between mb-8 pb-6 border-b border-gray-200">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Local Businesses</h1>
          <p className="text-gray-600">
            {businesses.length} {businesses.length === 1 ? 'result' : 'results'} found
            {categoryParam ? ` for "${categoryParam}"` : ''}
            {locationParam ? ` in "${locationParam}"` : ''}
          </p>
        </div>
        
        <form onSubmit={handleFilter} className="mt-4 md:mt-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <input 
            type="text" 
            placeholder="Category..." 
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary outline-none"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <input 
            type="text" 
            placeholder="Location..." 
            className="px-4 py-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary outline-none"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          <button type="submit" className="bg-primary hover:bg-primary-600 text-white px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center">
            <Search className="w-4 h-4 mr-2" /> Filter
          </button>
        </form>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : businesses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {businesses.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-lg border border-gray-100 shadow-sm">
          <p className="text-xl text-gray-500 mb-4">No businesses found matching your criteria.</p>
          <button 
            onClick={() => { setCategory(''); setLocation(''); setSearchParams({}); }}
            className="text-accent hover:underline font-medium"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default BusinessListing;
