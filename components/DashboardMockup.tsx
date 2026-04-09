'use client';

import { motion } from 'framer-motion';

function MiniCard({ title, delay }: { title: string; delay: number }) {
   return (
      <motion.div
         initial={{ opacity: 0, y: 30 }}
         animate={{ opacity: 1, y: 0 }}
         whileHover={{ scale: 1.1 }}
         transition={{ delay, duration: 0.6 }}
         className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-sm text-white shadow-xl"
      >
         {title}
      </motion.div>
   );
}

export default function DashboardMockup() {
   return (
      <div className="relative w-full h-full">
         {/* CENTRO */}
         <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-4 rounded-2xl bg-gradient-to-r from-[#6C63FF] to-[#00D4FF] text-white font-semibold shadow-2xl"
         >
            NeuroFlow AI
         </motion.div>

         {/* CARDS MEJOR POSICIONADAS */}

         <div className="absolute top-[10%] left-[5%]">
            <MiniCard title="Slack Message" delay={0.2} />
         </div>

         <div className="absolute top-[5%] right-[10%]">
            <MiniCard title="New Lead" delay={0.4} />
         </div>

         <div className="absolute bottom-[10%] left-[10%]">
            <MiniCard title="Notion Update" delay={0.6} />
         </div>

         <div className="absolute bottom-[5%] right-[5%]">
            <MiniCard title="Email Sent" delay={0.8} />
         </div>
      </div>
   );
}
