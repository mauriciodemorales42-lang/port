import { PlayCircle } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="flex flex-col items-center mb-12 md:mb-20">
      <div className="w-full max-w-sm aspect-[9/16] bg-card/80 border-2 border-border rounded-2xl shadow-2xl flex justify-center items-center relative overflow-hidden backdrop-blur-sm">
        <div className="text-center text-muted-foreground p-5">
          <PlayCircle className="mx-auto h-16 w-16 text-primary/70 mb-4" />
          <p className="font-semibold">Vídeo de Apresentação</p>
          <p className="text-sm">(Proporção 9:16)</p>
        </div>
      </div>
    </section>
  );
}
