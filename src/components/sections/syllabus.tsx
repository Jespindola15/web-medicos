import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const syllabusItems = [
  {
    value: 'item-1',
    title: 'Meses 1-3: Fundamentos en Resonancia Magnética y TC',
    content: 'Explora los principios físicos y técnicos de la RM y la TC. Domina la optimización de protocolos y la interpretación de imágenes básicas del sistema nervioso central y musculoesquelético.',
  },
  {
    value: 'item-2',
    title: 'Meses 4-6: Imagen Abdominal y Pediátrica',
    content: 'Aprende a construir un diagnóstico diferencial en patología abdominal. Desarrolla habilidades en ecografía y fluoroscopia, con un enfoque en los desafíos únicos de la radiología pediátrica.',
  },
  {
    value: 'item-3',
    title: 'Meses 7-9: Imagen Cardiotorácica y Mamaria',
    content: 'Sumérgete en la interpretación de angio-TC coronaria, cardio-RM y estudios de perfusión. Domina la mamografía, ecografía mamaria y biopsias guiadas por imagen.',
  },
  {
    value: 'item-4',
    title: 'Meses 10-12: Práctica Profesional e Investigación',
    content: 'Comprende el rol del radiólogo en un entorno clínico multidisciplinario. Desarrolla un proyecto de investigación, aprende sobre gestión de la calidad, y prepárate para la certificación.',
  },
];

export default function SyllabusSection() {
  return (
    <section id="syllabus" className="bg-primary text-primary-foreground py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="lg:pr-8">
            <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              Resumen del Plan de Estudios
            </h2>
            <p className="mt-6 text-lg leading-8 text-primary-foreground/80">
              Nuestro programa intensivo de 12 meses está estructurado para desarrollar tus habilidades progresivamente, desde el dominio técnico hasta la pericia clínica y la preparación para la práctica profesional.
            </p>
          </div>
          <div>
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
              {syllabusItems.map((item) => (
                <AccordionItem key={item.value} value={item.value} className="border-b-primary-foreground/20">
                  <AccordionTrigger className="text-left font-headline text-lg hover:no-underline text-primary-foreground">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-primary-foreground/80">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
