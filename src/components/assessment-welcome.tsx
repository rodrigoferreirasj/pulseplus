import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface AssessmentWelcomeProps {
  onStart: () => void;
}

export function AssessmentWelcome({ onStart }: AssessmentWelcomeProps) {
  return (
    <div className="flex animate-in fade-in duration-500">
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Teste de Perfil de Comunicação</CardTitle>
          <CardDescription className="text-base pt-2">
            Descubra seu estilo de comunicação e seu quociente de comunicação (CQ) para melhorar suas interações.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-muted-foreground">
            Este teste completo de 60 perguntas avaliará dois aspectos-chave: seu **Social Style** (como você age e reage) e seu **Quociente de Comunicação** (suas habilidades).
            <br />
            Seja honesto(a) para obter o resultado mais preciso.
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
