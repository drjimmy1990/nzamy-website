import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslations } from 'next-intl';

export function FoundersSection() {
  const t = useTranslations('FoundersSection');

  const founders = [
    {
      name: t('founder1.name'),
      title: t('founder1.title'),
      bio: t('founder1.bio'),
      imageId: 'founder-1',
    },
    {
      name: t('founder2.name'),
      title: t('founder2.title'),
      bio: t('founder2.bio'),
      imageId: 'founder-2',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">{t('title')}</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {founders.map((founder) => {
            const image = PlaceHolderImages.find(p => p.id === founder.imageId);
            return (
              <Card key={founder.name} className="flex flex-col overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <div className="flex flex-col sm:flex-row flex-1">
                  {image && (
                    <div className="relative w-full sm:w-1/3 aspect-[3/4]">
                      <Image
                        src={image.imageUrl}
                        alt={founder.name}
                        data-ai-hint={image.imageHint}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col">
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl">{founder.name}</CardTitle>
                      <CardDescription className="text-accent font-semibold">{founder.title}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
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
