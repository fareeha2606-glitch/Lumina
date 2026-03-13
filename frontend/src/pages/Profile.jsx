import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, TreePine, MapPin, Award, Shield, Activity, Share2, LogOut } from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  
  // Mock data for user profile stats and activities
  const userStats = {
    treesReported: 42,
    treesAdopted: 3,
    greenPoints: 850,
    badges: [
      { id: 'b1', name: 'Tree Protector', icon: Shield, color: 'text-blue-500', bg: 'bg-blue-100' },
      { id: 'b2', name: 'Green Guardian', icon: Award, color: 'text-[#2E7D32]', bg: 'bg-[#bbf7d0]' },
      { id: 'b3', name: 'Active Citizen', icon: Activity, color: 'text-orange-500', bg: 'bg-orange-100' },
    ],
    recentActivities: [
      { id: 1, type: 'Report', tree: 'Neem Tree', date: '2 days ago', points: '+10' },
      { id: 2, type: 'Adoption', tree: 'Banyan Tree', date: '1 week ago', points: '+50' },
      { id: 3, type: 'Report', tree: 'Mango Tree', date: '2 weeks ago', points: '+10' },
    ]
  };

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500">Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Profile Header Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative">
           <div className="h-32 bg-gradient-to-r from-[#2E7D32] to-[#81C784]"></div>
           <div className="px-6 sm:px-10 pb-8">
              <div className="relative flex justify-between items-end -mt-16 sm:-mt-20 mb-6">
                 <div className="flex items-end">
                   <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-100 flex items-center justify-center overflow-hidden shadow-lg">
                     {user.avatar ? (
                       <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                     ) : (
                       <User size={64} className="text-gray-400" />
                     )}
                   </div>
                   <div className="ml-5 pb-2 hidden sm:block">
                     <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                     <p className="text-gray-500 capitalize flex items-center mt-1">
                       <MapPin size={16} className="mr-1" /> {user.role}
                     </p>
                   </div>
                 </div>
                 
                 <div className="flex space-x-3 mb-2">
                   <button className="p-2 bg-gray-50 border border-gray-200 text-gray-600 rounded-full hover:bg-gray-100 transition-colors shadow-sm">
                     <Share2 size={20} />
                   </button>
                   <button 
                     onClick={logout}
                     className="p-2 bg-red-50 border border-red-100 text-red-600 rounded-full hover:bg-red-100 transition-colors shadow-sm lg:hidden"
                   >
                     <LogOut size={20} />
                   </button>
                 </div>
              </div>
              
              <div className="sm:hidden mb-6 text-center">
                 <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                 <p className="text-gray-500 capitalize flex justify-center items-center mt-1">
                   <MapPin size={16} className="mr-1" /> {user.role}
                 </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                <div className="text-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                   <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Reported</p>
                   <p className="text-3xl font-extrabold text-[#2E7D32]">{userStats.treesReported}</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-2xl border border-gray-100">
                   <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">Adopted</p>
                   <p className="text-3xl font-extrabold text-[#2E7D32]">{userStats.treesAdopted}</p>
                </div>
                <div className="text-center p-4 bg-[#f0fdf4] rounded-2xl border border-[#bbf7d0]">
                   <p className="text-sm text-[#166534]/70 font-bold uppercase tracking-wider mb-1">Points</p>
                   <p className="text-3xl font-extrabold text-[#166534] flex items-center justify-center"><Award size={24} className="mr-1 shadow-sm" />{userStats.greenPoints}</p>
                </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Left Column: Badges & Details */}
          <div className="space-y-6">
             {/* Gamification Badges */}
             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Award size={20} className="mr-2 text-yellow-500" /> Earned Badges
                </h3>
                <div className="space-y-4">
                  {userStats.badges.map(badge => {
                    const BadgeIcon = badge.icon;
                    return (
                      <div key={badge.id} className="flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                        <div className={`w-12 h-12 rounded-full ${badge.bg} flex items-center justify-center mr-4 shrink-0`}>
                          <BadgeIcon className={`${badge.color}`} size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">{badge.name}</p>
                          <p className="text-xs text-gray-500">Unlocked</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
             </div>
             
             {/* Adopted Trees Mini List */}
             <div className="bg-[#2E7D32] rounded-3xl shadow-md border border-[#1B5E20] p-6 text-white relative overflow-hidden">
                <TreePine size={100} className="absolute -bottom-4 -right-4 text-white/10" />
                <h3 className="text-lg font-bold mb-4 relative z-10 flex items-center">
                  <TreePine size={20} className="mr-2" /> Your Adopted Trees
                </h3>
                <ul className="space-y-3 relative z-10">
                  <li className="flex justify-between items-center text-sm bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20">
                    <span>🌳 Tree ID 1023</span>
                    <span className="text-[#bbf7d0] font-medium">Banyan</span>
                  </li>
                  <li className="flex justify-between items-center text-sm bg-white/10 p-2 rounded-lg backdrop-blur-sm border border-white/20">
                    <span>🌳 Tree ID 2044</span>
                    <span className="text-[#bbf7d0] font-medium">Neem</span>
                  </li>
                </ul>
                <button className="w-full mt-6 py-2 bg-white text-[#2E7D32] rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors relative z-10">
                  View All Adoptions
                </button>
             </div>
          </div>

          {/* Right Column: Activity Feed */}
          <div className="md:col-span-2 space-y-6">
             <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center">
                    <Activity size={24} className="mr-2 text-[#2E7D32]" /> Recent Activity
                  </h3>
                  <span className="text-sm font-medium text-[#2E7D32] bg-[#f0fdf4] px-3 py-1 rounded-full border border-[#bbf7d0]">This Month</span>
                </div>

                <div className="relative border-l-2 border-gray-100 ml-3 space-y-8 pb-4">
                  {userStats.recentActivities.map(activity => (
                    <div key={activity.id} className="relative pl-6">
                      {/* Timeline Dot */}
                      <div className="absolute w-4 h-4 bg-[#2E7D32] rounded-full -left-[9px] top-1 border-4 border-white shadow-sm"></div>
                      
                      <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl flex justify-between items-start hover:shadow-md transition-shadow hover:border-[#81C784]">
                        <div>
                          <p className="font-bold text-gray-900">{activity.type} Submitted</p>
                          <p className="text-sm text-gray-600 mt-1">Updated condition for a <span className="font-medium">{activity.tree}</span>.</p>
                          <p className="text-xs text-gray-400 mt-2">{activity.date}</p>
                        </div>
                        <div className="bg-[#f0fdf4] text-[#166534] font-bold px-3 py-1 rounded-lg border border-[#bbf7d0] text-sm shadow-sm flex items-center">
                          {activity.points}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <button className="w-full mt-4 py-3 border-2 border-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-50 hover:text-gray-900 transition-colors">
                  Load More Activity
                </button>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
