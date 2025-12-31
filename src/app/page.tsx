
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { EmblaCarouselType } from 'embla-carousel-react';
import { AssessmentQuestion } from '@/components/assessment-question';
import { AssessmentResults } from '@/components/assessment-results';
import { AssessmentShell } from '@/components/assessment-shell';
import { AssessmentWelcome } from '@/components/assessment-welcome';
import { UserInfoForm } from '@/components/user-info-form';
import { getAssessmentResults } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { ALL_QUESTIONS } from '@/lib/constants';
import type { Question, CombinedResults, UserInfo } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel"

type AssessmentState = 'not-started' | 'collecting-info' | 'in-progress' | 'submitting' | 'results-ready';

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
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const { toast } = useToast();
  const [api, setApi] = useState<EmblaCarouselType | undefined>();

  useEffect(() => {
    // Shuffle questions only once on the client-side to avoid hydration errors
    setShuffledQuestions(shuffleArray([...ALL_QUESTIONS]));
  }, []);

  useEffect(() => {
    if (!api) return;
    
    const onSelect = () => {
      setCurrentQuestionIndex(api.selectedScrollSnap());
    };
    
    api.on('select', onSelect);
    
    return () => {
      api.off('select', onSelect);
    };
  }, [api]);


  const handleStart = () => {
    setAssessmentState('collecting-info');
  };

  const handleUserInfoSubmit = (data: UserInfo) => {
    setUserInfo(data);
    setAssessmentState('in-progress');
    setAnswers({});
    const newShuffledQuestions = shuffleArray([...ALL_QUESTIONS]);
    setShuffledQuestions(newShuffledQuestions);
    setTimeout(() => {
        setCurrentQuestionIndex(0);
        api?.scrollTo(0, true);
    }, 0);
  };
  
  const handleRestart = () => {
    setAssessmentState('not-started');
    setAnswers({});
    setResults(null);
    setUserInfo(null);
  }


  const handleNext = useCallback(() => {
    if (api) {
        // Prevent advancing if current question is unanswered
        const currentQuestionId = shuffledQuestions[currentQuestionIndex]?.id;
        if (!answers[currentQuestionId]) {
             toast({
                variant: 'destructive',
                title: 'Resposta Pendente',
                description: 'Por favor, selecione uma resposta para continuar.',
            });
            return;
        }
        api.scrollNext();
    }
  }, [api, answers, currentQuestionIndex, shuffledQuestions, toast]);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));

    // Only auto-advance if the question is not the last one
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
        setTimeout(() => {
            if (api) {
                const currentQuestion = shuffledQuestions[currentQuestionIndex];
                if (currentQuestion.type === 'scale' || currentQuestion.type === 'sjt') {
                    api.scrollNext();
                }
            }
        }, 300);
    }
  };

  const handlePrevious = useCallback(() => {
    if(api) {
        api.scrollPrev();
    }
  }, [api]);

  const handleSubmit = async () => {
    if (!userInfo) {
        toast({
            variant: 'destructive',
            title: 'Erro de Informação',
            description: 'Não foi possível encontrar os dados do usuário. Por favor, reinicie o teste.',
        });
        setAssessmentState('collecting-info');
        return;
    }

    if (Object.keys(answers).length !== shuffledQuestions.length) {
      toast({
        variant: 'destructive',
        title: 'Questionário Incompleto',
        description: `Por favor, responda todas as ${shuffledQuestions.length} perguntas antes de finalizar.`,
      });
      return;
    }

    setAssessmentState('submitting');
    const assessmentData = await getAssessmentResults(answers, userInfo);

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
    switch (assessmentState) {
        case 'not-started':
            return <AssessmentWelcome onStart={handleStart} totalQuestions={ALL_QUESTIONS.length} />;
        
        case 'collecting-info':
            return <UserInfoForm onSubmit={handleUserInfoSubmit} />;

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
             return results && userInfo ? (
                <AssessmentResults results={results} userInfo={userInfo} onRestart={handleRestart} />
            ) : null;
        
        case 'in-progress':
            if (shuffledQuestions.length === 0) {
                return (
                    <Card className="w-full max-w-md mx-auto bg-card text-card-foreground">
                        <CardContent className="p-8 flex flex-col items-center justify-center gap-4">
                            <Loader2 className="h-12 w-12 animate-spin text-primary" />
                            <p className="text-lg font-semibold">Preparando o questionário...</p>
                        </CardContent>
                    </Card>
                );
            }
            return (
                <Carousel setApi={setApi} opts={{ watchDrag: false, draggable: false }}>
                <CarouselContent>
                    {shuffledQuestions.map((question, index) => (
                    <CarouselItem key={question.id}>
                        <AssessmentQuestion
                        question={question}
                        currentQuestionIndex={index}
                        totalQuestions={shuffledQuestions.length}
                        answer={answers[question.id] || ''}
                        onAnswerChange={(answer) => handleAnswerChange(question.id, answer)}
                        onPrevious={handlePrevious}
                        onNext={handleNext}
                        onSubmit={handleSubmit}
                        isSubmitting={false}
                        isFirstQuestion={index === 0}
                        />
                    </CarouselItem>
                    ))}
                </CarouselContent>
                </Carousel>
            );

        default:
            return null;
    }
  };

  return <AssessmentShell>{renderContent()}</AssessmentShell>;
}
