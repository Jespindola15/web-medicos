import { Camera, Users, Star, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <Camera className="h-8 w-8 text-accent" />,
    title: 'Domina Tu Oficio',
    description: 'Recibe formación intensiva en técnicas avanzadas de fotografía, desde la composición hasta el post-procesamiento.',
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: 'Mentoría de Clase Mundial',
    description: 'Aprende y conecta con fotógrafos galardonados y pioneros de la industria.',
  },
  {
    icon: <Award className="h-8 w-8 text-accent" />,
    title: 'Oportunidades de Carrera',
    description: 'Accede a exposiciones exclusivas, publicaciones y eventos de networking para lanzar tu carrera.',
  },
  {
    icon: <Star className="h-8 w-8 text-accent" />,
    title: 'Muestra tu Trabajo',
    description: 'Concluye la beca con una exposición colectiva curada profesionalmente en una galería de prestigio.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Una Beca para el Futuro de la Imagen
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            La Beca Imagen es una experiencia transformadora diseñada para empoderar a fotógrafos emergentes. Proveemos las herramientas, la mentoría y la comunidad para ayudarte a desarrollar una voz visual única y construir una carrera sostenible en las artes.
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
