import { HeroSection } from '@/components/portfolio/hero-section';
import { ValueSection } from '@/components/portfolio/value-section';
import { TestimonialsSection } from '@/components/portfolio/testimonials-section';
import { FeedbackSection } from '@/components/portfolio/feedback-section';
import { PortfolioAnalyzerSection } from '@/components/portfolio/portfolio-analyzer-section';
import { CtaSection } from '@/components/portfolio/cta-section';
import { WhatsAppButton } from '@/components/portfolio/whatsapp-button';
import { ScrollReveal } from '@/components/scroll-reveal';
import { Menu } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-background/80 backdrop-blur-sm animate-fadeInDown">
        <button className="text-white">
          <Menu size={24} />
        </button>
        <div className="text-xl font-bold tracking-wider text-center uppercase bg-gradient-to-b from-white to-muted-foreground text-transparent bg-clip-text">
          Portfolio - Teixeira Mídia
        </div>
        <Image 
          src="https://i.imgur.com/b3x1Bz3.jpeg" 
          alt="Logo"
          width={40}
          height={40}
          className="rounded-full"
        />
      </header>

      <main className="flex-grow container mx-auto px-4 mt-20">
        <ScrollReveal className="animate-fadeInUp">
          <HeroSection />
        </ScrollReveal>
        
        <ScrollReveal>
          <ValueSection />
        </ScrollReveal>
        
        <ScrollReveal>
          <TestimonialsSection />
        </ScrollReveal>

        <ScrollReveal>
          <FeedbackSection />
        </ScrollReveal>
        
        <ScrollReveal>
          <PortfolioAnalyzerSection />
        </ScrollReveal>
      </main>

      <ScrollReveal className="w-full">
        <CtaSection />
      </ScrollReveal>
      
      <WhatsAppButton />
    </div>
  );
}
