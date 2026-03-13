import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { TreePine, ArrowRight, Loader, Leaf } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Side: Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#2E7D32] text-white flex-col justify-center items-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent z-0"></div>
        
        {/* Abstract floating leaves */}
        <Leaf size={48} className="absolute top-20 left-20 text-[#81C784]/30 transform -rotate-45" />
        <Leaf size={64} className="absolute bottom-32 right-20 text-[#81C784]/20 transform rotate-45" />
        <Leaf size={32} className="absolute top-1/2 right-1/4 text-white/20 transform rotate-12" />

        <div className="relative z-10 text-center max-w-lg">
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8 backdrop-blur-sm border border-white/20">
            <TreePine size={48} className="text-[#81C784]" />
          </div>
          <h1 className="text-4xl font-bold mb-6 tracking-tight">Welcome to TreeOrbit</h1>
          <p className="text-lg text-gray-100 font-light leading-relaxed">
            Monitor urban trees, track their survival, and report their health status to help your city stay green.
          </p>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-8 bg-gray-50">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100"
        >
          <div className="flex flex-col mb-10">
            <Link to="/" className="inline-flex items-center text-[#2E7D32] mb-8 lg:hidden">
              <TreePine className="w-6 h-6 mr-2" />
              <span className="font-bold text-lg tracking-tight">TreeOrbit</span>
            </Link>
            <h2 className="text-3xl font-bold text-gray-900">Sign in</h2>
            <p className="text-gray-500 mt-2 text-sm">Welcome back! Please enter your details.</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100 flex items-start">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 mr-2 flex-shrink-0"></div>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#81C784] focus:border-transparent transition-all bg-gray-50 focus:bg-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-gray-700">Password</label>
                <a href="#" className="text-xs font-medium text-[#2E7D32] hover:underline">Forgot password?</a>
              </div>
              <input
                type="password"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#81C784] focus:border-transparent transition-all bg-gray-50 focus:bg-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center bg-[#2E7D32] text-white py-3.5 px-4 rounded-xl hover:bg-[#1B5E20] transition-colors disabled:opacity-70 disabled:cursor-not-allowed group shadow-md"
            >
              {loading ? (
                <Loader className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span className="font-bold text-base tracking-wide">Log in</span>
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500 font-medium">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#2E7D32] font-bold hover:underline">
              Sign up today
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
