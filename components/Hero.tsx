'use client';

import { motion } from 'framer-motion';
import DashboardMockup from './DashboardMockup';

export default function Hero() {
   return (
      <section className="relative overflow-hidden flex flex-col md:flex-row items-center justify-evenly md:justify-between px-8 max-w-[1200px] mx-auto min-h-screen">
         <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#6C63FF]/20 blur-[120px] rounded-full"></div>
         {/* LEFT */}
         <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
         >
            <h1 className="text-5xl font-bold leading-tight mb-6">
               Automate your workflow with{' '}
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6C63FF] to-[#00D4FF]">
                  intelligent AI
               </span>
            </h1>

            <p className="text-gray-400 mb-8">
               NeuroFlow connects your tools and handles repetitive tasks so
               your team can focus on what matters.
            </p>

            <div className="flex gap-4">
               <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] hover:scale-105 active:scale-95 transition-transform">
                  Get Started
               </button>

               <button className="px-6 py-3 rounded-xl border border-gray-600 hover:bg-white/5 transition">
                  See Demo
               </button>
            </div>
         </motion.div>

         {/* RIGHT */}
         <motion.div
            className="mt-12 md:mt-0 flex justify-center items-center w-full"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
         >
            <motion.div
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
               className="relative w-[380px] h-[220px] md:h-[380px]"
            >
               <DashboardMockup />
            </motion.div>
         </motion.div>
      </section>
   );
}
