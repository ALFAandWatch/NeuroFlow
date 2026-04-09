'use client';

import { motion } from 'framer-motion';

export default function UseCases() {
   return (
      <section className="relative py-24 px-6 max-w-6xl mx-auto">
         <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold text-white">
               What you can build
            </h2>
            <p className="text-gray-400 mt-4 max-w-xl mx-auto">
               Powerful automations without complexity. From lead capture to
               full workflows.
            </p>
         </div>

         <div className="grid md:grid-cols-3 gap-6">
            {[
               {
                  title: 'Lead Generation',
                  desc: 'Capture, qualify and route leads automatically using AI.',
               },
               {
                  title: 'Customer Support',
                  desc: 'Answer questions instantly and reduce manual workload.',
               },
               {
                  title: 'Workflow Automation',
                  desc: 'Connect your tools and automate repetitive tasks.',
               },
            ].map((item, i) => (
               <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition space-y-4"
               >
                  <div className="text-white font-medium">{item.title}</div>
                  <div className="text-sm text-gray-400">{item.desc}</div>

                  <div className="text-xs text-[#00D4FF]">Learn more →</div>
               </motion.div>
            ))}
         </div>

         {/* Glow */}
         <div className="absolute inset-0 -z-10 flex justify-center">
            <div className="w-[500px] h-[500px] bg-[#6C63FF] opacity-20 blur-[120px]" />
         </div>
      </section>
   );
}
