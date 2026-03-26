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
    <section id="home" className="relative pt-24 pb-12 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-6 lg:space-y-10 max-w-2xl text-center lg:text-left order-2 lg:order-1">
            <div className="space-y-4 lg:space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] lg:text-xs font-bold uppercase tracking-wider mx-auto lg:mx-0">
                <CheckCircle className="w-3 h-3" />
                Atención Médica de Excelencia
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.1]">
                Dr. Juan Pérez
              </h1>
              <h2 className="text-lg md:text-xl lg:text-3xl font-medium text-primary/80">
                Traumatología y Medicina del Deporte
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
                Especialista en lesiones deportivas y cirugía mínimamente invasiva, enfocado en lograr una recuperación rápida y segura.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-2">
              <Button size="lg" className="h-14 lg:h-16 px-8 lg:px-10 rounded-2xl text-base lg:text-lg font-bold gap-3 bg-[#25D366] hover:bg-[#128C7E] border-none shadow-xl shadow-[#25D366]/20 transition-all active:scale-95">
                <MessageCircle className="w-5 h-5 lg:w-6 lg:h-6 fill-white" />
                WhatsApp Directo
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => scrollTo('#specialties')}
                className="h-14 lg:h-16 px-8 lg:px-10 rounded-2xl text-base lg:text-lg font-bold gap-2 border-slate-200 text-foreground hover:bg-slate-50 transition-all active:scale-95"
              >
                Ver especialidades
                <ChevronRight className="w-4 h-4 lg:w-5 lg:h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-8 pt-6 lg:pt-8 border-t border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-primary font-bold text-xl lg:text-2xl">
                  <Award className="w-4 h-4 lg:w-5 lg:h-5" />
                  +15
                </div>
                <div className="text-[10px] lg:text-sm font-medium text-muted-foreground uppercase tracking-tight">Años de experiencia</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-primary font-bold text-xl lg:text-2xl">
                  <Users className="w-4 h-4 lg:w-5 lg:h-5" />
                  +1000
                </div>
                <div className="text-[10px] lg:text-sm font-medium text-muted-foreground uppercase tracking-tight">Pacientes</div>
              </div>
              <div className="hidden sm:block space-y-1">
                <div className="flex items-center justify-center lg:justify-start gap-2 text-primary font-bold text-xl lg:text-2xl uppercase">
                  Evidencia
                </div>
                <div className="text-[10px] lg:text-sm font-medium text-muted-foreground uppercase tracking-tight">Científica</div>
              </div>
            </div>
          </div>

          <div className="relative group order-1 lg:order-2">
            <div className="absolute -inset-2 lg:-inset-4 bg-primary/5 rounded-[2rem] lg:rounded-[3rem] rotate-2"></div>
            <div className="relative aspect-[4/5] w-full max-w-[300px] lg:max-w-[500px] mx-auto overflow-hidden rounded-[1.5rem] lg:rounded-[2.5rem] shadow-2xl border-4 lg:border-8 border-white">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt="Dr. Juan Pérez"
                  fill
                  className="object-cover"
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
