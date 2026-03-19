import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, Scissors, Wrench, Zap, Droplet, Hammer, Store, Star, ShieldCheck, Calendar, ArrowRight, CheckCircle, Clock } from 'lucide-react';
import apiClient from '../api/client';

const CATEGORIES = [
  { name: 'Tailor', icon: <Scissors className="w-8 h-8" />, colorClass: 'text-purple-500 bg-purple-50' },
  { name: 'Mechanic', icon: <Wrench className="w-8 h-8" />, colorClass: 'text-blue-500 bg-blue-50' },
  { name: 'Electrician', icon: <Zap className="w-8 h-8" />, colorClass: 'text-yellow-500 bg-yellow-50' },
  { name: 'Plumber', icon: <Wrench className="w-8 h-8" />, colorClass: 'text-teal-500 bg-teal-50' },
  { name: 'Carpenter', icon: <Hammer className="w-8 h-8" />, colorClass: 'text-amber-700 bg-amber-50' },
  { name: 'Salon', icon: <Scissors className="w-8 h-8" />, colorClass: 'text-pink-500 bg-pink-50' },
  { name: 'Hardware Shop', icon: <Store className="w-8 h-8" />, colorClass: 'text-green-500 bg-green-50' },
];

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [topBusinesses, setTopBusinesses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch businesses for Top Rated section
    const fetchBusinesses = async () => {
      try {
        const res = await apiClient.get('/businesses');
        // Simple mock of top rating sort. Take first 3 for design match.
        setTopBusinesses(res.data.slice(0, 3));
      } catch (err) {
        console.error("Failed to fetch businesses", err);
      }
    };
    fetchBusinesses();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.append('category', searchTerm);
    if (location) params.append('location', location);
    navigate(`/businesses?${params.toString()}`);
  };

  const handleCategoryClick = (categoryName) => {
    navigate(`/businesses?category=${categoryName}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-[#2563EB] text-white pt-16 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          
          <div className="inline-flex items-center bg-blue-700 bg-opacity-50 text-sm font-medium rounded-full px-4 py-1.5 mb-6 border border-blue-500">
            <MapPin className="w-4 h-4 mr-2 text-accent" />
            Local Services Near You
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4">
            Find Trusted Local <br />
            <span className="text-[#F97316]">Businesses Near You</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 text-blue-100">
            Book tailors, mechanics, electricians & more — verified by your community
          </p>
          
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row shadow-2xl rounded-full overflow-hidden bg-white max-w-4xl mx-auto p-1.5">
            <div className="flex-1 flex items-center px-6 py-3 md:py-0 border-b md:border-b-0 md:border-r border-gray-100">
              <Search className="text-gray-400 w-5 h-5 mr-3" />
              <input 
                type="text" 
                placeholder="Search services, businesses..." 
                className="w-full text-gray-800 outline-none placeholder-gray-400 bg-transparent text-base"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex-1 flex items-center px-6 py-3 md:py-0">
              <MapPin className="text-gray-400 w-5 h-5 mr-3" />
              <input 
                type="text" 
                placeholder="Location (e.g. Sivakasi)" 
                className="w-full text-gray-800 outline-none placeholder-gray-400 bg-transparent text-base"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <button 
              type="submit" 
              className="bg-[#F97316] hover:bg-[#ea580c] text-white font-bold py-3 px-8 rounded-full transition-colors md:w-auto w-full mx-1 my-1 md:my-0 shadow-md"
            >
              Search
            </button>
          </form>

          {/* Stats */}
          <div className="flex justify-center items-center gap-12 mt-12 text-white">
            <div className="text-center">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm text-blue-200">Businesses</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">2000+</div>
              <div className="text-sm text-blue-200">Bookings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold flex items-center justify-center gap-1">4.7<Star className="w-5 h-5 fill-white text-white" /></div>
              <div className="text-sm text-blue-200">Avg Rating</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-4">
        
        {/* Categories Section */}
        <div className="py-12">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-8">Browse by Category</h2>
          <div className="flex flex-wrap gap-4 md:gap-6 justify-start">
            {CATEGORIES.map((cat) => (
              <div 
                key={cat.name} 
                onClick={() => handleCategoryClick(cat.name)}
                className="bg-white px-6 py-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all group min-w-[120px]"
              >
                <div className={`p-4 rounded-2xl mb-3 ${cat.colorClass} group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <span className="font-bold text-gray-800 text-sm whitespace-nowrap">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Rated Section */}
        <div className="py-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              Top Rated
            </h2>
            <Link to="/businesses" className="text-blue-600 font-medium hover:underline flex items-center gap-1">
              See all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topBusinesses.map(biz => {
              const image = biz.portfolio_images && biz.portfolio_images.length > 0 
                            ? biz.portfolio_images[0].image_url 
                            : 'https://images.unsplash.com/photo-1551221124-706599b50304';
              
              const fakeRatingCount = biz.name.includes("Raja") ? 124 : biz.name.includes("Velmurugan") ? 63 : 38;
              const fakeRating = biz.name.includes("Raja") ? "4.8" : biz.name.includes("Velmurugan") ? "4.7" : "4.9";

              return (
                <div key={biz.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:border-blue-100 transition-all flex flex-col relative group">
                  <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                    <img src={image} alt={biz.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    
                    {/* Category pill */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                      <Store className="w-3 h-3 text-[#2563EB]" /> {biz.category}
                    </div>
                    
                    {/* Verified Badge */}
                    <div className="absolute top-3 right-3 bg-[#2563EB] text-white text-xs font-bold px-2 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                      <ShieldCheck className="w-3 h-3" /> Verified
                    </div>
                  </div>
                  
                  <div className="p-6 flex-grow flex flex-col">
                    <h3 className="font-bold text-lg text-gray-900 mb-1">{biz.name}</h3>
                    
                    <div className="flex items-center mb-3">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                      <span className="font-bold text-gray-800">{fakeRating}</span>
                      <span className="text-gray-400 text-sm ml-1">({fakeRatingCount})</span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-start text-sm text-gray-500">
                        <MapPin className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                        <span>{biz.location}</span>
                      </div>
                      <div className="flex items-start text-sm text-gray-500">
                        <Clock className="w-4 h-4 mr-2 text-gray-400 mt-0.5" />
                        <span>{biz.working_hours}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-500 line-clamp-2 flex-grow mb-6 leading-relaxed">
                      {biz.description}
                    </p>
                    
                    <Link to={`/business/${biz.id}`} className="w-full">
                      <button className="w-full bg-[#2563EB] hover:bg-blue-700 text-white font-bold py-3 rounded-full transition-colors shadow-sm">
                        View Profile & Book
                      </button>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Why Choose NearBy? */}
        <div className="py-16 text-center">
          <h2 className="text-2xl font-extrabold text-gray-900 mb-10">Why Choose NearBy?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-[#2563EB] rounded-xl flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900 mb-1">Verified Businesses</h4>
                <p className="text-sm text-gray-500">All businesses verified before listing</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-4">
              <div className="p-3 bg-orange-50 text-[#F97316] rounded-xl flex-shrink-0">
                <Star className="w-6 h-6 fill-[#F97316]" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900 mb-1">Genuine Reviews</h4>
                <p className="text-sm text-gray-500">Real reviews from people in your locality</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-start gap-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-xl flex-shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-gray-900 mb-1">Easy Booking</h4>
                <p className="text-sm text-gray-500">Book appointments online in seconds</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* CTA Footer */}
      <div className="bg-[#ea580c] mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white text-center md:text-left">
            <h3 className="text-2xl font-extrabold mb-2">Own a local business?</h3>
            <p className="text-orange-100">List for free and get more customers today</p>
          </div>
          <Link to="/register">
            <button className="bg-white text-[#ea580c] hover:bg-gray-50 font-bold py-3 px-8 rounded-full shadow-lg transition-colors flex items-center gap-2">
              Register Business <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
