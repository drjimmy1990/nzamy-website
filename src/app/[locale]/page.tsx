import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSection } from '@/components/sections/hero';
import { WhyUsSection } from '@/components/sections/why-us';
import { ServicesSection } from '@/components/sections/services';
import { StatsSection } from '@/components/sections/stats';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { FoundersSection } from '@/components/sections/founders';
import { WhatsAppFAB } from '@/components/whatsapp-fab';
import { FadeIn } from '@/components/fade-in';
import { unstable_setRequestLocale } from 'next-intl/server';

export default function Home({params: {locale}}: {params: {locale: string}}) {
  unstable_setRequestLocale(locale);
  
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FadeIn>
          <WhyUsSection />
        </FadeIn>
        <FadeIn>
          <ServicesSection />
        </FadeIn>
        <FadeIn>
          <StatsSection />
        </FadeIn>
        <FadeIn>
          <TestimonialsSection />
        </FadeIn>
        <FadeIn>
          <FoundersSection />
        </FadeIn>
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
