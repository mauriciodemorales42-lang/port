import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function FeedbackSection() {
  const feedbackItems = PlaceHolderImages.filter(img => img.id.startsWith('loose-'));

  return (
    <section className="py-12 md:py-20">
      <h3 className="section-title">O que dizem sobre mim</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {feedbackItems.map((item) => (
          <div 
            key={item.id}
            className="flex flex-col items-center gap-4"
          >
            <div
              className="relative w-full rounded-xl overflow-hidden border border-border bg-card shadow-lg transition-transform duration-300 hover:scale-105 hover:border-primary"
            >
              <Image
                src={item.imageUrl}
                alt={item.description}
                width={360}
                height={640}
                className="object-contain w-full h-auto"
                data-ai-hint={item.imageHint}
              />
            </div>
            <p className="font-semibold text-center text-muted-foreground">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
