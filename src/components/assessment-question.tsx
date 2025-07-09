import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

interface AssessmentQuestionProps {
  questionText: string;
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
  questionText,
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

  return (
    <div className="animate-in fade-in duration-500 w-full max-w-3xl mx-auto">
      <Card>
        <CardHeader>
          <div className="mb-4">
            <p className="text-sm font-medium text-primary mb-2">Question {currentQuestionIndex + 1} of {totalQuestions}</p>
            <Progress value={progress} className="w-full" />
          </div>
          <CardTitle className="font-headline text-2xl md:text-3xl leading-tight">{questionText}</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            value={answer}
            onChange={(e) => onAnswerChange(e.target.value)}
            placeholder="Type your response here..."
            className="min-h-[150px] text-base"
            rows={6}
          />
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={currentQuestionIndex === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>
          {isLastQuestion ? (
            <Button onClick={onSubmit} disabled={!answer || isSubmitting} size="lg" className="bg-green-500 hover:bg-green-600">
              <Check className="mr-2 h-4 w-4" />
              Finish Assessment
            </Button>
          ) : (
            <Button onClick={onNext} disabled={!answer}>
              Next
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
