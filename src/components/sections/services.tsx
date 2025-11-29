import {
  BookOpenCheck,
  UserCheck,
  ShieldCheck,
  Gavel,
  FileSignature,
  PenSquare,
  ArrowRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '../ui/button';

const services = [
  {
    icon: BookOpenCheck,
    title: 'Case Studies',
    description: 'In-depth analysis and strategic review of legal precedents and case law to support your position.',
  },
  {
    icon: UserCheck,
    title: 'Session Attendance',
    description: 'Professional representation and attendance at hearings, depositions, and mediations.',
  },
  {
    icon: ShieldCheck,
    title: 'Advocacy & Empowerment',
    description: 'Vigorous advocacy to protect your rights and empower you with legal knowledge.',
  },
  {
    icon: Gavel,
    title: 'Execution Requests',
    description: 'Efficient handling of legal procedures to enforce judgments and execute court orders.',
  },
  {
    icon: FileSignature,
    title: 'Contracts & Agreements',
    description: 'Expert drafting, review, and negotiation of all types of personal and business contracts.',
  },
  {
    icon: PenSquare,
    title: 'Legal Writing',
    description: 'Precise and persuasive legal writing for motions, briefs, and other critical documents.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Our Legal Services</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Comprehensive legal solutions designed to meet the diverse needs of our clients in the digital era.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <CardHeader className="flex flex-row items-center gap-4 pb-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </CardContent>
              <div className="p-6 pt-0">
                 <Button variant="ghost" className="text-primary hover:text-primary p-0">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
