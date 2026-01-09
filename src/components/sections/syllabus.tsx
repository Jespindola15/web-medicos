import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const syllabusItems = [
  {
    value: 'item-1',
    title: 'Semanas 1-2: Fundamentos de Luz y Composición',
    content: 'Explora los principios fundamentales de la luz, la sombra y el color. Domina técnicas de composición clásicas y contemporáneas para crear imágenes más impactantes.',
  },
  {
    value: 'item-2',
    title: 'Semanas 3-4: El Arte de Contar Historias',
    content: 'Aprende a construir una narrativa visual. Desarrolla un proyecto personal desde el concepto hasta un cuerpo de trabajo cohesivo. Enfócate en la secuenciación, edición y presentación.',
  },
  {
    value: 'item-3',
    title: 'Semanas 5-6: Post-procesamiento Avanzado',
    content: 'Sumérgete en flujos de trabajo de edición profesional con Adobe Lightroom y Photoshop. Aprende retoque avanzado, gradación de color y preparación para impresión.',
  },
  {
    value: 'item-4',
    title: 'Semanas 7-8: Construyendo una Práctica Profesional',
    content: 'Comprende el negocio de la fotografía. Los temas incluyen desarrollo de portafolio, marketing, relaciones con clientes, redacción de subvenciones y representación en galerías.',
  },
];

export default function SyllabusSection() {
  return (
    <section id="syllabus" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="lg:pr-8">
            <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Resumen del Plan de Estudios
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Nuestro programa intensivo de 8 semanas está estructurado para desarrollar tus habilidades progresivamente, desde el dominio técnico hasta el desarrollo conceptual y la preparación profesional.
            </p>
          </div>
          <div>
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
              {syllabusItems.map((item) => (
                <AccordionItem key={item.value} value={item.value}>
                  <AccordionTrigger className="text-left font-headline text-lg hover:no-underline">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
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
