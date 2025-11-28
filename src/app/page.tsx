import { HeroSection } from '@/components/portfolio/hero-section';
import { ValueSection } from '@/components/portfolio/value-section';
import { TestimonialsSection } from '@/components/portfolio/testimonials-section';
import { FeedbackSection } from '@/components/portfolio/feedback-section';
import { PortfolioAnalyzerSection } from '@/components/portfolio/portfolio-analyzer-section';
import { CtaSection } from '@/components/portfolio/cta-section';
import { WhatsAppButton } from '@/components/portfolio/whatsapp-button';
import { ScrollReveal } from '@/components/scroll-reveal';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="py-10 animate-fadeInDown">
        <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold tracking-wider text-center uppercase bg-gradient-to-b from-white to-muted-foreground text-transparent bg-clip-text">
              Portfolio - Teixeira Mídia
            </h1>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4">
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
