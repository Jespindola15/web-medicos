import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getImageById } from '@/lib/placeholder-images';

const mentorsData = [
  {
    name: 'Elena Rodriguez',
    title: 'Portrait Photographer',
    imageId: 'mentor-1',
  },
  {
    name: 'Marcus Chen',
    title: 'Landscape & Nature Specialist',
    imageId: 'mentor-2',
  },
  {
    name: 'Aisha Ibrahim',
    title: 'Photojournalist',
    imageId: 'mentor-3',
  },
  {
    name: 'David Lee',
    title: 'Fine Art & Conceptual Artist',
    imageId: 'mentor-4',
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
            Learn from the Best
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Our mentors are accomplished professionals dedicated to fostering the next generation of talent. They provide personalized guidance, critique, and invaluable industry insights.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {mentors.map((mentor) => (
            <Card key={mentor.name} className="overflow-hidden text-center">
              <div className="relative aspect-square">
                {mentor.image && (
                  <Image
                    src={mentor.image.imageUrl}
                    alt={`Portrait of ${mentor.name}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    data-ai-hint={mentor.image.imageHint}
                  />
                )}
              </div>
              <CardHeader>
                <CardTitle className="font-headline text-xl">{mentor.name}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-accent">{mentor.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
