import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const founders = [
  {
    name: 'Ayesha Khan',
    title: 'Managing Partner',
    bio: 'With over a decade of experience in corporate law, Ayesha specializes in M&A and digital asset regulation. She is a visionary leader dedicated to client success.',
    imageId: 'founder-1',
  },
  {
    name: 'Bilal Ahmed',
    title: 'Head of Litigation',
    bio: 'Bilal is a seasoned litigator known for his strategic thinking and formidable courtroom presence. He champions client rights with unwavering dedication.',
    imageId: 'founder-2',
  },
];

export function FoundersSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Meet Our Founders</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The driving force behind our commitment to legal excellence and innovation.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {founders.map((founder) => {
            const image = PlaceHolderImages.find(p => p.id === founder.imageId);
            return (
              <Card key={founder.name} className="overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <div className="flex flex-col sm:flex-row">
                  {image && (
                    <div className="relative w-full h-64 sm:w-1/3 sm:h-auto">
                      <Image
                        src={image.imageUrl}
                        alt={founder.name}
                        data-ai-hint={image.imageHint}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl">{founder.name}</CardTitle>
                      <CardDescription className="text-accent font-semibold">{founder.title}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{founder.bio}</p>
                    </CardContent>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
