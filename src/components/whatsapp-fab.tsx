"use client";

import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useTranslations } from 'next-intl';

const contacts = [
  { nameKey: 'generalInquiries', number: '923001234567' },
  { nameKey: 'support', number: '923007654321' },
];

export function WhatsAppFAB() {
  const t = useTranslations('WhatsAppFAB');

  const openWhatsApp = (number: string) => {
    window.open(`https://wa.me/${number}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            className="h-14 w-14 rounded-full bg-[#25D366] text-white hover:bg-[#128C7E] shadow-lg transition-transform duration-300 hover:scale-110"
            aria-label={t('ariaLabel')}
          >
            <MessageCircle className="h-8 w-8" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-60" side="top" align="end">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="font-medium leading-none font-headline">{t('title')}</h4>
              <p className="text-sm text-muted-foreground">
                {t('description')}
              </p>
            </div>
            <div className="grid gap-2">
              {contacts.map((contact) => (
                <Button
                  key={contact.nameKey}
                  variant="outline"
                  className="w-full justify-start gap-2"
                  onClick={() => openWhatsApp(contact.number)}
                >
                  <Phone className="h-4 w-4" />
                  {t(contact.nameKey)}
                </Button>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
