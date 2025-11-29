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

const testimonials = [
  {
    id: 1,
    name: 'Alice Johnson',
    industry: 'Tech Startup CEO',
    avatarId: 'testimonial-1-avatar',
    rating: 5,
    review:
      'Nizamy Digital Law was instrumental in our seed funding round. Their expertise in contract law and negotiation was second to none. Highly professional and incredibly efficient.',
  },
  {
    id: 2,
    name: 'David Chen',
    industry: 'E-commerce Founder',
    avatarId: 'testimonial-2-avatar',
    rating: 5,
    review:
      'As a growing e-commerce business, we needed solid terms of service and privacy policies. The team at Nizamy delivered flawless documents and provided invaluable advice.',
  },
  {
    id: 3,
    name: 'Maria Rodriguez',
    industry: 'Freelance Creative',
    avatarId: 'testimonial-3-avatar',
    rating: 5,
    review:
      'They helped me navigate a complex intellectual property issue with clarity and confidence. I felt empowered and protected throughout the entire process. A fantastic firm for creatives!',
  },
];

const clientLogos = PlaceHolderImages.filter(p => p.id.startsWith('testimonial-logo-'));

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We are proud to have earned the trust of a diverse range of clients.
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
                              className="rounded-full mx-auto"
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
          <p className="text-center text-sm text-muted-foreground uppercase tracking-widest mb-6">Trusted By</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {clientLogos.map(logo => (
              <Image
                key={logo.id}
                src={logo.imageUrl}
                alt={logo.description}
                data-ai-hint={logo.imageHint}
                width={140}
                height={40}
                className="opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
