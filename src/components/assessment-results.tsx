import type { AggregatedResults, DimensionScore } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RotateCcw, Award, Star, TrendingUp, Meh, Frown } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface AssessmentResultsProps {
  results: AggregatedResults;
  onRestart: () => void;
}

const getInterpretationDetails = (interpretation: DimensionScore['interpretation']) => {
  switch (interpretation) {
    case 'Excelente':
      return {
        Icon: Award,
        color: 'text-green-500',
        bgColor: 'bg-green-500/10',
        progressColor: 'bg-green-500',
      };
    case 'Bom':
      return {
        Icon: Star,
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
        progressColor: 'bg-blue-500',
      };
    case 'Razoável':
      return {
        Icon: TrendingUp,
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-500/10',
        progressColor: 'bg-yellow-500',
      };
    case 'Atenção recomendada':
      return {
        Icon: Frown,
        color: 'text-red-500',
        bgColor: 'bg-red-500/10',
        progressColor: 'bg-red-500',
      };
    default:
      return {
        Icon: Meh,
        color: 'text-gray-500',
        bgColor: 'bg-gray-500/10',
        progressColor: 'bg-gray-500',
      };
  }
};

export function AssessmentResults({ results, onRestart }: AssessmentResultsProps) {
  return (
    <div className="animate-in fade-in duration-500 w-full max-w-4xl mx-auto">
      <Card className="mb-6">
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl md:text-4xl">Resultados do seu Teste</CardTitle>
          <CardDescription className="pt-2">
            Aqui está um resumo do seu Quociente de Comunicação (CQ).
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.dimensionScores.map((dim) => {
          const { Icon, color, bgColor, progressColor } = getInterpretationDetails(dim.interpretation);
          const isSJT = dim.dimension === 'Situações Comportamentais';
          const maxScore = isSJT ? 25 : 5;
          const progressValue = (dim.score / maxScore) * 100;

          return (
            <Card key={dim.dimension} className={`flex flex-col ${bgColor}`}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base font-medium font-headline">{dim.dimension}</CardTitle>
                <Icon className={`h-5 w-5 ${color}`} />
              </CardHeader>
              <CardContent className="flex flex-col justify-between flex-grow">
                <div>
                  <div className={`text-2xl font-bold ${color}`}>{dim.score}
                    <span className="text-sm font-normal text-muted-foreground"> / {maxScore}</span>
                  </div>
                  <p className={`text-xs font-semibold ${color}`}>{dim.interpretation}</p>
                </div>
                <div className="mt-4">
                   <Progress value={progressValue} className="h-2 [&>*]:bg-transparent" style={{ background: `linear-gradient(to right, hsl(var(--primary)) ${progressValue}%, hsl(var(--muted)) ${progressValue}%)` }} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="text-center mt-8">
        <Button variant="outline" onClick={onRestart}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Refazer Teste
        </Button>
      </div>
    </div>
  );
}
