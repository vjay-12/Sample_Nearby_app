import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { MapPin, Phone, Star, Clock, CheckCircle } from 'lucide-react';

const BusinessProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const response = await apiClient.get(`/businesses/${id}`);
        setBusiness(response.data);
      } catch (error) {
        console.error("Failed to fetch business details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBusiness();
  }, [id]);

  if (loading) return (
    <div className="flex justify-center items-center py-32">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );

  if (!business) return (
    <div className="text-center py-32 text-xl text-gray-500">Business not found.</div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
        <div className="h-64 bg-primary-100 relative">
          {business.portfolio_images && business.portfolio_images.length > 0 ? (
            <img 
              src={business.portfolio_images[0].image_url} 
              alt={business.name} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-primary-600 to-primary-900">
              <span className="text-white text-4xl font-bold opacity-50">{business.category}</span>
            </div>
          )}
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-accent flex items-center shadow-lg">
            <Star className="w-4 h-4 mr-1 fill-current" />
            {business.average_rating ? business.average_rating.toFixed(1) : "No Reviews Yet"}
          </div>
        </div>
        
        <div className="p-8 sm:flex sm:items-start sm:justify-between">
          <div className="mb-6 sm:mb-0">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{business.name}</h1>
            <span className="inline-block bg-primary-50 text-primary-600 font-semibold px-3 py-1 rounded-full text-sm mb-4">
              {business.category}
            </span>
            <div className="space-y-2 text-gray-600">
              <div className="flex items-center"><MapPin className="w-5 h-5 mr-3 text-gray-400" /> {business.location}</div>
              <div className="flex items-center"><Phone className="w-5 h-5 mr-3 text-gray-400" /> {business.phone}</div>
              <div className="flex items-center"><Clock className="w-5 h-5 mr-3 text-gray-400" /> {business.working_hours}</div>
            </div>
          </div>
          <div className="flex flex-col space-y-3 sm:min-w-[200px]">
            <button 
              onClick={() => navigate(`/book/${business.id}`)}
              className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md flex justify-center items-center"
            >
              Book Appointment
            </button>
            <button className="w-full bg-white hover:bg-gray-50 text-primary border border-primary-200 font-semibold py-3 px-6 rounded-lg transition-colors">
              Request Quote
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About Us</h2>
            <p className="text-gray-600 whitespace-pre-line leading-relaxed">{business.description}</p>
          </section>

          <section className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Services & Pricing</h2>
            {business.services && business.services.length > 0 ? (
              <div className="space-y-4">
                {business.services.map((service) => (
                  <div key={service.id} className="flex justify-between items-center p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-primary-100 transition-colors">
                    <div>
                      <h4 className="font-semibold text-gray-900 text-lg">{service.name}</h4>
                      {service.description && <p className="text-sm text-gray-500 mt-1">{service.description}</p>}
                    </div>
                    <span className="font-bold text-lg text-primary">${service.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic">No services listed yet.</p>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Portfolio</h2>
            {business.portfolio_images && business.portfolio_images.length > 0 ? (
              <div className="grid grid-cols-2 gap-3">
                {business.portfolio_images.slice(0, 4).map((img, idx) => (
                  <img key={idx} src={img.image_url} alt="Portfolio" className="w-full h-24 object-cover rounded-md" />
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic text-sm">No portfolio images uploaded.</p>
            )}
          </section>

          <section className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex justify-between items-center">
              Reviews 
              <span className="bg-primary/10 text-primary text-sm px-2 py-1 rounded font-semibold">
                {business.reviews ? business.reviews.length : 0}
              </span>
            </h2>
            {business.reviews && business.reviews.length > 0 ? (
              <div className="space-y-4">
                {business.reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                    <div className="flex items-center text-accent mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm italic">"{review.text}"</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 italic text-sm">No reviews yet.</p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;
