'use client';

import { useRef } from 'react';

export function HeroSection() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  return (
    <section className="relative w-full group mb-12 md:mb-20">
      <div className="relative w-full aspect-video overflow-hidden">
        <iframe
          ref={iframeRef}
          src="https://player.vimeo.com/video/1142173783?autoplay=1&loop=1&muted=1&quality=1080p&controls=0&background=1"
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          title="Vídeo de Apresentação"
        ></iframe>
      </div>
    </section>
  );
}
