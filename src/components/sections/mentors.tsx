import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { getImageById } from '@/lib/placeholder-images';

const mentorsData = [
  {
    name: 'Elena Rodriguez',
    title: 'Fotógrafa de Retratos y Directora del Programa',
    bio: 'Elena es una galardonada fotógrafa de retratos cuyo trabajo ha aparecido en publicaciones internacionales. Con más de 15 años de experiencia, le apasiona ayudar a los artistas emergentes a encontrar su voz y navegar por el lado comercial de la fotografía.',
    specialties: ['Retratos', 'Iluminación de Estudio', 'Desarrollo de Negocios'],
    imageId: 'mentor-1',
  },
  {
    name: 'Marcus Chen',
    title: 'Especialista en Paisajes y Naturaleza',
    bio: 'Marcus es un fotógrafo de paisajes y conservacionista que ha viajado por el mundo documentando la belleza natural de nuestro planeta. Su trabajo se centra en la narración de historias a través de imágenes impactantes, abogando por la conciencia ambiental.',
    specialties: ['Fotografía de Paisajes', 'Fotoperiodismo', 'Técnicas de Post-procesamiento'],
    imageId: 'mentor-2',
  },
];

const mentors = mentorsData.map(mentor => ({
  ...mentor,
  image: getImageById(mentor.imageId),
}));

export default function MentorsSection() {
  return (
    <section id="mentors" className="bg-secondary py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Aprende de los Mejores
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Nuestros mentores son profesionales consumados dedicados a fomentar la próxima generación de talentos. Proporcionan orientación personalizada, críticas y valiosos conocimientos de la industria.
          </p>
        </div>
        <div className="mt-20 space-y-16">
          {mentors.map((mentor, index) => (
            <div key={mentor.name} className={`grid grid-cols-1 items-start gap-12 md:grid-cols-3`}>
              <div className={`relative aspect-[3/4] md:col-span-1 ${index % 2 !== 0 ? 'md:order-last' : ''}`}>
                {mentor.image && (
                  <Image
                    src={mentor.image.imageUrl}
                    alt={`Retrato de ${mentor.name}`}
                    fill
                    className="rounded-lg object-cover shadow-lg"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    data-ai-hint={mentor.image.imageHint}
                  />
                )}
              </div>
              <div className="md:col-span-2">
                <h3 className="font-headline text-3xl font-bold text-foreground">{mentor.name}</h3>
                <p className="mt-1 text-lg font-medium text-accent">{mentor.title}</p>
                <p className="mt-4 text-base leading-7 text-muted-foreground">{mentor.bio}</p>
                <div className="mt-6">
                  <h4 className="font-headline text-lg font-semibold text-foreground">Especialidades</h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {mentor.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary">{specialty}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
