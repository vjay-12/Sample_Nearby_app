import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock } from 'lucide-react';

const BusinessCard = ({ business }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
      {/* Since we might not have images initially, use a placeholder color based on ID or constant */}
      <div className="h-48 bg-primary-100 w-full flex items-center justify-center overflow-hidden">
        {business.portfolio_images && business.portfolio_images.length > 0 ? (
          <img 
            src={business.portfolio_images[0].image_url} 
            alt={business.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="text-primary-500 font-semibold text-lg">{business.category}</span>
        )}
      </div>
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 truncate pr-2">{business.name}</h3>
          <div className="flex items-center text-accent bg-accent/10 px-2 py-1 rounded text-sm font-semibold">
            <Star className="w-4 h-4 mr-1 fill-current" />
            {business.average_rating ? business.average_rating.toFixed(1) : "New"}
          </div>
        </div>
        
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 min-h-[40px]">{business.description}</p>
        
        <div className="mt-auto space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" />
            <span className="truncate">{business.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2 text-gray-400 flex-shrink-0" />
            <span className="truncate">{business.working_hours}</span>
          </div>
        </div>
        
        <div className="mt-5 pt-4 border-t border-gray-100 flex justify-between items-center">
          <span className="text-sm font-medium text-primary bg-primary-50 px-2 py-1 rounded">
            {business.category}
          </span>
          <Link 
            to={`/business/${business.id}`}
            className="text-white bg-primary hover:bg-primary-600 px-4 py-2 rounded-md font-medium text-sm transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
