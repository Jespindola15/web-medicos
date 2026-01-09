import { BrainCircuit, Users, Star, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <BrainCircuit className="h-8 w-8 text-accent" />,
    title: 'Domina tu Especialidad',
    description: 'Recibe formación intensiva en técnicas avanzadas de diagnóstico por imágenes, desde resonancia magnética hasta tomografía computarizada.',
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: 'Mentoría de Clase Mundial',
    description: 'Aprende y colabora con radiólogos de renombre y pioneros en la industria médica.',
  },
  {
    icon: <Award className="h-8 w-8 text-accent" />,
    title: 'Oportunidades de Carrera',
    description: 'Accede a rotaciones en hospitales de prestigio, publicaciones en revistas científicas y eventos de networking.',
  },
  {
    icon: <Star className="h-8 w-8 text-accent" />,
    title: 'Presenta tu Investigación',
    description: 'Concluye el fellowship con la presentación de un proyecto de investigación en un congreso nacional.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Un Fellowship para el Futuro del Diagnóstico
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            El Fellowship en Diagnóstico por Imágenes es una experiencia transformadora diseñada para empoderar a médicos especialistas. Proveemos las herramientas, la mentoría y la red de contactos para ayudarte a desarrollar una pericia clínica única y construir una carrera exitosa.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center bg-card">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <h3 className="font-headline text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-base text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
