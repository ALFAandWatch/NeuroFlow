'use client';

import { motion } from 'framer-motion';

export default function HowItWorks() {
   const steps = [
      {
         title: 'Connect',
         desc: 'Link your tools and data sources in seconds.',
      },
      {
         title: 'Automate',
         desc: 'Create workflows powered by AI.',
      },
      {
         title: 'Scale',
         desc: 'Let the system run and grow your operations.',
      },
   ];

   return (
      <section className="relative py-24 px-6 max-w-6xl mx-auto">
         {/* Header */}
         <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-semibold text-white">
               How it works
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
               From setup to automation in just a few steps.
            </p>
         </div>

         {/* Steps */}
         <div className="relative">
            {/* Línea de conexión */}
            <motion.div
               initial={{ scaleX: 0 }}
               whileInView={{ scaleX: 1 }}
               transition={{ duration: 0.8 }}
               className="hidden md:block absolute top-[45px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/60 to-transparent origin-left z-0"
            />

            {/* Grid */}
            <div className="grid md:grid-cols-3 gap-8">
               {steps.map((step, i) => (
                  <motion.div
                     key={i}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     transition={{ delay: i * 0.15 }}
                     className="relative z-10 p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-center"
                  >
                     {/* Número */}
                     <div className="w-10 h-10 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-[#6C63FF] to-[#00D4FF] text-white text-sm font-semibold">
                        {i + 1}
                     </div>

                     {/* Título */}
                     <div className="text-white font-medium">{step.title}</div>

                     {/* Descripción */}
                     <div className="text-sm text-gray-400">{step.desc}</div>
                  </motion.div>
               ))}
            </div>
         </div>

         {/* Glow */}
         <div className="absolute inset-0 -z-10 flex justify-center">
            <div className="w-[600px] h-[600px] bg-[#00D4FF] opacity-20 blur-[140px]" />
         </div>
      </section>
   );
}
