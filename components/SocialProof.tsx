'use client';

import { motion } from 'framer-motion';

export default function SocialProof() {
   const testimonials = [
      {
         name: 'Alex Turner',
         role: 'Product Manager',
         text: 'We automated 80% of our workflows in just a few days. This changed how our team operates.',
      },
      {
         name: 'Sarah Chen',
         role: 'Founder',
         text: "The easiest way we've found to integrate AI into our daily operations. Simple and powerful.",
      },
   ];

   return (
      <section className="relative py-24 px-6 max-w-5xl mx-auto text-center">
         {/* Header */}
         <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-white">
               Loved by teams building smarter workflows
            </h2>
         </div>

         {/* Testimonials */}
         <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
               <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left space-y-4"
               >
                  <div className="text-[#00D4FF] text-xs">★★★★★</div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                     “{t.text}”
                  </p>

                  <div className="w-8 h-8 rounded-full bg-white/10" />
                  <div className="text-sm text-white font-medium">{t.name}</div>

                  <div className="text-xs text-gray-400">{t.role}</div>
               </motion.div>
            ))}
         </div>

         {/* Glow */}
         <div className="absolute inset-0 -z-10 flex justify-center">
            <div className="w-[500px] h-[500px] bg-[#00D4FF] opacity-20 blur-[120px]" />
         </div>
      </section>
   );
}
