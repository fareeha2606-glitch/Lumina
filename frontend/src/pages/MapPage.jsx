import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import TreeMap from '../components/TreeMap';
import api from '../utils/api';
import { Filter, TreePine, MapPin, Search } from 'lucide-react';

const MapPage = () => {
  const [trees, setTrees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All Trees');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrees = async () => {
      try {
        // Just mock data for now if API fails, or try fetching
        const { data } = await api.get('/trees');
        setTrees(data);
      } catch (err) {
        console.error("Failed to fetch trees, using mock data", err);
        setTrees([
          { _id: '1', species: 'Neem Tree', status: 'Healthy', locationCoords: { latitude: 20.593, longitude: 78.962 }, qrCodeId: '1023' },
          { _id: '2', species: 'Banyan Tree', status: 'Needs Water', locationCoords: { latitude: 20.600, longitude: 78.970 }, qrCodeId: '2044' },
          { _id: '3', species: 'Mango Tree', status: 'Damaged', locationCoords: { latitude: 20.585, longitude: 78.950 }, qrCodeId: '3055' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchTrees();
  }, []);

  const filters = ['All Trees', 'Healthy', 'Needs Water', 'Damaged', 'Dead'];

  const filteredTrees = trees.filter(tree => {
    if (filter === 'All Trees') return true;
    return tree.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'Healthy': return 'text-green-600 bg-green-100 border-green-200';
      case 'Needs Water': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'Damaged': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'Dead': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const handleTreeClick = (tree) => {
    // We could navigate to a details page, or open a modal.
    navigate(`/tree/${tree._id}`);
  };

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-64px)] bg-gray-50 overflow-hidden">
      
      {/* Sidebar */}
      <div className="w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 flex flex-col h-1/2 md:h-full shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10 transition-all">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <TreePine className="mr-2 text-[#2E7D32]" /> Nearby Trees
          </h2>
          
          <div className="relative mb-4">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search species or ID..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#81C784] focus:bg-white transition-colors"
            />
          </div>

          <div className="flex items-center text-sm font-medium text-gray-700 mb-3">
            <Filter size={16} className="mr-2 text-gray-400" /> Filters
          </div>
          
          <div className="flex flex-wrap gap-2">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  filter === f 
                    ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-sm' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-[#81C784] hover:bg-gray-50'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {loading ? (
            <div className="flex justify-center py-8">
               <div className="w-6 h-6 border-2 border-[#2E7D32] border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : filteredTrees.length > 0 ? (
            filteredTrees.map(tree => (
              <div 
                key={tree._id} 
                onClick={() => handleTreeClick(tree)}
                className="p-4 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md hover:border-[#81C784] transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[#2E7D32] transition-colors">{tree.species}</h3>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-md border uppercase tracking-wider ${getStatusColor(tree.status)}`}>
                    {tree.status}
                  </span>
                </div>
                <div className="flex items-center text-xs text-gray-500 mb-1">
                  <MapPin size={12} className="mr-1" /> 
                  {tree.locationCoords?.latitude.toFixed(4)}, {tree.locationCoords?.longitude.toFixed(4)}
                </div>
                <div className="text-xs text-gray-400">
                  ID: {tree.qrCodeId || tree._id.substring(0,6)}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-500 text-sm">
              No trees found matching this filter.
            </div>
          )}
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative h-1/2 md:h-full bg-gray-100">
         <TreeMap trees={filteredTrees} onTreeClick={handleTreeClick} />
      </div>
    
    </div>
  );
};

export default MapPage;
