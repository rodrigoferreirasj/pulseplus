import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface AssessmentWelcomeProps {
  onStart: () => void;
  totalQuestions: number;
}

export function AssessmentWelcome({ onStart, totalQuestions }: AssessmentWelcomeProps) {
  return (
    <div className="flex animate-in fade-in duration-500">
      <Card className="w-full max-w-3xl mx-auto bg-card text-card-foreground shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Teste de Perfil de Comunicação</CardTitle>
          <CardDescription className="text-base pt-2 text-card-foreground/80">
            Descubra seu estilo de comunicação e seu quociente de comunicação (CQ) para melhorar suas interações.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-card-foreground/80">
            Este teste completo de {totalQuestions} perguntas avaliará dois aspectos-chave: seu **Social Style** (como você age e reage) e seu **Quociente de Comunicação** (suas habilidades).
            <br />
            Seja honesto(a) para obter o resultado mais preciso.
          </p>
          <Button size="lg" onClick={onStart} className="bg-primary text-primary-foreground hover:bg-primary/90">
            Começar Teste
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
