import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Sara L.',
    avatar: 'SL',
    testimonial: 'La Beca Imagen fue una experiencia que cambió mi vida. La mentoría fue invaluable y crecí mucho como artista. ¡No puedo recomendarlo lo suficiente!',
  },
  {
    name: 'Miguel B.',
    avatar: 'MB',
    testimonial: 'Llegué con una pasión por la fotografía y me fui con una carrera. Las conexiones y habilidades que obtuve no tienen precio.',
  },
  {
    name: 'Carla T.',
    avatar: 'CT',
    testimonial: 'Un programa increíblemente intensivo y gratificante. Empujó mis límites creativos y me ayudó a encontrar mi voz única.',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Lo que Dicen Nuestros Becarios
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Escucha directamente a los artistas que han experimentado el poder transformador de la Beca Imagen.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name} className="flex flex-col">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar>
                  <AvatarFallback>{item.avatar}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="font-headline text-xl">{item.name}</CardTitle>
                  <div className="flex text-accent">
                    <Star className="h-5 w-5 fill-accent" />
                    <Star className="h-5 w-5 fill-accent" />
                    <Star className="h-5 w-5 fill-accent" />
                    <Star className="h-5 w-5 fill-accent" />
                    <Star className="h-5 w-5 fill-accent" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-base text-muted-foreground">"{item.testimonial}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
