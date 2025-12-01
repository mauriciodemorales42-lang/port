export function HeroSection() {
  return (
    <section className="relative w-full group mb-12 md:mb-20">
      <div className="relative w-full aspect-video overflow-hidden">
        <iframe
          src="https://player.vimeo.com/video/1142173783?autoplay=1&loop=1&muted=1&controls=1&title=0&byline=0&portrait=0"
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          title="Vídeo de Apresentação"
        ></iframe>
      </div>
    </section>
  );
}
