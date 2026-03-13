import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Droplets, AlertTriangle, ShieldCheck, Settings, CheckCircle, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
  const navigate = useNavigate();
  // Mock data for smart alerts
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'Watering Reminder',
      message: 'Your adopted Banyan tree (ID: 1023) needs watering. The soil is reported as dry.',
      time: '2 hours ago',
      read: false,
      icon: Droplets,
      actionText: 'Update Status',
      treeId: '1023'
    },
    {
      id: 2,
      type: 'success',
      title: 'Report Verified',
      message: 'Authorities have verified your report on the damaged Neem tree. +10 Points earned!',
      time: 'Yesterday',
      read: false,
      icon: ShieldCheck,
    },
    {
      id: 3,
      type: 'alert',
      title: 'Critical Damage Reported',
      message: 'A tree near your location (Sector 4) has been reported dead. Please verify if you are nearby.',
      time: '2 days ago',
      read: true,
      icon: AlertTriangle,
    },
    {
      id: 4,
      type: 'info',
      title: 'New Milestone Unlocked',
      message: 'You have earned the "Active Citizen" badge for completing 5 reports this month.',
      time: '1 week ago',
      read: true,
      icon: CheckCircle,
    }
  ]);

  const removeNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({...n, read: true})));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getTypeStyles = (type) => {
    switch(type) {
      case 'warning': return { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-800', iconBg: 'bg-yellow-100', iconColor: 'text-yellow-600' };
      case 'alert': return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', iconBg: 'bg-red-100', iconColor: 'text-red-600' };
      case 'success': return { bg: 'bg-[#f0fdf4]', border: 'border-[#bbf7d0]', text: 'text-[#166534]', iconBg: 'bg-[#bbf7d0]', iconColor: 'text-[#2E7D32]' };
      default: return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' };
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Header Section */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center">
              Smart Alerts 
              {unreadCount > 0 && <span className="ml-3 bg-[#2E7D32] text-white text-sm font-bold px-3 py-1 rounded-full">{unreadCount} New</span>}
            </h1>
            <p className="text-gray-500 mt-2">Stay updated on your adopted trees and neighborhood environment.</p>
          </div>
          <div className="hidden sm:flex space-x-3">
            <button 
               onClick={markAllRead}
               className="text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors"
            >
              Mark all as read
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-900 bg-white rounded-xl shadow-sm border border-gray-100 transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          <AnimatePresence>
            {notifications.length === 0 ? (
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm"
               >
                 <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Bell size={32} className="text-gray-300" />
                 </div>
                 <h3 className="text-lg font-bold text-gray-900 mb-1">You're all caught up!</h3>
                 <p className="text-gray-500">Check back later for new alerts and updates.</p>
               </motion.div>
            ) : (
              notifications.map((notif) => {
                const Icon = notif.icon;
                const styles = getTypeStyles(notif.type);
                
                return (
                  <motion.div 
                    key={notif.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className={`relative p-5 sm:p-6 rounded-2xl border transition-all ${notif.read ? 'bg-white border-gray-100 shadow-sm' : `${styles.bg} ${styles.border} shadow-md`}`}
                  >
                    {!notif.read && (
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-[#2E7D32] rounded-l-2xl"></div>
                    )}
                    
                    <div className="flex items-start">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mr-4 ${notif.read ? 'bg-gray-100 text-gray-500' : `${styles.iconBg} ${styles.iconColor}`}`}>
                        <Icon size={24} />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className={`text-base font-bold ${notif.read ? 'text-gray-800' : 'text-gray-900'}`}>
                            {notif.title}
                          </h3>
                          <span className="text-xs font-medium text-gray-400 whitespace-nowrap ml-4">
                            {notif.time}
                          </span>
                        </div>
                        <p className={`text-sm leading-relaxed ${notif.read ? 'text-gray-500' : 'text-gray-700 font-medium'}`}>
                          {notif.message}
                        </p>
                        
                        {/* Action Buttons */}
                        {notif.actionText && (
                          <div className="mt-4">
                            <button 
                              onClick={() => navigate(`/report?id=${notif.treeId}`)}
                              className={`text-sm font-bold px-4 py-2 rounded-lg transition-colors border ${notif.read ? 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50' : 'bg-[#2E7D32] border-[#2E7D32] text-white hover:bg-[#1B5E20]'}`}
                            >
                              {notif.actionText}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Delete button (hidden on mobile, visible on hover desktop) */}
                      <button 
                        onClick={() => removeNotification(notif.id)}
                        className="ml-4 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors hidden sm:block opacity-0 group-hover:opacity-100"
                        // Workaround to show delete button on hover using group class on parent
                        // We'll wrap the motion.div content in a group class
                      >
                         <Trash2 size={18} />
                      </button>
                      
                      {/* Mobile delete button */}
                      <button 
                        onClick={() => removeNotification(notif.id)}
                        className="sm:hidden absolute top-4 right-4 p-1 text-gray-400 hover:text-red-500"
                      >
                         <X size={20} />
                      </button>
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
