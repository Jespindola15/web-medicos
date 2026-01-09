import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Sarah L.',
    avatar: 'SL',
    testimonial: 'The Imagen Fellowship was a life-changing experience. The mentorship was invaluable, and I grew so much as an artist. I can\'t recommend it enough!',
  },
  {
    name: 'Michael B.',
    avatar: 'MB',
    testimonial: 'I came in with a passion for photography and left with a career. The connections and skills I gained are priceless.',
  },
  {
    name: 'Chloe T.',
    avatar: 'CT',
    testimonial: 'An incredibly intensive and rewarding program. It pushed my creative boundaries and helped me find my unique voice.',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            What Our Fellows Are Saying
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Hear directly from the artists who have experienced the transformative power of the Imagen Fellowship.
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