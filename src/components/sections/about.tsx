import { ShieldCheck, HeartPulse, Microscope } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="w-16 h-1 bg-primary rounded-full mb-8"></div>
              <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Compromiso con tu salud y rendimiento
              </h2>
              <p className="text-xl text-primary font-medium italic">
                "Mi objetivo es que recuperes tu movilidad con la mayor seguridad y en el menor tiempo posible."
              </p>
            </div>
            
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Soy el Dr. Juan Pérez, médico especialista en Traumatología y Ortopedia. Mi trayectoria profesional se ha forjado en la intersección de la medicina de alta complejidad y el deporte de alto rendimiento, permitiéndome desarrollar un enfoque único para cada paciente.
                </p>
                <p>
                  Entiendo que cada lesión es diferente y que detrás de cada diagnóstico hay una persona que desea volver a su rutina, a su deporte o simplemente a caminar sin dolor. Por eso, mi práctica se basa en una escucha activa y en el uso de técnicas mínimamente invasivas que respetan la biología del cuerpo.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                <div className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 transition-colors">
                  <ShieldCheck className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground">Confianza Total</h4>
                    <p className="text-sm text-muted-foreground">Diagnósticos claros y honestos sobre tu condición.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-primary/20 transition-colors">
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
