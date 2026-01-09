"use client";

import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getImageById } from '@/lib/placeholder-images';

const benefits = [
    {
        title: "De la duda a la certeza.",
        description: "Transforma una imagen confusa en un diagnóstico contundente gracias a la correlación clínica-quirúrgica."
    },
    {
        title: "Anticipa la jugada.",
        description: "Predice complicaciones y planifica cirugías con precisión milimétrica antes de entrar a pabellón."
    },
    {
        title: "Lidera tu equipo.",
        description: "Fundamenta tus tratamientos con evidencia visual indiscutible frente a kinesiólogos y entrenadores."
    },
    {
        title: "Habla el mismo idioma.",
        description: "Comunícate al mismo nivel con radiólogos expertos y evita errores de interpretación."
    }
];

export default function PowerSection() {
  const powerImage = getImageById('power-section-image');

  const handleButtonClick = (selector: string) => () => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <section id="power" className="bg-primary text-primary-foreground py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col gap-8">
            <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              EL PODER DE VER LO INVISIBLE
            </h2>
            <ul className="space-y-6">
              {benefits.map((benefit) => (
                <li key={benefit.title} className="flex items-start gap-4">
                  <ChevronRight className="h-6 w-6 flex-shrink-0 text-accent mt-1" />
                  <div>
                    <h3 className="font-headline font-semibold text-primary-foreground">{benefit.title}</h3>
                    <p className="text-primary-foreground/80">{benefit.description}</p>
                  </div>
                </li>
              ))}
            </ul>
             <div className="mt-4">
               <Button onClick={handleButtonClick('#contact')} size="lg" variant="secondary">ASEGURAR MI LUGAR</Button>
            </div>
          </div>
          <div className="relative h-[400px] w-full lg:h-[500px]">
            {powerImage && (
              <Image
                src={powerImage.imageUrl}
                alt={powerImage.description}
                fill
                className="rounded-lg object-cover shadow-lg"
                sizes="(max-width: 1024px) 100vw, 50vw"
                data-ai-hint={powerImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
