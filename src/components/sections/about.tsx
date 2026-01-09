import { Camera, Users, Star, Award } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <Camera className="h-8 w-8 text-accent" />,
    title: 'Master Your Craft',
    description: 'Receive intensive training on advanced photography techniques, from composition to post-processing.',
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: 'World-Class Mentorship',
    description: 'Learn from and connect with award-winning photographers and industry pioneers.',
  },
  {
    icon: <Award className="h-8 w-8 text-accent" />,
    title: 'Career Opportunities',
    description: 'Gain access to exclusive exhibitions, publications, and networking events to launch your career.',
  },
  {
    icon: <Star className="h-8 w-8 text-accent" />,
    title: 'Showcase Your Work',
    description: 'Conclude the fellowship with a professionally curated group exhibition at a prestigious gallery.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-background py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            A Fellowship for the Future of Imagery
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            The Imagen Fellowship is a transformative experience designed to empower emerging photographers. We provide the tools, mentorship, and community to help you develop a unique visual voice and build a sustainable career in the arts.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center bg-card">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
                  {feature.icon}
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <h3 className="font-headline text-xl font-semibold text-foreground">{feature.title}</h3>
                <p className="text-base text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}