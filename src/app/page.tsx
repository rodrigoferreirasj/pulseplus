'use client';

import { useState, useEffect } from 'react';
import { AssessmentQuestion } from '@/components/assessment-question';
import { AssessmentResults } from '@/components/assessment-results';
import { AssessmentShell } from '@/components/assessment-shell';
import { AssessmentWelcome } from '@/components/assessment-welcome';
import { getAssessmentResults } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ASSESSMENT_QUESTIONS } from '@/lib/constants';
import type { CombinedResults } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

type AssessmentState = 'not-started' | 'in-progress' | 'submitting' | 'results-ready';

export default function Home() {
  const [assessmentState, setAssessmentState] = useState<AssessmentState>('not-started');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<CombinedResults | null>(null);
  const { toast } = useToast();

  const handleStart = () => {
    setAssessmentState('in-progress');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResults(null);
  };

  const handleNext = () => {
    if (currentQuestionIndex < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleAnswerChange = (answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [ASSESSMENT_QUESTIONS[currentQuestionIndex].id]: answer,
    }));

    // Auto-advance after a short delay for feedback
    setTimeout(() => {
      handleNext();
    }, 300);
  };
  
  const handleSJTAnswerChange = (answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [ASSESSMENT_QUESTIONS[currentQuestionIndex].id]: answer,
    }));
  };


  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== ASSESSMENT_QUESTIONS.length) {
      toast({
        variant: 'destructive',
        title: 'Questionário Incompleto',
        description: 'Por favor, responda todas as perguntas antes de finalizar.',
      });
      return;
    }

    setAssessmentState('submitting');
    const assessmentData = await getAssessmentResults(answers);

    if ('error' in assessmentData) {
      toast({
        variant: 'destructive',
        title: 'Falha na Análise',
        description: assessmentData.error,
      });
      setAssessmentState('in-progress');
    } else {
      setResults(assessmentData);
      setAssessmentState('results-ready');
    }
  };

  const renderContent = () => {
    const currentQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex];

    switch (assessmentState) {
      case 'not-started':
        return <AssessmentWelcome onStart={handleStart} />;
      case 'in-progress':
        return (
          <AssessmentQuestion
            question={currentQuestion}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={ASSESSMENT_QUESTIONS.length}
            answer={answers[currentQuestion.id] || ''}
            onAnswerChange={handleAnswerChange}
            onSJTAnswerChange={handleSJTAnswerChange}
            onNext={handleNext}
            onPrevious={handlePrevious}
            onSubmit={handleSubmit}
            isSubmitting={false}
          />
        );
      case 'submitting':
        return (
          <Card className="w-full max-w-md mx-auto">
            <CardContent className="p-8 flex flex-col items-center justify-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg font-semibold text-muted-foreground">Analisando seus resultados...</p>
                <p className="text-sm text-center text-muted-foreground">Isso levará apenas um momento.</p>
            </CardContent>
          </Card>
        );
      case 'results-ready':
        return results ? (
          <AssessmentResults results={results} onRestart={handleStart} />
        ) : null;
      default:
        return null;
    }
  };

  return <AssessmentShell>{renderContent()}</AssessmentShell>;
}
