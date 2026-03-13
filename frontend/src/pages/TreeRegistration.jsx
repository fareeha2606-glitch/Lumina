import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TreePine, MapPin, Camera, UploadCloud, Loader, AlertCircle } from 'lucide-react';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';

const TreeRegistration = () => {
  const [species, setSpecies] = useState('');
  const [locationType, setLocationType] = useState('roadside');
  const [plantationDate, setPlantationDate] = useState(new Date().toISOString().split('T')[0]);
  const [coords, setCoords] = useState({ latitude: '', longitude: '' });
  const [photoUrl, setPhotoUrl] = useState('https://via.placeholder.com/400x300?text=Tree+Photo+Placeholder'); // Mock for Phase 3
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  const getGPSLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
          setError('');
        },
        (err) => {
          setError('Please enable location services to capture GPS coordinates.');
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!coords.latitude || !coords.longitude) {
      setError('GPS Coordinates are required.');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const { data } = await api.post('/trees', {
        species,
        plantationDate,
        latitude: coords.latitude,
        longitude: coords.longitude,
        locationType,
        photoUrl
      });
      
      setSuccess(`Tree registered successfully! QR ID: ${data.qrCodeId}`);
      setTimeout(() => navigate('/'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register tree');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-brand-200 p-6 md:p-8"
      >
        <div className="flex items-center space-x-3 mb-8 border-b border-brand-100 pb-6">
          <div className="w-10 h-10 bg-brand-900 rounded-xl flex items-center justify-center">
            <TreePine className="text-white w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-brand-900">Register New Tree</h2>
            <p className="text-brand-500 text-sm">Add a sapling to the municipal monitoring registry</p>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100 flex items-start">
            <AlertCircle className="w-5 h-5 mr-2 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm mb-6 border border-green-200 font-medium">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-brand-700 mb-2">Tree Species</label>
              <input
                type="text"
                required
                className="w-full px-4 py-3 rounded-xl border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-900 focus:border-transparent bg-brand-100/50"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                placeholder="e.g., Neem, Banyan, Oak"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-brand-700 mb-2">Plantation Date</label>
              <input
                type="date"
                required
                className="w-full px-4 py-3 rounded-xl border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-900 focus:border-transparent bg-brand-100/50"
                value={plantationDate}
                onChange={(e) => setPlantationDate(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-brand-700 mb-2">Location Type</label>
              <select
                value={locationType}
                onChange={(e) => setLocationType(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-900 focus:border-transparent bg-brand-100/50 appearance-none bg-white cursor-pointer"
              >
                <option value="roadside">Roadside</option>
                <option value="government land">Government Land</option>
                <option value="forest">Forest Area</option>
                <option value="private">Private Property</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-brand-700 mb-2">GPS Coordinates</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  readOnly
                  placeholder="Lat, Long"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 bg-brand-100 text-brand-500 font-mono text-sm"
                  value={coords.latitude ? `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}` : ''}
                />
                <button
                  type="button"
                  onClick={getGPSLocation}
                  className="px-4 py-3 bg-brand-900 text-white rounded-xl hover:bg-brand-800 transition-colors flex items-center justify-center shrink-0"
                  title="Capture Current Location"
                >
                  <MapPin className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-brand-700 mb-2">Initial Photo (Placeholder logic for Phase 3)</label>
             <div className="w-full h-48 border-2 border-dashed border-brand-300 rounded-xl bg-brand-100/50 flex flex-col items-center justify-center text-brand-500 hover:bg-brand-100 transition-colors cursor-pointer group">
                <Camera className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform text-brand-400" />
                <span className="text-sm font-medium">Click to upload sapling photo</span>
             </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-8 py-3 bg-brand-900 text-white rounded-xl hover:bg-brand-800 transition-colors flex items-center justify-center font-medium disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <Loader className="w-5 h-5 animate-spin mx-auto" />
              ) : (
                <>
                  <UploadCloud className="w-5 h-5 mr-2" />
                  Submit Registration
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default TreeRegistration;
