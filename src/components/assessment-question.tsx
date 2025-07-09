import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { Question } from '@/lib/types';

interface AssessmentQuestionProps {
  question: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  answer: string;
  onAnswerChange: (answer: string) => void;
  onNext: () => void;
  onPrevious: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}

export function AssessmentQuestion({
  question,
  currentQuestionIndex,
  totalQuestions,
  answer,
  onAnswerChange,
  onNext,
  onPrevious,
  onSubmit,
  isSubmitting,
}: AssessmentQuestionProps) {
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  const getSectionTitle = () => {
    if (question.assessment === 'SocialStyle') {
      return `Parte 1: Social Style`;
    }
    if (question.assessment === 'CQ') {
      return `Parte 2: Quociente de Comunicação (CQ)`;
    }
    return '';
  }

  const renderAnswerOptions = () => {
    if (question.type === 'scale') {
      return (
        <RadioGroup
          value={answer}
          onValueChange={onAnswerChange}
          className="flex justify-center space-x-2 sm:space-x-4 pt-4"
        >
          {[1, 2, 3, 4, 5].map((value) => (
            <div key={value} className="flex flex-col items-center space-y-2">
              <Label htmlFor={`${question.id}-${value}`} className="text-sm sm:text-base">{value}</Label>
              <RadioGroupItem value={String(value)} id={`${question.id}-${value}`} />
            </div>
          ))}
        </RadioGroup>
      );
    }

    if (question.type === 'sjt' && question.options) {
      return (
        <RadioGroup
          value={answer}
          onValueChange={onAnswerChange}
          className="space-y-3 pt-4"
        >
          {question.options.map((option) => (
            <div key={option.id} className="flex items-center space-x-3 p-3 border rounded-md hover:bg-muted/50 transition-colors">
              <RadioGroupItem value={option.id} id={`${question.id}-${option.id}`} />
              <Label htmlFor={`${question.id}-${option.id}`} className="font-normal cursor-pointer text-sm sm:text-base">
                {option.text}
              </Label>
            </div>
          ))}
        </RadioGroup>
      );
    }
    return null;
  };

  return (
    <div className="animate-in fade-in duration-500 w-full max-w-3xl mx-auto">
      <Card>
        <CardHeader>
           <div className="mb-4">
            <p className="text-sm font-semibold text-primary mb-1">
              {getSectionTitle()}
            </p>
             <p className="text-sm font-medium text-muted-foreground mb-2">
              {question.category} - Pergunta {currentQuestionIndex + 1} de {totalQuestions}
            </p>
            <Progress value={progress} className="w-full" />
          </div>
          <CardTitle className="font-headline text-2xl md:text-3xl leading-tight">{question.text}</CardTitle>
          {question.type === 'scale' && (
             <CardDescription className="flex justify-between text-xs sm:text-sm pt-2">
                <span>1 - Nunca / Discordo totalmente</span>
                <span>5 - Sempre / Concordo totalmente</span>
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {renderAnswerOptions()}
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={currentQuestionIndex === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Anterior
          </Button>
          {isLastQuestion ? (
            <Button onClick={onSubmit} disabled={!answer || isSubmitting} size="lg" className="bg-green-500 hover:bg-green-600">
              <Check className="mr-2 h-4 w-4" />
              Finalizar Teste
            </Button>
          ) : (
            <Button onClick={onNext} disabled={!answer}>
              Próximo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
