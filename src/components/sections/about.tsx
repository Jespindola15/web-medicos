import { ShieldCheck, HeartPulse, Microscope } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 lg:py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4 lg:space-y-6 text-center lg:text-left">
              <div className="w-12 lg:w-16 h-1 bg-primary rounded-full mb-4 lg:mb-8 mx-auto lg:mx-0"></div>
              <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-foreground">
                Compromiso con tu salud y rendimiento
              </h2>
              <p className="text-lg lg:text-xl text-primary font-medium italic">
                "Mi objetivo es que recuperes tu movilidad con seguridad y en el menor tiempo."
              </p>
            </div>
            
            <div className="lg:col-span-7 space-y-6 lg:space-y-8">
              <div className="space-y-4 text-base lg:text-lg text-muted-foreground leading-relaxed">
                <p>
                  Soy el Dr. Juan Pérez, médico especialista en Traumatología y Ortopedia. Mi trayectoria profesional se ha forjado en la intersección de la medicina de alta complejidad y el deporte de alto rendimiento.
                </p>
                <p>
                  Entiendo que cada lesión es diferente. Detrás de cada diagnóstico hay una persona que desea volver a su rutina. Por eso, mi práctica se basa en técnicas mínimamente invasivas que respetan la biología del cuerpo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                  <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground">Confianza Total</h4>
                    <p className="text-sm text-muted-foreground">Diagnósticos claros y honestos sobre tu condición.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                  <Microscope className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground">Tecnología Médica</h4>
                    <p className="text-sm text-muted-foreground">Equipamiento de vanguardia para tratamientos precisos.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
