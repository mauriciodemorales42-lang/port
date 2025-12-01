'use client';

export function HeroSection() {
  return (
    <section className="flex flex-col items-center mb-12 md:mb-20">
      <div className="w-full max-w-2xl aspect-video bg-card/80 border-2 border-border rounded-2xl shadow-2xl overflow-hidden backdrop-blur-sm">
        <iframe
          src="https://player.vimeo.com/video/1142173783?background=1&autoplay=1&loop=1&muted=1&quality=1080p"
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title="Vídeo de Apresentação"
        ></iframe>
      </div>
    </section>
  );
}
