'use client';

import { motion } from 'framer-motion';

export default function CTA() {
   return (
      <section className="relative py-32 px-6 max-w-5xl mx-auto text-center min-h-[600px]">
         {/* Glow fuerte */}
         <div className="absolute inset-0 -z-10 flex justify-center">
            <div className="w-[600px] h-[600px] bg-[#6C63FF] opacity-30 blur-[140px]" />
         </div>

         {/* Contenido */}
         <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
         >
            <div className="text-xs text-[#00D4FF]">
               No credit card required
            </div>
            {/* Título */}
            <h2 className="text-3xl md:text-5xl font-semibold text-white">
               Start automating your workflow today
            </h2>

            {/* Subtítulo */}
            <p className="text-gray-400 max-w-xl mx-auto">
               Build powerful AI automations without complexity. Get started in
               minutes.
            </p>

            {/* Botones */}
            <div className="flex justify-center gap-4 mt-6">
               <button className="px-6 py-3 rounded-xl bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] text-white text-sm font-medium hover:scale-105 active:scale-95 transition-transform">
                  Get Started
               </button>

               <button className="px-6 py-3 rounded-xl bg-white/10 text-white text-sm font-medium hover:bg-white/20 transition">
                  View Demo
               </button>
            </div>
         </motion.div>
      </section>
   );
}
