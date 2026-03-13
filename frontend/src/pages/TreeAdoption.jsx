import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, TreePine, Heart, Leaf, Loader, CheckCircle } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const TreeAdoption = () => {
  const { user } = useAuth();
  const [nearbyTrees, setNearbyTrees] = useState([]);
  const [adoptedTrees, setAdoptedTrees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adoptionMessage, setAdoptionMessage] = useState({ id: null, msg: '' });

  useEffect(() => {
    // Fetch mock data representing nearby available trees and user's adopted trees
    const fetchTrees = async () => {
      try {
        setLoading(true);
        // In a real app we'd fetch based on user location and adoption status
        // For the wireframe, we'll use mock data
        
        setTimeout(() => {
          setNearbyTrees([
            { _id: 't1', qrCodeId: '2034', species: 'Banyan Tree', locationDesc: 'Central Park', distance: '0.8 km' },
            { _id: 't2', qrCodeId: '3099', species: 'Peepal', locationDesc: 'Sector 4 Avenue', distance: '1.2 km' },
            { _id: 't3', qrCodeId: '4012', species: 'Mango Tree', locationDesc: 'City Library Garden', distance: '2.5 km' },
          ]);
          
          setAdoptedTrees([
            { _id: 'a1', qrCodeId: '1023', species: 'Neem', adoptedDate: '12 Aug 2025' },
            { _id: 'a2', qrCodeId: '3045', species: 'Oak', adoptedDate: '05 Jan 2026' },
          ]);
          setLoading(false);
        }, 800);
      } catch (err) {
        console.error("Failed to fetch trees", err);
        setLoading(false);
      }
    };
    
    fetchTrees();
  }, []);

  const handleAdopt = (treeId) => {
    // Simulate adoption process
    setAdoptionMessage({ id: treeId, msg: 'Adopting...' });
    
    setTimeout(() => {
      const treeToAdopt = nearbyTrees.find(t => t._id === treeId);
      
      // Move from nearby to adopted
      setNearbyTrees(prev => prev.filter(t => t._id !== treeId));
      setAdoptedTrees(prev => [{
        _id: `new-${treeId}`, 
        qrCodeId: treeToAdopt.qrCodeId, 
        species: treeToAdopt.species,
        adoptedDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
      }, ...prev]);
      
      setAdoptionMessage({ id: null, msg: '' });
    }, 1500);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader className="w-8 h-8 animate-spin text-[#2E7D32]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#e8f5e9] mb-4 text-[#2E7D32]">
            <Heart size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Tree Adoption Program</h1>
          <p className="mt-3 max-w-2xl mx-auto text-lg text-gray-500">
            Take responsibility for a newly planted tree near you. Help it grow by reporting its health and watering it regularly.
          </p>
        </div>

        {/* Available Trees Section */}
        <section>
          <div className="flex items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <MapPin className="text-[#81C784] mr-2" size={24} />
              Adopt Trees Near You
            </h2>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2">
            {nearbyTrees.length === 0 ? (
              <div className="col-span-full bg-white p-8 rounded-2xl border border-gray-100 text-center">
                <Leaf className="mx-auto text-gray-300 mb-3" size={40} />
                <p className="text-gray-500">No trees available for adoption nearby right now. Check back later!</p>
              </div>
            ) : (
              nearbyTrees.map((tree) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={tree._id} 
                  className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
                >
                  <div className="h-32 bg-gray-200 relative">
                    {/* Placeholder image representation */}
                    <img src={`https://source.unsplash.com/random/400x200/?${tree.species.toLowerCase()},tree`} alt={tree.species} className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1542273917363-3b1817f69a56?auto=format&fit=crop&q=80&w=400'; }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-3 left-4 text-white">
                       <span className="font-mono text-xs bg-black/40 px-2 py-1 rounded backdrop-blur-sm">ID: {tree.qrCodeId}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{tree.species}</h3>
                    <p className="text-gray-500 text-sm flex items-center mb-4">
                      <MapPin size={14} className="mr-1" /> {tree.locationDesc} <span className="mx-2">•</span> {tree.distance}
                    </p>
                    <button 
                      onClick={() => handleAdopt(tree._id)}
                      disabled={adoptionMessage.id === tree._id}
                      className="w-full py-2.5 bg-[#f0fdf4] text-[#2E7D32] border border-[#2E7D32] rounded-xl font-bold group-hover:bg-[#2E7D32] group-hover:text-white transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {adoptionMessage.id === tree._id ? (
                        <><Loader className="animate-spin w-4 h-4 mr-2" /> {adoptionMessage.msg}</>
                      ) : (
                        <><Heart size={18} className="mr-2 group-hover:fill-white" /> Adopt Tree</>
                      )}
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </section>

        {/* Adopted Trees Section */}
        <section className="pt-8 border-t border-gray-200">
           <div className="flex items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <TreePine className="text-[#2E7D32] mr-2" size={24} />
              Your Adopted Trees
            </h2>
          </div>
          
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-2 sm:p-4">
            {adoptedTrees.length === 0 ? (
               <div className="p-8 text-center">
                 <p className="text-gray-500">You haven't adopted any trees yet.</p>
               </div>
            ) : (
              <ul className="divide-y divide-gray-100">
                {adoptedTrees.map((tree) => (
                  <motion.li 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    key={tree._id} 
                    className="p-4 flex sm:items-center flex-col sm:flex-row gap-4 hover:bg-gray-50 rounded-2xl transition-colors"
                  >
                    <div className="w-16 h-16 bg-[#e8f5e9] rounded-2xl flex items-center justify-center shrink-0 border border-[#c8e6c9]">
                      <TreePine className="text-[#2E7D32]" size={32} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline gap-2 mb-1">
                        <h4 className="text-lg font-bold text-gray-900">Tree ID {tree.qrCodeId}</h4>
                        <span className="text-sm font-medium text-gray-500">({tree.species})</span>
                      </div>
                      <p className="text-xs text-gray-500 flex items-center">
                         <MapPin size={12} className="mr-1" /> General Location • Adopted on {tree.adoptedDate}
                      </p>
                    </div>
                    <button className="sm:ml-4 text-sm font-bold text-[#2E7D32] bg-[#f0fdf4] hover:bg-[#dcfce7] border border-[#bbf7d0] px-4 py-2 rounded-xl transition-colors w-full sm:w-auto text-center">
                      Report Condition
                    </button>
                  </motion.li>
                ))}
              </ul>
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default TreeAdoption;
