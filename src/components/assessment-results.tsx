import type { AggregatedResults } from '@/lib/types';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { QualityAnalysisChart } from './quality-analysis-chart';
import { StyleAnalysisChart } from './style-analysis-chart';
import { Lightbulb, RotateCcw } from 'lucide-react';

interface AssessmentResultsProps {
  results: AggregatedResults;
  onRestart: () => void;
}

export function AssessmentResults({ results, onRestart }: AssessmentResultsProps) {
  const getBadgeVariant = (style: string) => {
    switch (style) {
      case 'Assertive':
        return 'default';
      case 'Aggressive':
        return 'destructive';
      case 'Passive':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  return (
    <div className="animate-in fade-in duration-500 w-full max-w-4xl mx-auto">
      <Card className="mb-6">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Your Assessment Results</CardTitle>
          <CardDescription className="pt-2">
            Here's a summary of your communication style and quality, with personalized feedback.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
            <div className="text-center">
                <p className="text-muted-foreground">Overall Quality Score</p>
                <p className="text-5xl font-bold text-primary">{results.averageScores.overall.toFixed(0)}</p>
            </div>
            <div className="text-center">
                <p className="text-muted-foreground">Dominant Communication Style</p>
                <Badge variant={getBadgeVariant(results.dominantStyle)} className="text-2xl font-bold mt-1 px-4 py-2">{results.dominantStyle}</Badge>
            </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="summary">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="summary">Summary & Feedback</TabsTrigger>
          <TabsTrigger value="style">Style Details</TabsTrigger>
          <TabsTrigger value="quality">Quality Details</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="mt-4">
          <div className="grid md:grid-cols-2 gap-6">
            <StyleAnalysisChart results={results} />
            <QualityAnalysisChart results={results} />
          </div>
          <Card className="mt-6">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <Lightbulb className="h-6 w-6 text-accent" />
                    <CardTitle className="font-headline">Personalized Feedback</CardTitle>
                </div>
              <CardDescription>Key areas and suggestions for improvement based on your responses.</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {results.individualResults.map((result, index) => (
                  <AccordionItem value={`item-${index}`} key={result.questionId}>
                    <AccordionTrigger>Question {index + 1}: {result.styleAnalysis.communicationStyle} Style</AccordionTrigger>
                    <AccordionContent className="space-y-4">
                        <p><strong>Your Answer:</strong> "{result.answer}"</p>
                        <div>
                            <h4 className="font-semibold">Style Reasoning:</h4>
                            <p className="text-muted-foreground">{result.styleAnalysis.reasoning}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold">Quality Feedback:</h4>
                            <p className="text-muted-foreground">{result.qualityAnalysis.areasForImprovement}</p>
                        </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="style" className="mt-4">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Detailed Style Analysis</CardTitle>
                    <CardDescription>A question-by-question breakdown of your communication style.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {results.individualResults.map((result, index) => (
                        <div key={result.questionId} className="p-4 border rounded-lg">
                            <p className="font-semibold text-muted-foreground">Q{index+1}: {result.questionText}</p>
                            <p className="italic my-2">Your Answer: "{result.answer}"</p>
                            <div className="flex items-center gap-2">
                                <Badge variant={getBadgeVariant(result.styleAnalysis.communicationStyle)}>{result.styleAnalysis.communicationStyle}</Badge>
                                <p className="text-sm">{result.styleAnalysis.reasoning}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="quality" className="mt-4">
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Detailed Quality Analysis</CardTitle>
                    <CardDescription>Specific quality scores and improvement areas for each answer.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {results.individualResults.map((result, index) => (
                        <div key={result.questionId} className="p-4 border rounded-lg">
                            <p className="font-semibold text-muted-foreground">Q{index+1}: {result.questionText}</p>
                             <div className="grid grid-cols-2 md:grid-cols-5 gap-2 my-2 text-center">
                                <div className="p-2 bg-muted rounded-md">
                                    <p className="text-sm font-semibold">Overall</p>
                                    <p className="text-lg font-bold text-primary">{result.qualityAnalysis.overallScore}</p>
                                </div>
                                <div className="p-2 bg-muted rounded-md">
                                    <p className="text-sm font-semibold">Clarity</p>
                                    <p className="text-lg font-bold">{result.qualityAnalysis.clarity}</p>
                                </div>
                                <div className="p-2 bg-muted rounded-md">
                                    <p className="text-sm font-semibold">Conciseness</p>
                                    <p className="text-lg font-bold">{result.qualityAnalysis.conciseness}</p>
                                </div>
                                <div className="p-2 bg-muted rounded-md">
                                    <p className="text-sm font-semibold">Coherence</p>
                                    <p className="text-lg font-bold">{result.qualityAnalysis.coherence}</p>
                                </div>
                                <div className="p-2 bg-muted rounded-md">
                                    <p className="text-sm font-semibold">Correctness</p>
                                    <p className="text-lg font-bold">{result.qualityAnalysis.correctness}</p>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-sm">Areas for Improvement:</h4>
                                <p className="text-sm text-muted-foreground">{result.qualityAnalysis.areasForImprovement}</p>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
      <div className="text-center mt-8">
        <Button variant="outline" onClick={onRestart}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Take Assessment Again
        </Button>
      </div>
    </div>
  );
}
