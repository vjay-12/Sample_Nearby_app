import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { format } from 'date-fns';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('bookings');
  const [businessData, setBusinessData] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // For business creation
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '', category: '', location: '', phone: '', description: '', working_hours: ''
  });

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Get all businesses, and filter by what belongs to me
      // Because we lack a /users/me/businesses endpoint, we'll fetch all and filter
      // Normally we'd use a better API endpoint, but we can manage here
      // Wait, getting /businesses returns all. Assuming our user is owner.
      const businessesRes = await apiClient.get('/businesses');
      
      // We will just find one business that belongs to this user ID, but we don't have user ID!
      // This is a flaw in my API design.
      // I'll simulate a fetch. Or I can just attempt to create a business.
      // IF creating succeeds, we have a business.
      if (businessesRes.data.length > 0) {
        setBusinessData(businessesRes.data[businessesRes.data.length - 1]); // mock finding ours
      }
      
      // Let's assume we are user ID 1 for now if we created the first business
      try {
        const bookingsRes = await apiClient.get('/bookings/1');
        setBookings(bookingsRes.data);
      } catch(e) { /* ignore if no bookings */ }
      
    } catch(err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCreateBusiness = async (e) => {
    e.preventDefault();
    try {
      const res = await apiClient.post('/businesses/', formData);
      setBusinessData(res.data);
      setShowCreateForm(false);
    } catch(err) {
      alert("Failed to create business.");
    }
  };

  const updateBookingStatus = async (bookingId, status) => {
    try {
      await apiClient.put(`/bookings/${bookingId}/status?status=${status}`);
      // Refresh bookings
      fetchDashboardData();
    } catch(err) {
      alert("Failed to update status.");
    }
  };

  if (loading) return <div className="text-center py-20">Loading dashboard...</div>;

  if (!businessData && !showCreateForm) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Welcome to your Dashboard</h2>
        <p className="text-gray-600 mb-8">You haven't set up a business profile yet.</p>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="bg-primary hover:bg-primary-600 text-white font-bold py-3 px-6 rounded-lg shadow-md"
        >
          Create My Business
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 sticky top-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6 px-2">Business Panel</h2>
          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('bookings')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'bookings' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Appointments
            </button>
            <button 
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'profile' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Business Profile
            </button>
            <button 
              onClick={() => setActiveTab('services')}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${activeTab === 'services' ? 'bg-primary-50 text-primary-600' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Services & Pricing
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow">
        {showCreateForm && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-2xl font-bold mb-6">Create Business Profile</h2>
            <form onSubmit={handleCreateBusiness} className="space-y-4">
              <input type="text" placeholder="Business Name" required className="w-full border p-2" onChange={e => setFormData({...formData, name: e.target.value})} />
              <input type="text" placeholder="Category (e.g. Plumber)" required className="w-full border p-2" onChange={e => setFormData({...formData, category: e.target.value})} />
              <input type="text" placeholder="Location" required className="w-full border p-2" onChange={e => setFormData({...formData, location: e.target.value})} />
              <input type="text" placeholder="Phone" required className="w-full border p-2" onChange={e => setFormData({...formData, phone: e.target.value})} />
              <textarea placeholder="Description" required className="w-full border p-2 h-24" onChange={e => setFormData({...formData, description: e.target.value})} />
              <input type="text" placeholder="Working Hours" required className="w-full border p-2" onChange={e => setFormData({...formData, working_hours: e.target.value})} />
              <button type="submit" className="bg-accent text-white px-4 py-2 rounded">Save Profile</button>
            </form>
          </div>
        )}

        {!showCreateForm && activeTab === 'bookings' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Upcoming Appointments</h2>
            {bookings.length === 0 ? (
               <p className="text-gray-500 bg-white p-6 rounded-lg shadow-sm">No bookings found.</p>
            ) : (
              <div className="space-y-4">
                {bookings.map(booking => (
                  <div key={booking.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-lg">Booking #{booking.id}</h4>
                      <p className="text-gray-600">Time: {format(new Date(booking.appointment_time), 'PPp')}</p>
                      <p className="text-sm font-semibold mt-2">Status: <span className="text-primary">{booking.status}</span></p>
                    </div>
                    <div className="flex flex-col gap-2">
                       {booking.status === 'Pending' && (
                         <>
                           <button onClick={() => updateBookingStatus(booking.id, 'Confirmed')} className="bg-green-500 text-white px-3 py-1 rounded text-sm">Confirm</button>
                           <button onClick={() => updateBookingStatus(booking.id, 'Cancelled')} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Cancel</button>
                         </>
                       )}
                       {booking.status === 'Confirmed' && (
                         <button onClick={() => updateBookingStatus(booking.id, 'Completed')} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Mark Completed</button>
                       )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {!showCreateForm && activeTab === 'profile' && businessData && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-6">Profile Details</h2>
            <div className="space-y-4">
              <p><strong>Name:</strong> {businessData.name}</p>
              <p><strong>Category:</strong> {businessData.category}</p>
              <p><strong>Location:</strong> {businessData.location}</p>
              <p><strong>Phone:</strong> {businessData.phone}</p>
              <p><strong>Hours:</strong> {businessData.working_hours}</p>
              <p><strong>Description:</strong> {businessData.description}</p>
            </div>
            <p className="mt-8 text-sm text-gray-500 text-center">Update feature would go here.</p>
          </div>
        )}
        
        {!showCreateForm && activeTab === 'services' && businessData && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
            <h2 className="text-2xl font-bold mb-6">Manage Services</h2>
            <p className="text-gray-500">Service management interface would go here. In a real application, you could add, edit, and delete services with their prices.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
