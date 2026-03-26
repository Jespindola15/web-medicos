import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'Roberto M.',
    text: 'Excelente atención y profesionalismo. El Dr. Juan me explicó todo el tratamiento de mi rotura de ligamentos de forma muy clara. Hoy ya estoy volviendo a jugar al fútbol.',
    rating: 5,
    initials: 'RM'
  },
  {
    name: 'Lucía G.',
    text: 'Fui por un dolor crónico de hombro y la mejoría fue inmediata tras el tratamiento. Un profesional muy humano que se preocupa de verdad por el seguimiento del paciente.',
    rating: 5,
    initials: 'LG'
  },
  {
    name: 'Carlos P.',
    text: 'La cirugía artroscópica de rodilla fue un éxito. Destaco la puntualidad y la calidez de todo el equipo médico. Lo recomiendo sin ninguna duda.',
    rating: 5,
    initials: 'CP'
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-primary">Opiniones de pacientes</h2>
          <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto pt-4">
            La satisfacción y recuperación de quienes confían en nosotros es nuestra mejor carta de presentación.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border border-slate-100 bg-slate-50/50 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8 space-y-6">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-lg text-slate-700 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100">
                  <Avatar className="w-12 h-12 bg-primary text-primary-foreground font-bold border-2 border-white">
                    <AvatarFallback>{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div className="font-bold text-foreground">{testimonial.name}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
