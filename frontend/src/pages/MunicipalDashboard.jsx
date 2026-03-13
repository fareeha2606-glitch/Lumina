import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, CartesianGrid, Legend } from 'recharts';
import { Activity, AlertTriangle, CheckCircle, Droplets, MapPin, TreePine, TrendingUp } from 'lucide-react';
import api from '../utils/api';

const MunicipalDashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    healthy: 0,
    needsWater: 0,
    damaged: 0,
    dead: 0,
    recentIssues: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/trees');
        const healthy = data.filter(t => t.status === 'Healthy').length;
        const needsWater = data.filter(t => t.status === 'Needs Water').length;
        const damaged = data.filter(t => t.status === 'Damaged').length;
        const dead = data.filter(t => t.status === 'Dead').length;
        
        // simple rule based logic for alerts
        const issues = data.filter(t => t.status !== 'Healthy').slice(0, 5);

        setStats({
          total: data.length,
          healthy,
          needsWater,
          damaged,
          dead,
          recentIssues: issues
        });
      } catch (err) {
        console.error(err);
        // Fallback Mock Data for UI presentation
        setStats({
          total: 1245,
          healthy: 850,
          needsWater: 210,
          damaged: 120,
          dead: 65,
          recentIssues: [
            { _id: '1', species: 'Oak Tree', status: 'Needs Water', qrCodeId: '1023', locationCoords: {latitude: 20.6, longitude: 78.9} },
            { _id: '2', species: 'Maple Tree', status: 'Damaged', qrCodeId: '1088', locationCoords: {latitude: 20.61, longitude: 78.91} },
          ]
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const pieData = [
    { name: 'Healthy', value: stats.healthy, color: '#2E7D32' }, // Primary Green
    { name: 'Needs Water', value: stats.needsWater, color: '#eab308' }, // Yellow
    { name: 'Damaged', value: stats.damaged, color: '#f97316' }, // Orange
    { name: 'Dead', value: stats.dead, color: '#ef4444' }, // Red
  ];

  // Mock data for yearly planting trend
  const barData = [
    { name: 'Jan', Planted: 65 },
    { name: 'Feb', Planted: 59 },
    { name: 'Mar', Planted: 80 },
    { name: 'Apr', Planted: 81 },
    { name: 'May', Planted: 56 },
    { name: 'Jun', Planted: 55 },
    { name: 'Jul', Planted: 40 },
  ];

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 rounded-full border-4 border-[#2E7D32] border-t-transparent animate-spin"></div></div>;

  return (
    <div className="bg-gray-50 min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Municipal Dashboard</h2>
            <p className="text-gray-500 mt-1">Real-time overview of urban forestry initiatives and tree health.</p>
          </div>
          <div className="mt-4 md:mt-0 bg-white rounded-lg shadow-sm border border-gray-200 px-4 py-2 flex items-center">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mr-2"></div>
             <span className="text-sm font-medium text-gray-700">Live Updates Enabled</span>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { icon: TreePine, label: 'Total Planted', value: stats.total, color: 'text-[#2E7D32]', bg: 'bg-[#f0fdf4]', border: 'border-[#bbf7d0]' },
            { icon: CheckCircle, label: 'Healthy Trees', value: stats.healthy, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
            { icon: Droplets, label: 'Needs Maintenance', value: stats.needsWater + stats.damaged, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100' },
            { icon: AlertTriangle, label: 'Critical / Dead', value: stats.dead, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
          ].map((kpi, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-white p-6 rounded-2xl border ${kpi.border} shadow-sm relative overflow-hidden group`}
            >
              <div className={`absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform ${kpi.color}`}>
                <kpi.icon size={80} />
              </div>
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${kpi.bg} ${kpi.color}`}>
                  <kpi.icon className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">{kpi.label}</p>
                <h3 className="text-4xl font-extrabold text-gray-900">{kpi.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
           
           {/* Chart: Health Distribution */}
           <div className="lg:col-span-1 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
              <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center">
                <Activity className="w-5 h-5 mr-2 text-[#2E7D32]" /> Health Distribution
              </h3>
              <p className="text-sm text-gray-500 mb-6">Current status of all registered trees.</p>
              
              <div className="flex-1 min-h-[250px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie 
                      data={pieData} 
                      innerRadius={70} 
                      outerRadius={90} 
                      paddingAngle={5} 
                      dataKey="value"
                      stroke="none"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                      itemStyle={{ fontWeight: 'bold' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text for Donut Chart */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-extrabold text-gray-900">{Math.round((stats.healthy / stats.total) * 100) || 0}%</span>
                  <span className="text-xs text-gray-500 font-bold uppercase">Healthy</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 mt-6 text-sm">
                 {pieData.map((d, i) => (
                    <div key={i} className="flex items-center p-2 rounded-lg bg-gray-50">
                       <div className="w-3 h-3 rounded-full mr-2 shadow-sm" style={{ backgroundColor: d.color }}></div>
                       <span className="font-medium text-gray-700">{d.name} <span className="text-xs text-gray-400 ml-1">({d.value})</span></span>
                    </div>
                 ))}
              </div>
           </div>

           {/* Chart: Planting Trends */}
           <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
              <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-[#2E7D32]" /> Planting Trends
              </h3>
              <p className="text-sm text-gray-500 mb-6">Trees planted per month this year.</p>
              
              <div className="flex-1 min-h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                    <Tooltip 
                      cursor={{fill: '#f3f4f6'}}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Bar dataKey="Planted" fill="#81C784" radius={[6, 6, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
           </div>

        </div>

        {/* Action Priority List */}
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
           <div className="flex justify-between items-center mb-6">
             <div>
               <h3 className="text-xl font-bold text-gray-900 flex items-center">
                 <AlertTriangle className="w-6 h-6 mr-2 text-orange-500" /> Maintenance Alerts
               </h3>
               <p className="text-sm text-gray-500 mt-1">Trees requiring immediate attention based on citizen reports.</p>
             </div>
             <button className="text-sm font-bold text-[#2E7D32] hover:text-[#1B5E20] bg-[#f0fdf4] px-4 py-2 rounded-xl border border-[#bbf7d0] transition-colors">
               View All
             </button>
           </div>

           <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
               <thead>
                 <tr className="border-b border-gray-100 text-sm font-bold text-gray-500 uppercase tracking-wider">
                   <th className="pb-4 pl-4">Tree ID</th>
                   <th className="pb-4">Species</th>
                   <th className="pb-4">Status</th>
                   <th className="pb-4">Location</th>
                   <th className="pb-4 text-right pr-4">Action</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-gray-50">
                 {stats.recentIssues.length === 0 ? (
                   <tr>
                     <td colSpan="5" className="py-8 text-center text-gray-500 font-medium bg-gray-50 rounded-xl mt-4">
                       No pending maintenance alerts. Good job!
                     </td>
                   </tr>
                 ) : (
                   stats.recentIssues.map((issue) => (
                     <tr key={issue._id} className="hover:bg-gray-50 transition-colors group">
                       <td className="py-4 pl-4 font-mono text-sm text-gray-600">{issue.qrCodeId}</td>
                       <td className="py-4 font-bold text-gray-900">{issue.species}</td>
                       <td className="py-4">
                         <span className={`inline-flex flex-grow-0 items-center px-2.5 py-0.5 rounded-md text-xs font-bold ${
                           issue.status === 'Needs Water' ? 'bg-yellow-100 text-yellow-800' :
                           issue.status === 'Damaged' ? 'bg-orange-100 text-orange-800' :
                           'bg-red-100 text-red-800'
                         }`}>
                           {issue.status}
                         </span>
                       </td>
                       <td className="py-4 text-sm text-gray-600 flex items-center">
                         <MapPin size={14} className="mr-1 text-gray-400" />
                         {issue.locationCoords?.latitude.toFixed(3)}, {issue.locationCoords?.longitude.toFixed(3)}
                       </td>
                       <td className="py-4 text-right pr-4">
                         <button className="text-sm font-bold text-[#2E7D32] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end w-full">
                           Assign Task
                         </button>
                       </td>
                     </tr>
                   ))
                 )}
               </tbody>
             </table>
           </div>
        </div>

      </div>
    </div>
  );
};

export default MunicipalDashboard;
