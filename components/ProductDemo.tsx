'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { LayoutDashboard, BarChart3, Settings } from 'lucide-react';

function Counter() {
   const [count, setCount] = useState(0);

   useEffect(() => {
      let start = 0;
      const end = 1248;
      const duration = 1000;
      const stepTime = 20;

      const interval = setInterval(() => {
         start += end / (duration / stepTime);
         if (start >= end) {
            setCount(end);
            clearInterval(interval);
         } else {
            setCount(Math.floor(start));
         }
      }, stepTime);

      return () => clearInterval(interval);
   }, []);

   return <span>{count}</span>;
}

function ActivityFeed() {
   const [items, setItems] = useState(['New lead added', 'Email sent']);

   useEffect(() => {
      const events = ['Task automated', 'Workflow triggered', 'Data synced'];

      const interval = setInterval(() => {
         setItems((prev) => [
            events[Math.floor(Math.random() * events.length)],
            ...prev.slice(0, 2),
         ]);
      }, 2000);

      return () => clearInterval(interval);
   }, []);

   return (
      <div className="space-y-2">
         {items.map((item, i) => (
            <motion.div
               key={i}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-xs text-gray-300"
            >
               {item}
            </motion.div>
         ))}
      </div>
   );
}

export default function ProductDemo() {
   const [activeTab, setActiveTab] = useState('overview');

   return (
      <section className="px-8 py-32 w-full max-w-[1200px] mx-auto">
         {/* HEADER */}
         <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">See NeuroFlow in action</h2>
            <p className="text-gray-400 max-w-xl mx-auto">
               Experience how automation flows seamlessly across your tools.
            </p>
         </div>

         {/* MOCKUP */}
         <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
         >
            <div className="flex">
               {/* SIDEBAR */}
               <div className="w-[120px] bg-white/5 border-r border-white/10 p-4 flex flex-col gap-4">
                  {[
                     {
                        id: 'overview',
                        icon: <LayoutDashboard size={16} />,
                        label: 'Overview',
                     },
                     {
                        id: 'analytics',
                        icon: <BarChart3 size={16} />,
                        label: 'Analytics',
                     },
                     {
                        id: 'automation',
                        icon: <Settings size={16} />,
                        label: 'Automation',
                     },
                  ].map((item) => (
                     <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full h-10 flex items-center justify-center rounded-lg text-xs transition
                           ${
                              activeTab === item.id
                                 ? 'bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] text-white'
                                 : 'bg-white/10 text-gray-400 hover:text-white'
                           }
                           `}
                     >
                        {item.icon}
                     </button>
                  ))}
               </div>

               {/* CONTENT */}
               <div className="flex-1 p-6 space-y-6 min-h-[420px]">
                  {/* HEADER */}
                  <div className="flex items-center justify-center h-10 w-full max-w-[200px] mx-auto bg-white/10 text-gray-300 rounded">
                     {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                  </div>

                  {/* CARDS */}
                  <AnimatePresence mode="wait">
                     <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                     >
                        {activeTab === 'overview' && (
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {/* CARD 1 - Analytics */}
                              <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                 <div className="text-sm text-gray-400">
                                    Task Completion
                                 </div>

                                 <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '80%' }}
                                    transition={{ duration: 1 }}
                                    className="h-2 bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] rounded-full"
                                 />

                                 <div className="text-xs text-gray-500">
                                    80% automated
                                 </div>
                              </div>

                              {/* CARD 2 - Workflow */}
                              <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                 <div className="text-sm text-gray-400">
                                    Workflow
                                 </div>

                                 <div className="flex items-center gap-2 text-xs text-gray-300">
                                    <span>Slack</span>
                                    <span>→</span>
                                    <span>AI</span>
                                    <span>→</span>
                                    <span>Notion</span>
                                 </div>

                                 <motion.div
                                    animate={{ opacity: [0.4, 1, 0.4] }}
                                    transition={{
                                       repeat: Infinity,
                                       duration: 2,
                                    }}
                                    className="text-xs text-[#00D4FF]"
                                 >
                                    Processing...
                                 </motion.div>
                              </div>

                              {/* CARD 3 - Activity */}
                              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4 hover:bg-white/10 transition-colors">
                                 <div className="text-sm text-gray-400">
                                    Usage Analytics
                                 </div>

                                 <div className="flex items-end gap-2 h-24">
                                    {[40, 60, 30, 80, 55].map((h, i) => (
                                       <motion.div
                                          key={i}
                                          initial={{ height: 0 }}
                                          whileInView={{ height: `${h}%` }}
                                          transition={{
                                             delay: i * 0.1,
                                             duration: 0.6,
                                          }}
                                          className="w-4 bg-gradient-to-t from-[#6C63FF] to-[#00D4FF] rounded"
                                       />
                                    ))}
                                 </div>
                              </div>

                              {/* CARD 4 - Live status */}
                              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3 hover:bg-white/10 transition-colors">
                                 <div className="text-sm text-gray-400">
                                    Live Activity
                                 </div>
                                 <ActivityFeed />
                              </div>
                           </div>
                        )}

                        {activeTab === 'analytics' && (
                           <div className="space-y-6">
                              <div className="text-sm text-gray-400">
                                 Performance Overview
                              </div>

                              <div className="flex items-end gap-3 h-32">
                                 {[20, 45, 30, 70, 55, 80].map((h, i) => (
                                    <motion.div
                                       key={i}
                                       initial={{ height: 0 }}
                                       animate={{ height: `${h}%` }}
                                       transition={{ delay: i * 0.05 }}
                                       className="w-6 bg-gradient-to-t from-[#6C63FF] to-[#00D4FF] rounded"
                                    />
                                 ))}
                              </div>

                              <div className="grid grid-cols-3 gap-4">
                                 <div className="p-3 bg-white/5 rounded-lg text-xs text-gray-300">
                                    Conversion:{' '}
                                    <span className="text-white">12%</span>
                                 </div>
                                 <div className="p-3 bg-white/5 rounded-lg text-xs text-gray-300">
                                    Users:{' '}
                                    <span className="text-white">1.2k</span>
                                 </div>
                                 <div className="p-3 bg-white/5 rounded-lg text-xs text-gray-300">
                                    Growth:{' '}
                                    <span className="text-white">+18%</span>
                                 </div>
                              </div>
                           </div>
                        )}

                        {activeTab === 'automation' && (
                           <div className="space-y-6">
                              <div className="text-sm text-gray-400">
                                 Active Workflows
                              </div>

                              <div className="space-y-4">
                                 {[
                                    'Lead Capture',
                                    'Email Sequence',
                                    'Data Sync',
                                 ].map((flow, i) => (
                                    <motion.div
                                       key={i}
                                       initial={{ opacity: 0, x: -10 }}
                                       animate={{ opacity: 1, x: 0 }}
                                       transition={{ delay: i * 0.1 }}
                                       className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center"
                                    >
                                       <span className="text-sm text-gray-300">
                                          {flow}
                                       </span>

                                       <motion.div
                                          animate={{ opacity: [0.4, 1, 0.4] }}
                                          transition={{
                                             repeat: Infinity,
                                             duration: 2,
                                          }}
                                          className="text-xs text-[#00D4FF]"
                                       >
                                          Running
                                       </motion.div>
                                    </motion.div>
                                 ))}
                              </div>
                           </div>
                        )}
                     </motion.div>
                  </AnimatePresence>
               </div>
            </div>
         </motion.div>
      </section>
   );
}
