import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { getImageById } from '@/lib/placeholder-images';

const mentorsData = [
  {
    name: 'Dr. Gonzalo Gómez',
    title: 'Director Médico',
    bio: 'Traumatólogo y ortopedista. Cirujano artroscopista. Especialista en Medicina del Deporte y Medicina del Trabajo.',
    specialties: [
      'Ex Director del Departamento Médico de Racing Club (Primera División)',
      'Coordinador del Departamento Médico de Racing Club de Avellaneda',
      'Ex médico de Copa Davis (Argentina): Equipo Argentino (1998–2000) y Médico de Equipo (2005–2006)',
      'Consultor de Selecciones Nacionales de Básquet',
      'Presidente de la Asociación Argentina de Cirugía de Hombro y Codo (2010–2011) y Presidente de la Sociedad Latinoamericana de Hombro y Codo (2022–2023)',
      'Fundador y Director de Sportsmed (Centro de Traumatología y Medicina del Deporte, Buenos Aires), Sportmed Argentina y Sportsmed Academy (Centro de Educación Online)',
      'Director del Fellowship en Traumatología del Deporte y Artroscopia (Sportsmed – Universidad UCES) y de la Diplomatura en Kinesiología del Deporte (UCES)',
      'Director del Sports Medicine Bootcamp (Advanced Shoulder and Knee Course, Conmed Learning Center, Tampa – 2010–2025) y del Bootcamp de Medicina Regenerativa / Talleres Eco-Guiados / Rehabilitación (Rosario – 2023–2025)',
      'Executive Committee del International Congress of Shoulder and Elbow Surgery (Buenos Aires 2019) y Director de Latin American Perspective (ICSES, Roma 2023)',
      'Director de Sportsmed Academy Research Center',
    ],
    imageId: 'mentor-1',
  },
  {
    name: 'Dr. Agustín Marrero',
    title: 'Director Académico',
    bio: 'Especialista en Diagnóstico por Imágenes (Área Musculoesquelética)',
    specialties: [
      'Encargado del área de Diagnóstico por Imagen en Club Estudiantes de La Plata (2015–actualidad)',
      'Miembro de la Radiological Society of North America (RSNA) (2015–actualidad)',
      'Médico Staff en IMAXE (2014–actualidad)',
      'Médico Especialista en Diagnóstico por Imágenes de lesiones deportivas en Diagmed (2013–actualidad)',
      'Miembro del Capítulo de Musculoesquelético de la Sociedad Argentina de Radiología (2009–actualidad)',
      'Miembro de la European Society of Radiology (2009–actualidad)',
      'Médico Staff del Área Musculoesquelética en Diagnóstico Médico (2012–2013)',
    ],
    imageId: 'mentor-2',
  },
];

const mentors = mentorsData.map(mentor => ({
  ...mentor,
  image: getImageById(mentor.imageId),
}));

export default function MentorsSection() {
  return (
    <section id="mentors" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Aprende de los Mejores
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Nuestros mentores son profesionales consumados dedicados a fomentar la próxima generación de talentos. Proporcionan orientación personalizada, críticas constructivas y valiosos conocimientos de la industria.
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
                  <h4 className="font-headline text-lg font-semibold text-foreground">Antecedentes</h4>
                  <ul className="mt-3 flex flex-col gap-2 list-disc pl-5">
                    {mentor.specialties.map((specialty) => (
                      <li key={specialty} className="text-base text-muted-foreground">{specialty}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
