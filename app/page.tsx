import Features from '@/components/Features';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import ProductDemo from '@/components/ProductDemo';
import UseCases from '@/components/UseCases';
import CTA from '@/components/CTA';
import SocialProof from '@/components/SocialProof';

export default function Home() {
   return (
      <main className="bg-[#0B0F19] text-white min-h-screen">
         <Hero />
         <Features />
         <ProductDemo />
         <UseCases />
         <HowItWorks />
         <SocialProof />
         <CTA />
      </main>
   );
}
