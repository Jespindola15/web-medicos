import { Globe, CalendarDays, Video, Hand } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <Globe className="h-8 w-8 text-accent" />,
    title: '100% ONLINE',
    description: 'Fórmate desde cualquier lugar. Plataforma educativa optimizada para tu agenda médica. Modalidad de altísimo grado de interacción si tu disponibilidad lo permite.',
  },
  {
    icon: <CalendarDays className="h-8 w-8 text-accent" />,
    title: '12 MESES',
    description: 'Programa anual exhaustivo. Anatomía y patología musculoesquelética completa.',
  },
  {
    icon: <Video className="h-8 w-8 text-accent" />,
    title: 'EN VIVO + GRABADAS',
    description: 'Interactúa en tiempo real. Accede a las grabaciones y materiales por 1 año extra tras finalizar.',
  },
  {
    icon: <Hand className="h-8 w-8 text-accent" />,
    title: 'PRÁCTICA HANDS-ON',
    description: 'Opción a bootcamp presencial en Rosario, Argentina. Medicina regenerativa, taller de prácticas eco-guiadas en cadáveres y rehabilitación del diagnóstico al retorno deportivo.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-background text-foreground py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            TU RITMO. TU TIEMPO. TU EXPERTICIA.
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            El Fellowship en Diagnóstico por Imágenes es una experiencia transformadora diseñada para empoderar a médicos especialistas. Proveemos las herramientas, la mentoría y la red de contactos para ayudarte a desarrollar una pericia clínica única y construir una carrera exitosa.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center bg-card transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <h3 className="font-headline text-xl font-semibold text-card-foreground">{feature.title}</h3>
                <p className="text-base text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
