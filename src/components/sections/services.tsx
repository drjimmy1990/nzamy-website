import {
  BookOpenCheck,
  UserCheck,
  ShieldCheck,
  Gavel,
  FileSignature,
  PenSquare,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '../ui/button';
import { useTranslations } from 'next-intl';

const serviceIcons = {
  'case-studies': BookOpenCheck,
  'session-attendance': UserCheck,
  'advocacy': ShieldCheck,
  'execution-requests': Gavel,
  'contracts': FileSignature,
  'legal-writing': PenSquare,
};

export function ServicesSection() {
  const t = useTranslations('ServicesSection');
  const serviceKeys = ['case-studies', 'session-attendance', 'advocacy', 'execution-requests', 'contracts', 'legal-writing'] as const;

  const services = serviceKeys.map(key => ({
    key: key,
    icon: serviceIcons[key],
    title: t(`${key}.title`),
    description: t(`${key}.description`),
  }));

  return (
    <section id="services" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">{t('title')}</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.key} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </CardContent>
              <CardFooter>
                 <Button variant="ghost" className="text-primary hover:text-primary p-0">
                  {t('learnMore')} <ArrowRight className="ms-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
