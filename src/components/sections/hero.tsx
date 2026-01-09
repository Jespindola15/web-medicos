import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { getImageById } from '@/lib/placeholder-images';

export default function HeroSection() {
  const heroImage = getImageById('hero-background');

  return (
    <section id="home" className="relative flex h-[90vh] min-h-[600px] w-full items-center justify-center overflow-hidden text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative z-10 max-w-4xl px-4">
        <h1 className="font-headline text-5xl font-bold tracking-tight text-primary-foreground md:text-7xl">
          Avanza en Diagnóstico por Imágenes
        </h1>
        <p className="mt-6 text-lg leading-8 text-primary-foreground/90 md:text-xl">
          Únete a nuestro fellowship, un programa exclusivo para la próxima generación de especialistas en radiología. Perfecciona tus habilidades, aprende de líderes en el campo y avanza en tu carrera médica.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-x-6">
          <Button size="lg" asChild>
            <a href="#contact">Aplica Ahora</a>
          </Button>
          <Button size="lg" variant="outline" className="border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
            <a href="#about">Aprende Más</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
