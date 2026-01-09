import Image from 'next/image';
import { getImageById } from '@/lib/placeholder-images';

const galleryImageIds = [
  'gallery-1', 'gallery-2', 'gallery-3', 'gallery-4',
  'gallery-5', 'gallery-6', 'gallery-7', 'gallery-8'
];

const galleryImages = galleryImageIds.map(id => getImageById(id)).filter(Boolean);

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-secondary py-20 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Fellows' Showcase
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            A glimpse into the diverse and powerful work created by our past fellows.
          </p>
        </div>
        <div className="mt-16 columns-2 gap-4 sm:columns-3 md:columns-4">
          {galleryImages.map((img, index) => (
            img && (
              <div key={img.id} className="mb-4 break-inside-avoid">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  width={600}
                  height={index % 3 === 0 ? 800 : 400}
                  className="h-auto w-full rounded-lg object-cover shadow-lg transition-transform duration-300 hover:scale-105"
                  data-ai-hint={img.imageHint}
                />
              </div>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
