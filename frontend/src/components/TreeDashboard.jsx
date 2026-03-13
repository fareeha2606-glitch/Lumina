import React, { useState } from 'react';
import QRCode from 'react-qr-code';
import { motion } from 'framer-motion';
import { Search, MapPin, Download } from 'lucide-react';
import api from '../utils/api';

const TreeDashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [treeData, setTreeData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchTreeByQR = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    setError('');
    setTreeData(null);
    try {
      const { data } = await api.get(`/trees/${searchQuery}`);
      setTreeData(data);
    } catch (err) {
      setError('Tree not found. Please check the QR/ID.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="mb-8 p-6 bg-white rounded-2xl shadow-sm border border-brand-200">
         <h2 className="text-xl font-bold text-brand-900 mb-4">Tree Search & QR Generator</h2>
         <form onSubmit={fetchTreeByQR} className="flex gap-4">
            <input 
              type="text" 
              placeholder="Enter Tree ID / QR Code..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl border border-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-900 bg-brand-100/50"
            />
            <button type="submit" disabled={loading} className="px-6 py-3 bg-brand-900 text-white rounded-xl hover:bg-brand-800 transition-colors flex items-center">
               {loading ? <span className="animate-pulse">Searching...</span> : <><Search className="w-5 h-5 mr-2"/> Search</>}
            </button>
         </form>
         {error && <p className="text-red-500 mt-2 text-sm">{error}</p>}
      </div>

      {treeData && (
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           className="bg-white rounded-2xl shadow-sm border border-brand-200 p-8 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
           <div>
              <h3 className="text-2xl font-bold text-brand-900 mb-2">{treeData.species}</h3>
              <div className="space-y-3 text-brand-700">
                 <p className="flex items-center"><MapPin className="w-4 h-4 mr-2 text-brand-500"/> {treeData.locationType}</p>
                 <p><strong>Status:</strong> {treeData.status}</p>
                 <p><strong>Planted on:</strong> {new Date(treeData.plantationDate).toLocaleDateString()}</p>
                 <p><strong>Planted by:</strong> {treeData.plantedBy?.name || 'Unknown'}</p>
                 <p className="text-xs bg-brand-100 p-2 rounded-lg font-mono break-all border border-brand-200 mt-4">
                    ID: {treeData.qrCodeId}
                 </p>
              </div>
           </div>

           <div className="flex flex-col items-center justify-center border-l border-brand-200 pl-8">
              <div className="bg-white p-4 rounded-xl border-2 border-brand-900 inline-block mb-4">
                <QRCode value={treeData.qrCodeId} size={150} fgColor="#000000" bgColor="#FFFFFF" />
              </div>
              <p className="text-sm text-brand-500 mb-4 text-center">Scan to report condition</p>
              <button className="flex items-center text-sm font-medium text-brand-900 hover:text-brand-600 transition-colors">
                <Download className="w-4 h-4 mr-1"/> Download QR Tag
              </button>
           </div>
        </motion.div>
      )}
    </div>
  );
};

export default TreeDashboard;
