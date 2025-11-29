import { CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

const features = [
  {
    title: 'Digital-First Approach',
    description: 'We leverage technology to provide efficient, accessible, and modern legal solutions.',
  },
  {
    title: 'Client-Centric Service',
    description: 'Your goals are our priority. We offer personalized strategies and transparent communication.',
  },
  {
    title: 'Proven Expertise',
    description: 'Our team possesses deep knowledge and a track record of success across various legal domains.',
  },
   {
    title: 'Proactive & Strategic',
    description: 'We go beyond simple representation, offering proactive advice to prevent future legal issues.',
  },
];

export function WhyUsSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">Why Choose Nizamy?</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We blend traditional legal wisdom with modern innovation to deliver unparalleled service and results.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="text-center border-t-4 border-accent shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto bg-accent/10 p-3 rounded-full w-fit">
                   <CheckCircle className="h-8 w-8 text-accent" />
                </div>
                <CardTitle className="mt-4 font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
