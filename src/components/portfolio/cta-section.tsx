export function CtaSection() {
  return (
    <section className="py-20 md:py-24 text-center bg-gradient-to-t from-background/80 via-transparent to-transparent">
      <div className="container mx-auto px-4">
        <h3 className="text-2xl md:text-3xl font-bold mb-8">
          Pronto para escalar seu negócio?
        </h3>
        <a 
          href="https://wa.me/5500000000000" 
          className="btn-cta" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          Quero Contratar
        </a>
      </div>
    </section>
  );
}
