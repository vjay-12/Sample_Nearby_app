import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, User, LogOut, CheckSquare } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-primary text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-tight text-white hover:text-gray-200 transition-colors">
              Near<span className="text-accent">By</span>
            </Link>
          </div>
          <div className="flex md:hidden">
            {/* Mobile menu button could go here */}
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-100 hover:text-white transition-colors">Explore</Link>
            
            {token ? (
              <>
                {user?.is_business_owner ? (
                  <Link to="/dashboard" className="text-gray-100 hover:text-white transition-colors">Dashboard</Link>
                ) : (
                  <Link to="/bookings" className="text-gray-100 hover:text-white transition-colors">My Bookings</Link>
                )}
                <div className="relative group cursor-pointer flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white font-semibold">
                    {user?.email?.[0].toUpperCase()}
                  </div>
                  <button onClick={handleLogout} className="text-gray-100 hover:text-white transition-colors flex items-center">
                    <LogOut size={18} className="mr-1" /> Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-100 hover:text-white transition-colors">Login</Link>
                <Link to="/register" className="bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-md font-medium transition-colors shadow-sm">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
