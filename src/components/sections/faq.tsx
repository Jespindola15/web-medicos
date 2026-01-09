import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqItems = [
  {
    value: 'item-1',
    title: '¿Necesito ser especialista para inscribirme?',
    content: 'No es excluyente, pero el programa está optimizado para especialistas en diagnósticos por imágenes, traumatólogos, deportólogos y residentes avanzados que buscan profundizar en imágenes MSK.',
  },
  {
    value: 'item-2',
    title: '¿Cómo funciona la certificación universitaria UCES?',
    content: 'Al finalizar el programa y aprobar las evaluaciones correspondientes, recibirás una certificación universitaria emitida por UCES, validando tus nuevas competencias en el campo del diagnóstico por imágenes musculoesquelético.',
  },
  {
    value: 'item-3',
    title: '¿Qué pasa si me pierdo una clase en vivo?',
    content: 'Todas las clases en vivo son grabadas y puestas a tu disposición en la plataforma educativa. Podrás acceder a ellas en cualquier momento para repasar el contenido o si no pudiste asistir a la sesión en directo.',
  },
  {
    value: 'item-4',
    title: '¿Hay beneficios por inscripción temprana?',
    content: 'Sí, ofrecemos descuentos significativos para quienes se inscriben de manera anticipada. Te recomendamos contactarnos o revisar la sección de aplicación para conocer las fechas y beneficios vigentes.',
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-primary text-primary-foreground py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <h2 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
              Preguntas Frecuentes
            </h2>
          </div>
          <div>
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
              {faqItems.map((item) => (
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
