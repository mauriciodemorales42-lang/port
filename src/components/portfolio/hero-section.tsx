export function HeroSection() {
  return (
    <section className="relative w-full group">
      <div className="w-full h-[80vh] md:h-auto md:aspect-video">
        <iframe
          src="https://player.vimeo.com/video/1142173783?title=0&byline=0&portrait=0"
          className="w-full h-full"
          frameBorder="0"
          allow="fullscreen; picture-in-picture"
          title="Vídeo de Apresentação"
        ></iframe>
      </div>
    </section>
  );
}
