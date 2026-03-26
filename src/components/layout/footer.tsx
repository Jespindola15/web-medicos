"use client";

import { Instagram, Linkedin, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function Footer() {
  const { toast } = useToast();

  const handleShare = () => {
    const shareData = {
      title: 'Dr. Juan Pérez | Traumatología',
      text: 'Atención médica especializada en Traumatología y Medicina del Deporte.',
      url: window.location.href,
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      navigator.share(shareData).catch(() => {
        // Fallback if sharing is cancelled or fails
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Enlace copiado",
        description: "El link de la página ha sido copiado al portapapeles.",
      });
    }
  };

  return (
    <footer className="bg-slate-50 text-slate-600 py-16 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="text-primary text-2xl font-bold flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">JP</span>
              </div>
              Dr. Juan Pérez
            </div>
            <p className="text-sm leading-relaxed">
              Médico especialista en Traumatología y Medicina del Deporte. Especialista en recuperación de lesiones de alta complejidad.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-primary font-bold uppercase tracking-wider text-xs">Especialidad</h4>
            <ul className="space-y-2 text-sm">
              <li>Traumatología Deportiva</li>
              <li>Cirugía de Rodilla</li>
              <li>Ortopedia General</li>
              <li>Artroscopia Avanzada</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-primary font-bold uppercase tracking-wider text-xs">Contacto</h4>
            <ul className="space-y-2 text-sm">
              <li>info@drjuanperez.com</li>
              <li>+54 11 1234-5678</li>
              <li>Av. Libertador 1234, CABA</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-primary font-bold uppercase tracking-wider text-xs">Conectar</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-sm text-primary">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-sm text-primary">
                <Linkedin className="w-5 h-5" />
              </a>
              <button 
                onClick={handleShare}
                className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 shadow-sm text-primary"
                title="Compartir página"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Dr. Juan Pérez. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
