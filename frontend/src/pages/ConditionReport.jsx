import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, UploadCloud, AlertCircle, Search, Loader, ShieldCheck, Sparkles, CheckCircle, Info } from 'lucide-react';
import api from '../utils/api';
import { useNavigate, useSearchParams } from 'react-router-dom';

const ConditionReport = () => {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('id') || '';

  const [qrCodeId, setQrCodeId] = useState(initialId);
  const [treeContext, setTreeContext] = useState(null);
  
  // Form State
  const [status, setStatus] = useState('Healthy');
  const [comment, setComment] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  
  // UI State
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  // Auto search if ID passed in URL
  useEffect(() => {
    if (initialId) {
      handleSearch(initialId);
    }
  }, [initialId]);

  const handleSearch = async (idToSearch) => {
    if (!idToSearch.trim()) return;
    
    setSearchLoading(true);
    setError('');
    setTreeContext(null);
    setAiResult(null);
    setPhotoUrl('');
    
    try {
      const { data } = await api.get(`/trees/${idToSearch}`);
      setTreeContext(data);
    } catch (err) {
      console.error(err);
      // For demo purposes, insert mock data if API fails to find
      setTreeContext({
        _id: 'mock123',
        species: 'Sample Tree (Mock)',
        qrCodeId: idToSearch,
        locationCoords: { latitude: 20.6, longitude: 78.9 }
      });
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSimulatePhotoUpload = () => {
    // Simulate photo upload delay
    setAiAnalyzing(true);
    setPhotoUrl('https://images.unsplash.com/photo-1542273917363-3b1817f69a56?auto=format&fit=crop&q=80&w=400'); // Mock image
    
    setTimeout(() => {
      setAiAnalyzing(false);
      // Determine AI result based on current selected status for demo logic
      if (status === 'Needs Water' || status === 'Damaged') {
        setAiResult({
          text: 'Tree may be dry/damaged.',
          confidence: 88,
          suggestion: 'Watering or inspection recommended immediately.',
          type: 'warning'
        });
      } else {
        setAiResult({
          text: 'Tree appears healthy.',
          confidence: 94,
          suggestion: 'No immediate action required.',
          type: 'success'
        });
        setStatus('Healthy');
      }
    }, 2500);
  };

  const handleSubmitReport = async (e) => {
     e.preventDefault();
     if (!photoUrl) {
       setError("Please upload a photo first.");
       return;
     }

     setLoading(true);
     setError('');
     try {
       // Mock the API call since we don't have the backend set up entirely for photo uploads
       // await api.put(`/trees/${treeContext._id}/condition`, { status, photoUrl, comment });
       
       await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network request
       
       setSuccess('Report submitted! Thank you for maintaining our city. You earned +10 Green Points.');
       setTimeout(() => navigate('/map'), 3000);
     } catch (err) {
       setError('Failed to submit report. Please try again.');
     } finally {
       setLoading(false);
     }
  };

  const conditionOptions = [
    { value: 'Healthy', label: 'Healthy', desc: 'Growing well, green leaves', ringClass: 'focus:ring-green-500' },
    { value: 'Needs Water', label: 'Needs Water', desc: 'Dry soil, drooping or yellowing leaves', ringClass: 'focus:ring-yellow-500' },
    { value: 'Damaged', label: 'Damaged', desc: 'Broken branches, disease, or missing guard', ringClass: 'focus:ring-orange-500' },
    { value: 'Dead', label: 'Dead', desc: 'No signs of life, completely dry', ringClass: 'focus:ring-red-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Report Condition</h1>
          <p className="text-gray-500 mt-2">Help authorities monitor tree health by submitting an update</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10"
        >
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100 flex items-start">
              <AlertCircle className="w-5 h-5 mr-2 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {success && (
             <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm mb-6 border border-green-200 font-medium flex items-center">
               <CheckCircle className="w-5 h-5 mr-2" />
               {success}
             </div>
          )}

          {!treeContext ? (
             <form onSubmit={(e) => { e.preventDefault(); handleSearch(qrCodeId); }} className="max-w-md mx-auto py-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-[#ebfbf0] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#bbf7d0]">
                    <Search className="text-[#2E7D32] w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Find the Tree</h3>
                  <p className="text-sm text-gray-500 mt-1">Scan the QR code or enter the tree ID manually</p>
                </div>

                <div className="flex flex-col space-y-4">
                   <div className="relative">
                     <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400 font-bold">ID:</span>
                     <input 
                       type="text" 
                       required
                       placeholder="e.g. 1023" 
                       value={qrCodeId}
                       onChange={(e) => setQrCodeId(e.target.value)}
                       className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#81C784] bg-gray-50 uppercase tracking-widest font-mono text-lg transition-all"
                     />
                   </div>
                   <button type="submit" disabled={searchLoading || !qrCodeId.trim()} className="w-full py-4 bg-[#2E7D32] text-white rounded-xl font-bold hover:bg-[#1B5E20] transition-colors disabled:opacity-50 flex items-center justify-center shadow-md">
                      {searchLoading ? <Loader className="w-5 h-5 animate-spin" /> : 'Continue'}
                   </button>
                   <button type="button" className="w-full py-4 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-colors flex items-center justify-center">
                      <Camera className="w-5 h-5 mr-2" /> Scan QR Instead
                   </button>
                </div>
             </form>
          ) : (
             <motion.form 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               onSubmit={handleSubmitReport} 
               className="space-y-8"
             >
                {/* Target Tree Context */}
                <div className="flex items-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                   <div className="w-12 h-12 bg-white rounded-xl border border-gray-200 flex items-center justify-center mr-4 shrink-0 shadow-sm">
                     <TreePine className="text-[#2E7D32]" />
                   </div>
                   <div className="flex-1">
                     <p className="text-xs text-gray-500 font-bold tracking-wider uppercase">Target Tree</p>
                     <p className="font-bold text-gray-900 text-lg leading-tight">{treeContext.species}</p>
                     <p className="text-xs font-mono text-gray-400">ID: {treeContext.qrCodeId}</p>
                   </div>
                   <button type="button" onClick={() => setTreeContext(null)} className="text-sm font-medium text-[#2E7D32] hover:underline px-2">Change</button>
                </div>

                {/* Photo & AI Section */}
                <div>
                   <label className="block text-sm font-bold text-gray-900 mb-3 flex items-center">
                     1. Take a Photo
                     <span className="ml-2 text-xs font-normal text-red-500 bg-red-50 px-2 py-0.5 rounded">* Required</span>
                   </label>
                   
                   {!photoUrl && !aiAnalyzing ? (
                     <div 
                       onClick={handleSimulatePhotoUpload}
                       className="w-full h-56 border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-100 hover:border-[#81C784] transition-colors cursor-pointer group"
                     >
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-3 group-hover:scale-110 transition-transform">
                          <Camera className="w-8 h-8 text-[#2E7D32]" />
                        </div>
                        <span className="font-bold text-gray-700">Tap to Camera</span>
                        <span className="text-xs mt-1 text-gray-400">or upload from gallery</span>
                     </div>
                   ) : (
                     <div className="relative rounded-2xl overflow-hidden border border-gray-200 bg-black">
                       {aiAnalyzing ? (
                         <div className="h-56 flex flex-col items-center justify-center">
                           <Loader className="w-10 h-10 text-white animate-spin mb-4" />
                           <div className="flex items-center text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
                             <Sparkles className="w-4 h-4 mr-2 text-[#81C784]" /> Analyzing Image...
                           </div>
                         </div>
                       ) : (
                         <>
                           <img src={photoUrl} alt="Tree condition" className="w-full h-56 object-cover opacity-80" />
                           <button 
                             type="button" 
                             onClick={() => { setPhotoUrl(''); setAiResult(null); }}
                             className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full backdrop-blur-md hover:bg-black/80 transition"
                           >
                             <Camera size={16} />
                           </button>
                         </>
                       )}
                     </div>
                   )}

                   {/* AI Result Card */}
                   <AnimatePresence>
                     {aiResult && !aiAnalyzing && (
                       <motion.div 
                         initial={{ opacity: 0, height: 0, marginTop: 0 }}
                         animate={{ opacity: 1, height: 'auto', marginTop: 16 }}
                         className={`p-4 rounded-xl border shadow-sm ${aiResult.type === 'success' ? 'bg-[#f0fdf4] border-[#bbf7d0]' : 'bg-orange-50 border-orange-200'}`}
                       >
                         <h4 className={`font-bold text-sm mb-1 flex items-center ${aiResult.type === 'success' ? 'text-[#166534]' : 'text-orange-800'}`}>
                           <Sparkles size={16} className="mr-1.5" /> AI Health Detection
                         </h4>
                         <p className={`font-medium ${aiResult.type === 'success' ? 'text-[#166534]' : 'text-orange-800'}`}>
                           Result: {aiResult.text}
                         </p>
                         <p className={`text-xs mt-1 ${aiResult.type === 'success' ? 'text-[#166534]/80' : 'text-orange-800/80'}`}>
                           Confidence: {aiResult.confidence}% • Suggested: {aiResult.suggestion}
                         </p>
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>

                {/* Status Selection */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-3 flex items-center">
                    2. Select Condition
                    <span className="ml-2 text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded cursor-help" title="Based on your observation or the AI result above">
                      <Info size={12} className="inline mr-1" /> Override if needed
                    </span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {conditionOptions.map(opt => (
                      <div 
                        key={opt.value}
                        onClick={() => setStatus(opt.value)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          status === opt.value 
                            ? 'border-[#2E7D32] bg-[#f0fdf4]' 
                            : 'border-gray-200 bg-white hover:border-[#81C784]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`font-bold ${status === opt.value ? 'text-[#166534]' : 'text-gray-900'}`}>{opt.label}</span>
                          {status === opt.value && <div className="w-3 h-3 rounded-full bg-[#2E7D32]"></div>}
                        </div>
                        <p className={`text-xs ${status === opt.value ? 'text-[#166534]/80' : 'text-gray-500'}`}>{opt.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Optional Comment */}
                <div>
                   <label className="block text-sm font-bold text-gray-900 mb-2">3. Additional Notes (Optional)</label>
                   <textarea
                     value={comment}
                     onChange={(e) => setComment(e.target.value)}
                     placeholder="Any other details? e.g., 'Tree guard is broken and needs replacement.'"
                     rows="3"
                     className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#81C784] bg-white transition-all text-sm"
                   />
                </div>

                <div className="pt-6 border-t border-gray-100">
                  <button
                    type="submit"
                    disabled={loading || !photoUrl || aiAnalyzing}
                    className="w-full py-4 bg-[#2E7D32] text-white rounded-xl hover:bg-[#1B5E20] transition-colors flex items-center justify-center font-bold text-lg shadow-[0_4px_14px_0_rgba(46,125,50,0.39)] disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed group"
                  >
                    {loading ? (
                      <Loader className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform text-[#81C784]" /> Submit Report
                      </>
                    )}
                  </button>
                  {!photoUrl && <p className="text-center text-xs text-red-500 mt-3 font-medium">A photo must be captured before submitting.</p>}
                </div>
             </motion.form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default ConditionReport;
