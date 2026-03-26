import { Activity, Scissors, Target, RefreshCcw, Bone, Stethoscope } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const specialties = [
  {
    icon: <Activity className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Lesiones deportivas',
    description: 'Tratamiento integral de esguinces, desgarros y fracturas por estrés con enfoque en el retorno deportivo.',
  },
  {
    icon: <Scissors className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Cirugía de rodilla',
    description: 'Reparación de ligamentos cruzados y meniscos utilizando técnicas artroscópicas avanzadas.',
  },
  {
    icon: <Target className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Artroscopia',
    description: 'Procedimientos de mínima invasión que permiten una recuperación más rápida y menor dolor postoperatorio.',
  },
  {
    icon: <RefreshCcw className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Tratamientos de rehabilitación',
    description: 'Planes personalizados de seguimiento para garantizar el éxito a largo plazo de cada procedimiento.',
  },
  {
    icon: <Bone className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Lesiones de hombro',
    description: 'Especialista en reparación de manguito rotador, inestabilidad articular y patologías del complejo del hombro.',
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Consulta traumatológica',
    description: 'Evaluación exhaustiva para diagnósticos precisos y planes de tratamiento preventivo a medida.',
  },
];

export default function SpecialtiesSection() {
  return (
    <section id="specialties" className="py-32 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-primary">Especialidades</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto pt-4">
            Brindamos soluciones médicas de alta complejidad diseñadas para devolverte la movilidad y calidad de vida.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {specialties.map((item, index) => (
            <Card key={index} className="group border-none shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 rounded-3xl overflow-hidden bg-white">
              <CardContent className="p-10 space-y-6">
                <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center transition-colors duration-300 group-hover:bg-primary">
                  {item.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
