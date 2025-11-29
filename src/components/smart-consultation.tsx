'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getConsultation } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Loader2, Sparkles } from 'lucide-react';
import { type SmartConsultationOutput } from '@/ai/flows/smart-consultation-routing';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { useTranslations } from 'next-intl';

const formSchema = z.object({
  query: z.string().min(10, {
    message: 'Please describe your legal issue in at least 10 characters.',
  }),
});

export function SmartConsultation() {
  const t = useTranslations('SmartConsultation');
  const [isOpen, setIsOpen] = useState(false);
  const [result, setResult] = useState<SmartConsultationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      query: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    setError(null);
    const response = await getConsultation(values);
    if (response.success && response.data) {
      setResult(response.data);
    } else {
      setError(response.error || t('unexpectedError'));
    }
    setIsLoading(false);
  }

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      form.reset();
      setResult(null);
      setError(null);
      setIsLoading(false);
    }
    setIsOpen(open);
  };

  const f = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(z.object({
      query: z.string().min(10, {
        message: t('queryMinLength'),
      }),
    })),
    defaultValues: {
      query: '',
    },
  });

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform duration-300 hover:scale-105">{t('buttonTitle')}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] md:max-w-[600px] bg-background">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-headline">
            <Sparkles className="h-6 w-6 text-accent" />
            {t('dialogTitle')}
          </DialogTitle>
          <DialogDescription>
            {t('dialogDescription')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Form {...f}>
            <form onSubmit={f.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={f.control}
                name="query"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('formLabel')}</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('formPlaceholder')}
                        className="resize-none"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {t('analyzingButton')}
                  </>
                ) : (
                  t('getGuidanceButton')
                )}
              </Button>
            </form>
          </Form>

          {result && (
            <Card className="mt-4 animate-in fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  <Bot className="h-6 w-6" />
                  {t('aiRecommendation')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold">{t('recommendedRoute')}:</h4>
                  <p className="text-accent text-lg font-bold">{result.route}</p>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold">{t('reasoning')}:</h4>
                  <p className="text-sm text-muted-foreground">{result.reasoning}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {error && (
            <div className="mt-4 text-center text-sm text-destructive">{error}</div>
          )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">{t('closeButton')}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
