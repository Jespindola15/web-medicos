import { CheckCircle2 } from 'lucide-react';

const experience = [
  {
    period: "2018 - Actualidad",
    title: "Director de Unidad de Medicina Deportiva",
    place: "Hospital Internacional de Especialidades",
  },
  {
    period: "2015 - 2018",
    title: "Médico de Staff - Traumatología",
    place: "Clínica de Traumatología Avanzada",
  },
  {
    period: "2012 - 2015",
    title: "Residencia en Cirugía Ortopédica",
    place: "Centro Médico Universitario Nacional",
  }
];

const education = [
  "Especialización en Ortopedia y Traumatología (Universidad Nacional)",
  "Fellowship en Medicina del Deporte (International Sports Medicine Institute)",
  "Certificación en Cirugía Robótica Articular",
  "Miembro Titular de la Sociedad Argentina de Ortopedia y Traumatología"
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 bg-primary text-primary-foreground relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold tracking-tight border-l-4 border-white pl-4 text-white">Experiencia profesional</h2>
            <div className="space-y-12 pt-4">
              {experience.map((item, index) => (
                <div key={index} className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-px before:bg-white/20 last:before:hidden">
                  <div className="absolute left-[-4px] top-1.5 w-2 h-2 rounded-full bg-white ring-4 ring-primary"></div>
                  <div className="space-y-1">
                    <span className="text-sm font-semibold text-white/70">{item.period}</span>
                    <h4 className="text-xl font-bold text-white">{item.title}</h4>
                    <p className="text-primary-foreground/80">{item.place}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border border-white/20 space-y-8 hover:scale-[1.02] transition-transform duration-300">
            <h3 className="text-2xl font-bold text-white">Formación y Certificaciones</h3>
            <div className="grid gap-6">
              {education.map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <CheckCircle2 className="w-6 h-6 text-white flex-shrink-0" />
                  <p className="text-lg leading-tight text-white/90">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}