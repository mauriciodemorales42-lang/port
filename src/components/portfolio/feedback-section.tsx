import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function FeedbackSection() {
  const feedbackImages = PlaceHolderImages.filter(img => img.id.startsWith('loose-'));

  return (
    <section className="py-12 md:py-20">
      <h3 className="section-title">O que dizem sobre mim</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {feedbackImages.map((image, index) => (
          <div 
            key={image.id}
            className="relative aspect-[9/16] rounded-xl overflow-hidden border border-border bg-card shadow-lg transition-transform duration-300 hover:scale-105 hover:border-primary"
          >
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <span className="text-white/50 text-sm p-2 text-center">
                {`Feedback Solto ${index + 1}`}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
