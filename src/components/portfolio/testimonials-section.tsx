import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const caseStudies = [
  {
    id: '1',
    client: 'Cliente 01',
    niche: 'E-commerce',
    managerImageId: 'case-1-manager',
    feedbackImageId: 'case-1-feedback',
  },
  {
    id: '2',
    client: 'Cliente 02',
    niche: 'Delivery',
    managerImageId: 'case-2-manager',
    feedbackImageId: 'case-2-feedback',
  },
  {
    id: '3',
    client: 'Cliente 03',
    niche: 'Serviços',
    managerImageId: 'case-3-manager',
    feedbackImageId: 'case-3-feedback',
  },
];

export function TestimonialsSection() {
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id);

  return (
    <section className="py-12 md:py-20">
      <h3 className="section-title">Resultados Comprovados</h3>
      <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {caseStudies.map((study) => {
          const managerImg = getImage(study.managerImageId);
          const feedbackImg = getImage(study.feedbackImageId);

          return (
            <Card key={study.id} className="bg-card/70 backdrop-blur-sm border-border transition-transform duration-300 hover:-translate-y-2 hover:shadow-primary/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-muted-foreground">
                  {study.client} - <span className="text-primary">{study.niche}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {managerImg && (
                    <div className="relative aspect-[9/16] rounded-lg overflow-hidden border border-dashed border-border">
                        <Image
                            src={managerImg.imageUrl}
                            alt={managerImg.description}
                            fill
                            className="object-cover"
                            data-ai-hint={managerImg.imageHint}
                        />
                        <div className="absolute inset-0 flex items-end justify-center p-2 bg-gradient-to-t from-black/60 to-transparent">
                            <span className="text-white/80 text-xs text-center font-medium">Gerenciador</span>
                        </div>
                    </div>
                  )}
                  {feedbackImg && (
                    <div className="relative aspect-[9/16] rounded-lg overflow-hidden border border-dashed border-border">
                         <Image
                            src={feedbackImg.imageUrl}
                            alt={feedbackImg.description}
                            fill
                            className="object-cover"
                            data-ai-hint={feedbackImg.imageHint}
                        />
                         <div className="absolute inset-0 flex items-end justify-center p-2 bg-gradient-to-t from-black/60 to-transparent">
                            <span className="text-white/80 text-xs text-center font-medium">Feedback</span>
                        </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
