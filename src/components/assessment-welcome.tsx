import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Star } from 'lucide-react';

interface AssessmentWelcomeProps {
  onStart: () => void;
  totalQuestions: number;
}

export function AssessmentWelcome({ onStart, totalQuestions }: AssessmentWelcomeProps) {
  return (
    <div className="flex animate-in fade-in duration-500">
      <Card className="w-full max-w-4xl mx-auto bg-card text-card-foreground shadow-2xl">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Bem-vindo ao Teste de Perfil de Comunicação</CardTitle>
          <CardDescription className="text-base pt-2 text-card-foreground/80 max-w-2xl mx-auto">
            Descubra seu estilo e quociente de comunicação (CQ) para aprimorar suas interações profissionais e pessoais.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-6 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-headline text-xl text-primary mb-3">Como Responder (Escala de 1 a 5)</h3>
                <p className="mb-4 text-card-foreground/80">Para a maioria das perguntas, você usará uma escala numérica. Seja o mais honesto possível sobre seu comportamento habitual.</p>
                <ul className="space-y-3">
                    <li className="flex items-start gap-3"><strong className="h-6 w-6 flex-shrink-0 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">1</strong> <span><strong className="text-primary">Nunca / Raro:</strong> Este comportamento não me descreve.</span></li>
                    <li className="flex items-start gap-3"><strong className="h-6 w-6 flex-shrink-0 rounded-full bg-primary/40 text-primary flex items-center justify-center font-bold">2</strong> <span><strong className="text-primary">Pouco Frequente:</strong> Acontece, mas não é comum.</span></li>
                    <li className="flex items-start gap-3"><strong className="h-6 w-6 flex-shrink-0 rounded-full bg-primary/60 text-primary flex items-center justify-center font-bold">3</strong> <span><strong className="text-primary">Às Vezes:</strong> Me comporto assim em metade das vezes.</span></li>
                    <li className="flex items-start gap-3"><strong className="h-6 w-6 flex-shrink-0 rounded-full bg-primary/80 text-primary flex items-center justify-center font-bold">4</strong> <span><strong className="text-primary">Frequente:</strong> É um comportamento comum para mim.</span></li>
                    <li className="flex items-start gap-3"><strong className="h-6 w-6 flex-shrink-0 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">5</strong> <span><strong className="text-primary">Sempre / Quase Sempre:</strong> Este comportamento me descreve perfeitamente.</span></li>
                </ul>
            </div>
            <div className="bg-muted/50 p-6 rounded-lg">
                <h3 className="font-headline text-xl text-primary mb-3">Situações Práticas</h3>
                <p className="text-card-foreground/80">Algumas perguntas apresentarão um cenário e quatro opções de resposta. Escolha a que **mais se aproxima** da sua reação instintiva, mesmo que nenhuma seja perfeita.</p>
                <div className="mt-6 border-t border-border pt-6">
                    <p className="text-lg font-semibold mb-2">Pronto para começar?</p>
                    <p className="text-card-foreground/80">
                        O teste contém {totalQuestions} perguntas e levará cerca de 10-15 minutos. Não há respostas certas ou erradas. O objetivo é o autoconhecimento.
                    </p>
                </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="text-center justify-center pt-6">
            <Button size="lg" onClick={onStart} className="bg-primary text-primary-foreground hover:bg-primary/90">
                Começar Teste
                <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
