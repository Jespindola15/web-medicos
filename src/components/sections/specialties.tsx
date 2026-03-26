import { Activity, Scissors, Target, RefreshCcw, Bone, Stethoscope } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const specialties = [
  {
    icon: <Activity className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Lesiones deportivas',
    description: 'Tratamiento integral de esguinces, desgarros y fracturas por estrés en atletas.',
  },
  {
    icon: <Scissors className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Cirugía de rodilla',
    description: 'Reparación de ligamentos cruzados y meniscos con técnicas avanzadas.',
  },
  {
    icon: <Target className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Artroscopia',
    description: 'Procedimientos mínimamente invasivos para articulaciones de hombro y rodilla.',
  },
  {
    icon: <RefreshCcw className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Rehabilitación',
    description: 'Seguimiento personalizado para el retorno seguro a la actividad diaria.',
  },
  {
    icon: <Bone className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Lesiones de hombro',
    description: 'Especialista en manguito rotador e inestabilidad articular.',
  },
  {
    icon: <Stethoscope className="w-8 h-8 text-primary group-hover:text-white transition-colors duration-300" />,
    title: 'Consulta traumatológica',
    description: 'Evaluación diagnóstica completa y planes de tratamiento preventivo.',
  },
];

export default function SpecialtiesSection() {
  return (
    <section id="specialties" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary">Especialidades</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Soluciones médicas especializadas diseñadas para cada tipo de necesidad traumatológica.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialties.map((item, index) => (
            <Card key={index} className="group border-none shadow-md bg-white hover:bg-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 rounded-2xl overflow-hidden border border-slate-100">
              <CardContent className="p-8 space-y-4">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:bg-primary transition-colors duration-300">
                  <div className="transition-colors duration-300">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold pt-2 text-foreground group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}