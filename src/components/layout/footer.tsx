
import { Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="text-white text-2xl font-bold flex items-center gap-2">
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
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">Especialidad</h4>
            <ul className="space-y-2 text-sm">
              <li>Traumatología Deportiva</li>
              <li>Cirugía de Rodilla</li>
              <li>Ortopedia General</li>
              <li>Artroscopia Avanzada</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">Contacto</h4>
            <ul className="space-y-2 text-sm">
              <li>info@drjuanperez.com</li>
              <li>+54 11 1234-5678</li>
              <li>Av. Libertador 1234, CABA</li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-wider text-xs">Redes Sociales</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Dr. Juan Pérez. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
