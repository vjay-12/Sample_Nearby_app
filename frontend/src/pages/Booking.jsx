import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';

const Booking = () => {
  const { id } = useParams(); // Business ID
  const navigate = useNavigate();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [selectedService, setSelectedService] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const response = await apiClient.get(`/businesses/${id}`);
        setBusiness(response.data);
      } catch (error) {
        console.error("Failed to fetch business details", error);
        setError("Failed to load business details.");
      } finally {
        setLoading(false);
      }
    };
    fetchBusiness();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');
    
    // Combine date and time
    const dateTimeString = `${appointmentDate}T${appointmentTime}:00`;
    let dateTime;
    try {
      dateTime = new Date(dateTimeString).toISOString();
    } catch (err) {
      setError("Invalid date/time format");
      return;
    }

    try {
      const payload = {
        business_id: parseInt(id),
        service_id: selectedService ? parseInt(selectedService) : null,
        appointment_time: dateTime
      };
      
      await apiClient.post('/bookings/', payload);
      // Success! Redirect to user bookings dashboard
      navigate('/bookings');
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to make booking. Please Make sure you are logged in.");
    }
  };

  if (loading) return <div className="text-center py-20 animate-pulse text-lg text-gray-500">Loading booking form...</div>;
  if (!business) return <div className="text-center py-20 text-red-500">Cannot book. Business not found.</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-primary px-8 py-6 text-white text-center">
          <h1 className="text-2xl font-bold mb-2">Book an Appointment</h1>
          <p className="text-primary-100">with <span className="font-semibold text-white">{business.name}</span></p>
        </div>
        
        <div className="p-8">
          {error && <div className="bg-red-50 text-red-500 p-4 rounded-md mb-6 border border-red-100">{error}</div>}
          
          <form onSubmit={handleBooking} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Select Service (Optional)</label>
              <select 
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-primary focus:border-primary bg-white"
              >
                <option value="">-- Choose a Service --</option>
                {business.services && business.services.map(s => (
                  <option key={s.id} value={s.id}>{s.name} - ${s.price.toFixed(2)}</option>
                ))}
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                <input 
                  type="date"
                  required
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                <input 
                  type="time"
                  required
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                />
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-100">
              <button 
                type="submit" 
                className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-sm text-lg"
              >
                Confirm Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Booking;
