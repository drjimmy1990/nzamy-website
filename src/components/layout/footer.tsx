import Link from "next/link";
import { Scale, Twitter, Linkedin, Facebook } from "lucide-react";
import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('Footer');

  const quickLinks = [
    { href: "#services", label: t('quickLinks.services') },
    { href: "#about", label: t('quickLinks.about') },
    { href: "#testimonials", label: t('quickLinks.testimonials') },
  ];

  const socialLinks = [
    { href: "#", icon: Twitter, label: "Twitter" },
    { href: "#", icon: Linkedin, label: "LinkedIn" },
    { href: "#", icon: Facebook, label: "Facebook" },
  ];

  return (
    <footer id="contact" className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Scale className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-headline">Nizamy</span>
            </Link>
            <p className="text-sm">
              {t('tagline')}
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">{t('quickLinks.title')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">{t('contact.title')}</h4>
            <div className="space-y-2 text-sm">
              <p>{t('contact.address')}</p>
              <p>{t('contact.emailLabel')}: <a href="mailto:contact@nizamy.law" className="hover:text-primary">contact@nizamy.law</a></p>
              <p>{t('contact.phoneLabel')}: <a href="tel:+1234567890" className="hover:text-primary">(123) 456-7890</a></p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">{t('follow.title')}</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Link key={social.label} href={social.href} aria-label={social.label} className="text-secondary-foreground hover:text-primary transition-colors">
                  <social.icon className="h-6 w-6" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
