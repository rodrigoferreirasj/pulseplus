'use client';

import { useState, useEffect } from 'react';
import { AssessmentQuestion } from '@/components/assessment-question';
import { AssessmentResults } from '@/components/assessment-results';
import { AssessmentShell } from '@/components/assessment-shell';
import { AssessmentWelcome } from '@/components/assessment-welcome';
import { getAssessmentResults } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ALL_QUESTIONS } from '@/lib/constants';
import type { Question, CombinedResults } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

type AssessmentState = 'not-started' | 'in-progress' | 'submitting' | 'results-ready';

// Function to shuffle an array
const shuffleArray = (array: Question[]): Question[] => {
  let currentIndex = array.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
};


export default function Home() {
  const [assessmentState, setAssessmentState] = useState<AssessmentState>('not-started');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<CombinedResults | null>(null);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Shuffle questions only once when the component mounts
    setShuffledQuestions(shuffleArray([...ALL_QUESTIONS]));
  }, []);

  const handleStart = () => {
    setAssessmentState('in-progress');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResults(null);
    // Re-shuffle questions every time the test starts for variety
    setShuffledQuestions(shuffleArray([...ALL_QUESTIONS]));
  };

  const handleNext = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleAnswerChange = (answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [shuffledQuestions[currentQuestionIndex].id]: answer,
    }));

    // Auto-advance after a short delay for feedback
    setTimeout(() => {
        if (currentQuestionIndex < shuffledQuestions.length - 1) {
            handleNext();
        } else {
            // If it's the last question, we don't auto-submit,
            // the user must click the "Finalizar" button.
        }
    }, 300);
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== shuffledQuestions.length) {
      toast({
        variant: 'destructive',
        title: 'Questionário Incompleto',
        description: `Por favor, responda todas as ${shuffledQuestions.length} perguntas antes de finalizar.`,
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
    if (assessmentState !== 'not-started' && shuffledQuestions.length === 0) {
        return null; // Don't render anything until questions are shuffled
    }

    const currentQuestion = shuffledQuestions[currentQuestionIndex];

    switch (assessmentState) {
      case 'not-started':
        return <AssessmentWelcome onStart={handleStart} totalQuestions={ALL_QUESTIONS.length} />;
      case 'in-progress':
        return (
          <AssessmentQuestion
            question={currentQuestion}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={shuffledQuestions.length}
            answer={answers[currentQuestion.id] || ''}
            onAnswerChange={handleAnswerChange}
            onPrevious={handlePrevious}
            onSubmit={handleSubmit}
            isSubmitting={false}
          />
        );
      case 'submitting':
        return (
          <Card className="w-full max-w-md mx-auto bg-card text-card-foreground">
            <CardContent className="p-8 flex flex-col items-center justify-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="text-lg font-semibold">Analisando seus resultados...</p>
                <p className="text-sm text-center">Isso levará apenas um momento.</p>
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
