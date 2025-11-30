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
      <div className="grid grid-cols-1 gap-8 md:gap-12">
        {caseStudies.map((study) => {
          const managerImg = getImage(study.managerImageId);
          const feedbackImg = getImage(study.feedbackImageId);

          return (
            <Card key={study.id} className="bg-card/70 backdrop-blur-sm border-border transition-transform duration-300 hover:-translate-y-2 hover:shadow-primary/20 shadow-xl overflow-hidden">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-center text-muted-foreground">
                  {study.client} - <span className="text-primary">{study.niche}</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row justify-center items-start gap-6">
                  {managerImg && (
                    <div className="w-full md:w-auto rounded-lg overflow-hidden border border-dashed border-border flex flex-col items-center">
                        <Image
                            src={managerImg.imageUrl}
                            alt={managerImg.description}
                            width={300}
                            height={500}
                            className="object-contain w-full h-auto max-w-[300px]"
                            data-ai-hint={managerImg.imageHint}
                        />
                        <div className="p-2 bg-background/50 w-full">
                            <span className="text-muted-foreground text-xs text-center font-medium block">Gerenciador</span>
                        </div>
                    </div>
                  )}
                  {feedbackImg && (
                    <div className="w-full md:w-auto rounded-lg overflow-hidden border border-dashed border-border flex flex-col items-center">
                         <Image
                            src={feedbackImg.imageUrl}
                            alt={feedbackImg.description}
                            width={300}
                            height={500}
                            className="object-contain w-full h-auto max-w-[300px]"
                            data-ai-hint={feedbackImg.imageHint}
                        />
                         <div className="p-2 bg-background/50 w-full">
                            <span className="text-muted-foreground text-xs text-center font-medium block">Feedback</span>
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
