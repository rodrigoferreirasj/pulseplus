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
          <CardTitle className="font-headline text-3xl md:text-4xl">Teste de Quociente de Comunicação (CQ)</CardTitle>
          <CardDescription className="text-base pt-2">
            Descubra seus pontos fortes e áreas para desenvolvimento na sua comunicação.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-muted-foreground">
            Para cada afirmativa, marque a resposta que melhor descreve seu comportamento. Seja honesto(a) para obter o resultado mais preciso.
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
