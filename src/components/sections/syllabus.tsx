import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const syllabusItems = [
  {
    value: 'item-1',
    title: 'Weeks 1-2: Foundations of Light & Composition',
    content: 'Explore the fundamental principles of light, shadow, and color. Master classic and contemporary compositional techniques to create more impactful images.',
  },
  {
    value: 'item-2',
    title: 'Weeks 3-4: The Art of Storytelling',
    content: 'Learn how to construct a visual narrative. Develop a personal project from concept to a cohesive body of work. Focus on sequencing, editing, and presentation.',
  },
  {
    value: 'item-3',
    title: 'Weeks 5-6: Advanced Post-Processing',
    content: 'Dive deep into professional editing workflows using Adobe Lightroom and Photoshop. Learn advanced retouching, color grading, and print preparation.',
  },
  {
    value: 'item-4',
    title: 'Weeks 7-8: Building a Professional Practice',
    content: 'Understand the business of photography. Topics include portfolio development, marketing, client relations, grant writing, and gallery representation.',
  },
];

export default function SyllabusSection() {
  return (
    <section id="syllabus" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="lg:pr-8">
            <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Curriculum Overview
            </h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Our 8-week intensive program is structured to build your skills progressively, from technical mastery to conceptual development and professional readiness.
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