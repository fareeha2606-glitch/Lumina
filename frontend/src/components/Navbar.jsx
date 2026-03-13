import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TreePine, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-[#2E7D32] text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <TreePine size={28} className="text-[#81C784]" />
              <span className="font-bold text-xl tracking-wide">TreeOrbit</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-[#81C784] transition">Home</Link>
            <Link to="/map" className="hover:text-[#81C784] transition">Map</Link>
            <Link to="/about" className="hover:text-[#81C784] transition">About</Link>
            {user ? (
              <>
                <Link to="/dashboard" className="hover:text-[#81C784] transition">Dashboard</Link>
                <Link to="/notifications" className="hover:text-[#81C784] transition">Alerts</Link>
                <Link to="/profile" className="hover:text-[#81C784] transition">Profile</Link>
                <div className="flex items-center gap-4 ml-4 pl-4 border-l border-[#81C784]/30">
                  <span className="text-sm border border-[#81C784] bg-[#1B5E20] rounded-full px-3 py-1 capitalize">
                    {user.role}
                  </span>
                  <button onClick={handleLogout} title="Logout" className="hover:text-red-300 transition">
                    <LogOut size={20} />
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-4 ml-4">
                <Link to="/login" className="hover:text-[#81C784] transition">Login</Link>
                <Link to="/register" className="bg-[#81C784] text-[#1B5E20] px-4 py-2 rounded-md font-semibold hover:bg-white transition shadow-sm">
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-[#81C784] transition">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-[#1B5E20] pb-4 px-4 shadow-inner border-t border-[#2E7D32]">
           <div className="flex flex-col space-y-4 pt-4">
            <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-[#81C784] block font-medium">Home</Link>
            <Link to="/map" onClick={() => setIsOpen(false)} className="hover:text-[#81C784] block font-medium">Map</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="hover:text-[#81C784] block font-medium">About</Link>
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setIsOpen(false)} className="hover:text-[#81C784] block font-medium">Dashboard</Link>
                <Link to="/notifications" onClick={() => setIsOpen(false)} className="hover:text-[#81C784] block font-medium">Alerts</Link>
                <Link to="/profile" onClick={() => setIsOpen(false)} className="hover:text-[#81C784] block font-medium">Profile</Link>
                <div className="pt-2 mt-2 border-t border-[#2E7D32]">
                    <span className="text-sm text-[#81C784] block mb-2 capitalize px-1">Role: {user.role}</span>
                    <button onClick={handleLogout} className="text-left text-red-300 w-full font-medium">Logout</button>
                </div>
              </>
            ) : (
              <div className="pt-2 mt-2 border-t border-[#2E7D32] flex flex-col space-y-3">
                <Link to="/login" onClick={() => setIsOpen(false)} className="hover:text-[#81C784] block font-medium">Login</Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="text-[#81C784] font-medium">Sign Up</Link>
              </div>
            )}
           </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
