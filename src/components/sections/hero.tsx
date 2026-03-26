"use client";

import Image from 'next/image';
import { MessageCircle, ChevronRight, Award, Users, CheckCircle } from 'lucide-react';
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 max-w-2xl">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                <CheckCircle className="w-3 h-3" />
                Atención Médica de Excelencia
              </div>
              <h1 className="text-6xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.1]">
                Dr. Juan Pérez
              </h1>
              <h2 className="text-2xl lg:text-3xl font-medium text-primary/80">
                Traumatología y Medicina del Deporte
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-xl">
                Especialista en lesiones deportivas y cirugía mínimamente invasiva, enfocado en lograr una recuperación rápida y segura para que vuelvas a tu actividad normal lo antes posible.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-5 pt-2">
              <Button size="lg" className="h-16 px-10 rounded-2xl text-lg font-bold gap-3 bg-[#25D366] hover:bg-[#128C7E] border-none shadow-xl shadow-[#25D366]/20 transition-all hover:scale-[1.02]">
                <MessageCircle className="w-6 h-6 fill-white" />
                Contactar por WhatsApp
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => scrollTo('#specialties')}
                className="h-16 px-10 rounded-2xl text-lg font-bold gap-2 border-slate-200 text-foreground hover:bg-slate-50 transition-all"
              >
                Ver especialidades
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 pt-8 border-t border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary font-bold text-2xl">
                  <Award className="w-5 h-5" />
                  +15
                </div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Años de experiencia</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary font-bold text-2xl">
                  <Users className="w-5 h-5" />
                  +1000
                </div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Pacientes atendidos</div>
              </div>
              <div className="hidden sm:block space-y-1">
                <div className="flex items-center gap-2 text-primary font-bold text-2xl uppercase">
                  Evidencia
                </div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-tight">Basado en Ciencia</div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/5 rounded-[3rem] rotate-2 transition-transform group-hover:rotate-1"></div>
            <div className="relative aspect-[4/5] w-full max-w-[500px] mx-auto overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt="Dr. Juan Pérez"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  data-ai-hint="professional doctor portrait"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
