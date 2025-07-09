import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { Question } from '@/lib/types';
import { cn } from '@/lib/utils';

interface AssessmentQuestionProps {
  question: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  answer: string;
  onAnswerChange: (answer: string) => void;
  onSJTAnswerChange: (answer: string) => void;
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
  onSJTAnswerChange,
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
        <div className="flex justify-center items-center space-x-2 sm:space-x-4 pt-8 pb-4">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              onClick={() => onAnswerChange(String(value))}
              className={cn(
                "h-16 w-16 sm:h-20 sm:w-20 rounded-full flex items-center justify-center text-2xl sm:text-3xl font-bold transition-all duration-200 ease-in-out transform",
                "shadow-[5px_5px_10px_#bcbecb,-5px_-5px_10px_#ffffff]",
                "hover:shadow-[2px_2px_5px_#bcbecb,-2px_-2px_5px_#ffffff] hover:scale-95",
                answer === String(value) 
                  ? "bg-primary text-primary-foreground shadow-[inset_5px_5px_10px_#5d8ecb,inset_-5px_-5px_10px_#91deff] scale-95"
                  : "bg-background text-foreground"
              )}
            >
              {value}
            </button>
          ))}
        </div>
      );
    }

    if (question.type === 'sjt' && question.options) {
      return (
        <RadioGroup
          value={answer}
          onValueChange={onSJTAnswerChange}
          className="space-y-3 pt-4"
        >
          {question.options.map((option) => (
            <div key={option.id} className="flex items-center space-x-3 p-3 border rounded-md hover:bg-muted/50 transition-colors neumorphism-flat-hover cursor-pointer">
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

  const showNextButton = question.type === 'sjt' && !isLastQuestion;

  return (
    <div className="animate-in fade-in duration-500 w-full max-w-3xl mx-auto">
      <Card className="bg-background shadow-[8px_8px_16px_#d1d9e6,-8px_-8px_16px_#ffffff]">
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
          <CardTitle className="font-headline text-2xl md:text-3xl leading-tight text-center min-h-[100px] flex items-center justify-center">{question.text}</CardTitle>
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
            showNextButton && (
              <Button onClick={onNext} disabled={!answer}>
                Próximo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
