'use client';

import { motion } from 'framer-motion';

const features = [
   {
      title: 'Smart Automation',
      desc: 'Automate repetitive tasks with intelligent workflows.',
   },
   {
      title: 'Seamless Integrations',
      desc: 'Connect your favorite tools like Slack, Notion and more.',
   },
   {
      title: 'Real-time Insights',
      desc: 'Track performance and optimize your processes instantly.',
   },
];

export default function Features() {
   return (
      <section className="relative px-8 py-40 max-w-[1200px] mx-auto min-h-3/4">
         <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#00D4FF]/10 blur-[120px] rounded-full"></div>
         {/* HEADER */}
         <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
               Powerful automation, simplified
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
               Everything you need to streamline your workflow and boost
               productivity.
            </p>
         </div>

         {/* GRID */}
         <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
               <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 transition-colors"
               >
                  <h3 className="text-xl font-semibold mb-3">
                     {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
               </motion.div>
            ))}
         </div>
      </section>
   );
}
