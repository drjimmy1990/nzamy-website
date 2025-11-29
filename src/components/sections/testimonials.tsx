import Image from 'next/image';
import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslations } from 'next-intl';

const clientLogos = PlaceHolderImages.filter(p => p.id.startsWith('testimonial-logo-'));

export function TestimonialsSection() {
  const t = useTranslations('TestimonialsSection');

  const testimonials = [
    {
      id: 1,
      name: t('testimonial1.name'),
      industry: t('testimonial1.industry'),
      avatarId: 'testimonial-1-avatar',
      rating: 5,
      review: t('testimonial1.review'),
    },
    {
      id: 2,
      name: t('testimonial2.name'),
      industry: t('testimonial2.industry'),
      avatarId: 'testimonial-2-avatar',
      rating: 5,
      review: t('testimonial2.review'),
    },
    {
      id: 3,
      name: t('testimonial3.name'),
      industry: t('testimonial3.industry'),
      avatarId: 'testimonial-3-avatar',
      rating: 5,
      review: t('testimonial3.review'),
    },
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">{t('title')}</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto mt-12"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="flex flex-col h-full shadow-lg">
                    <CardContent className="flex flex-col flex-grow items-center text-center p-6">
                      <div className="flex mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`h-5 w-5 ${i < testimonial.rating ? 'text-accent fill-accent' : 'text-muted-foreground/50'}`} />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground flex-grow">
                        &ldquo;{testimonial.review}&rdquo;
                      </p>
                      <div className="mt-6">
                        {(() => {
                          const avatar = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
                          return avatar ? (
                            <Image
                              src={avatar.imageUrl}
                              alt={testimonial.name}
                              data-ai-hint={avatar.imageHint}
                              width={64}
                              height={64}
                              className="rounded-full mx-auto object-cover h-16 w-16"
                            />
                          ) : null;
                        })()}
                        <p className="mt-2 font-semibold font-headline text-lg">{testimonial.name}</p>
                        <p className="text-xs text-muted-foreground">{testimonial.industry}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex"/>
          <CarouselNext className="hidden sm:flex" />
        </Carousel>

        <div className="mt-20">
          <p className="text-center text-lg font-semibold text-primary uppercase tracking-widest mb-8">{t('trustedBy')}</p>
          <div
            className="relative w-full overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
          >
            <div className="flex animate-scroll">
              {[...clientLogos, ...clientLogos].map((logo, index) => (
                <div key={index} className="flex-shrink-0 w-48 flex justify-center">
                  <Image
                    src={logo.imageUrl}
                    alt={logo.description}
                    data-ai-hint={logo.imageHint}
                    width={140}
                    height={40}
                    className="opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
