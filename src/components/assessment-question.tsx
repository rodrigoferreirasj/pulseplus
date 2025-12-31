import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { Question } from '@/lib/types';
import { cn } from '@/lib/utils';

interface AssessmentQuestionProps {
  question: Question;
  currentQuestionIndex: number;
  totalQuestions: number;
  answer: string;
  onAnswerChange: (answer: string) => void;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  isFirstQuestion: boolean;
}

const shuffleOptions = (options: { id: string; text: string }[]) => {
  // Create a copy to avoid mutating the original array
  const array = [...options];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export function AssessmentQuestion({
  question,
  currentQuestionIndex,
  totalQuestions,
  answer,
  onAnswerChange,
  onPrevious,
  onNext,
  onSubmit,
  isSubmitting,
  isFirstQuestion,
}: AssessmentQuestionProps) {
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  // Shuffle options only once per question render
  const shuffledOptions = useMemo(() => {
    if (question.type === 'sjt' && question.options) {
      return shuffleOptions(question.options);
    }
    return [];
  }, [question]);

  const renderAnswerOptions = () => {
    if (question.type === 'scale') {
      return (
        <div className="flex justify-center items-center space-x-2 sm:space-x-4 pt-4 pb-4">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              key={value}
              onClick={() => onAnswerChange(String(value))}
              className={cn(
                "h-16 w-16 sm:h-20 sm:w-20 rounded-full flex items-center justify-center text-2xl sm:text-3xl font-bold transition-all duration-200 ease-in-out transform border-2",
                answer === String(value)
                  ? "bg-primary text-primary-foreground border-primary scale-95"
                  : "bg-card text-card-foreground border-border hover:bg-muted hover:border-primary"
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
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
          {shuffledOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => onAnswerChange(option.id)}
              className={cn(
                "p-4 rounded-lg text-left transition-all duration-200 ease-in-out border-2 h-full",
                 answer === option.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-card-foreground border-border hover:bg-muted hover:border-primary"
              )}
            >
                {option.text}
            </button>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="animate-in fade-in duration-500 w-full max-w-3xl mx-auto">
      <Card className="bg-card text-card-foreground shadow-2xl">
        <CardHeader>
           <div className="mb-4">
             <p className="text-sm font-medium text-muted-foreground mb-2 text-center">
              Pergunta {currentQuestionIndex + 1} de {totalQuestions}
            </p>
            <Progress value={progress} className="w-full h-2" />
          </div>
          <CardTitle className="font-headline text-2xl md:text-3xl leading-tight text-center min-h-[100px] flex items-center justify-center">{question.text}</CardTitle>
          {question.example && (
             <CardDescription className="text-center text-sm pt-2 italic text-yellow-400/90">
                "{question.example}"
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
            disabled={isFirstQuestion}
            className="text-primary border-primary/50 hover:bg-primary/10 hover:text-primary"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Anterior
          </Button>
          
          {!isLastQuestion && (
            <Button onClick={onNext} disabled={!answer}>
              Próxima
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}

          {isLastQuestion && (
            <Button onClick={onSubmit} disabled={!answer || isSubmitting} size="lg" className="bg-green-500 hover:bg-green-600">
              <Check className="mr-2 h-4 w-4" />
              Finalizar Teste
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
