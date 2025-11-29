"use client";

import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

const contacts = [
  { name: 'General Inquiries', number: '923001234567' },
  { name: 'Support', number: '923007654321' },
];

export function WhatsAppFAB() {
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
            aria-label="Open WhatsApp contacts"
          >
            <MessageCircle className="h-8 w-8" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-60" side="top" align="end">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="font-medium leading-none font-headline">Contact Us</h4>
              <p className="text-sm text-muted-foreground">
                Click to chat on WhatsApp.
              </p>
            </div>
            <div className="grid gap-2">
              {contacts.map((contact) => (
                <Button
                  key={contact.name}
                  variant="outline"
                  className="w-full justify-start gap-2"
                  onClick={() => openWhatsApp(contact.number)}
                >
                  <Phone className="h-4 w-4" />
                  {contact.name}
                </Button>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
