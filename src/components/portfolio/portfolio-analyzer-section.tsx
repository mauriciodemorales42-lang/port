'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { handlePortfolioAnalysis } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import type { AnalyzePortfolioOutput } from '@/ai/flows/ai-powered-portfolio-analyzer';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  portfolioDescription: z.string().min(20, {
    message: 'A descrição do portfólio deve ter pelo menos 20 caracteres.',
  }),
  targetAudience: z.string().min(10, {
    message: 'O público-alvo deve ter pelo menos 10 caracteres.',
  }),
});

export function PortfolioAnalyzerSection() {
  const [result, setResult] = useState<AnalyzePortfolioOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      portfolioDescription: '',
      targetAudience: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    const response = await handlePortfolioAnalysis(values);
    setIsLoading(false);

    if (response.success) {
      setResult(response.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Erro na Análise',
        description: response.error,
      });
    }
  }

  return (
    <section className="py-12 md:py-20">
      <Card className="bg-card/70 backdrop-blur-sm border-border">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Wand2 className="h-8 w-8 text-primary" />
            <div>
              <CardTitle className="text-2xl">Analisador de Portfólio com IA</CardTitle>
              <CardDescription>Descubra os pontos fortes para cada público.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="portfolioDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Descrição do Portfólio</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Ex: Portfólio focado em e-commerce de moda, com cases de aumento de 300% em vendas..."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="targetAudience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Público-Alvo</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Ex: Donos de pequenas empresas de serviço local que querem mais clientes."
                          className="min-h-[120px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                Analisar Portfólio
              </Button>
            </form>
          </Form>

          {isLoading && (
            <div className="mt-8 text-center">
              <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
              <p className="mt-2 text-muted-foreground">Analisando... Isso pode levar alguns segundos.</p>
            </div>
          )}

          {result && (
            <div className="mt-8 space-y-6 rounded-lg border border-border bg-background/50 p-6">
              <h4 className="text-xl font-semibold text-primary">Resultados da Análise</h4>
              <div className="space-y-4">
                <div>
                  <h5 className="font-semibold mb-2">Peças mais Impactantes:</h5>
                  <p className="text-muted-foreground whitespace-pre-wrap">{result.impressivePieces}</p>
                </div>
                <div>
                  <h5 className="font-semibold mb-2">Sugestões de Customização:</h5>
                  <p className="text-muted-foreground whitespace-pre-wrap">{result.customizationSuggestions}</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
