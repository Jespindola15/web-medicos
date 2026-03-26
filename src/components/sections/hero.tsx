"use client";

import Image from 'next/image';
import { MessageCircle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getImageById } from '@/lib/placeholder-images';

export default function HeroSection() {
  const heroImage = getImageById('doctor-hero');

  const scrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 max-w-2xl">
            <div className="space-y-4">
              <h2 className="text-primary font-semibold tracking-wide uppercase text-sm">Traumatología y Medicina del Deporte</h2>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-tight">
                Dr. Juan Pérez
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                "Atención médica basada en evidencia científica, enfocada en la recuperación y el rendimiento del paciente."
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="h-14 px-8 rounded-full text-base font-semibold gap-2 bg-[#25D366] hover:bg-[#128C7E] border-none">
                <MessageCircle className="w-5 h-5 fill-white" />
                Contactar por WhatsApp
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => scrollTo('#specialties')}
                className="h-14 px-8 rounded-full text-base font-semibold gap-2 border-primary text-primary hover:bg-primary/5"
              >
                Ver especialidades
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-foreground">+15</div>
                <div className="text-sm text-muted-foreground">Años de experiencia</div>
              </div>
              <div className="w-px h-10 bg-border hidden sm:block"></div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-foreground">5.0</div>
                <div className="text-sm text-muted-foreground">Calificación pacientes</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/5 rounded-[2rem] -rotate-3"></div>
            <div className="relative aspect-[4/5] w-full max-w-[500px] mx-auto overflow-hidden rounded-2xl shadow-2xl">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt="Dr. Juan Pérez"
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint="doctor portrait"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}