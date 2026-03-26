"use client";

import { Instagram, Linkedin, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function Footer() {
  const { toast } = useToast();

  const handleShare = () => {
    const shareData = {
      title: 'Dr. Juan Pérez | Traumatología',
      text: 'Atención médica especializada en Traumatología y Medicina del Deporte.',
      url: typeof window !== 'undefined' ? window.location.href : '',
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      navigator.share(shareData).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Enlace copiado",
        description: "El link de la página ha sido copiado al portapapeles.",
      });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground py-20 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          <div className="space-y-6">
            <div className="text-white text-3xl font-bold flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <span className="text-primary text-xl font-black">JP</span>
              </div>
              Dr. Juan Pérez
            </div>
            <p className="text-base leading-relaxed opacity-70 max-w-xs">
              Médico especialista en Traumatología y Medicina del Deporte. Excelencia médica y compromiso con la recuperación del paciente.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs opacity-50">Especialidad</h4>
            <ul className="space-y-3 text-sm font-medium opacity-80">
              <li className="hover:text-white transition-colors cursor-default">Traumatología Deportiva</li>
              <li className="hover:text-white transition-colors cursor-default">Cirugía de Rodilla</li>
              <li className="hover:text-white transition-colors cursor-default">Ortopedia General</li>
              <li className="hover:text-white transition-colors cursor-default">Artroscopia Avanzada</li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs opacity-50">Contacto</h4>
            <ul className="space-y-3 text-sm font-medium opacity-80">
              <li className="hover:text-white transition-colors">info@drjuanperez.com</li>
              <li className="hover:text-white transition-colors">+54 11 1234-5678</li>
              <li className="hover:text-white transition-colors">Av. Libertador 1234, CABA</li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs opacity-50">Conectar</h4>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-300 shadow-lg">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-300 shadow-lg">
                <Linkedin className="w-6 h-6" />
              </a>
              <button 
                onClick={handleShare}
                className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-white hover:text-primary transition-all duration-300 shadow-lg"
                title="Compartir página"
              >
                <Share2 className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-xs opacity-50 font-medium uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Dr. Juan Pérez. Excelencia Médica.</p>
          <div className="flex gap-10">
            <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
