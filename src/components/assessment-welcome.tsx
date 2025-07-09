import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface AssessmentWelcomeProps {
  onStart: () => void;
}

export function AssessmentWelcome({ onStart }: AssessmentWelcomeProps) {
  return (
    <div className="flex animate-in fade-in duration-500">
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Social Style – Teste de Perfil</CardTitle>
          <CardDescription className="text-base pt-2">
            Descubra seu estilo de comunicação predominante para melhorar suas interações.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-muted-foreground">
            Para cada item, selecione a alternativa que melhor descreve seu comportamento habitual. Seja honesto(a) para obter o resultado mais preciso.
          </p>
          <Button size="lg" onClick={onStart}>
            Começar Teste
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
