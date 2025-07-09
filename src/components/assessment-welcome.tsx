import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

interface AssessmentWelcomeProps {
  onStart: () => void;
}

export function AssessmentWelcome({ onStart }: AssessmentWelcomeProps) {
  return (
    <div className="flex animate-in fade-in duration-500">
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Welcome to Your Communication Assessment</CardTitle>
          <CardDescription className="text-base pt-2">
            Discover your communication style and get AI-powered feedback to help you grow.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <p className="mb-6 text-muted-foreground">
            You'll be presented with a series of common scenarios. Please respond as you naturally would. Your answers will be analyzed for both style and quality to provide personalized insights.
          </p>
          <Button size="lg" onClick={onStart}>
            Start Assessment
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
