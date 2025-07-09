'use client';

import { PolarGrid, PolarAngleAxis, Radar, RadarChart } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { AggregatedResults } from '@/lib/types';

const chartConfig = {
  score: {
    label: 'Score',
    color: 'hsl(var(--chart-1))',
  },
};

interface QualityAnalysisChartProps {
  results: AggregatedResults;
}

export function QualityAnalysisChart({ results }: QualityAnalysisChartProps) {
  const chartData = [
    { metric: 'Clarity', score: results.averageScores.clarity },
    { metric: 'Conciseness', score: results.averageScores.conciseness },
    { metric: 'Coherence', score: results.averageScores.coherence },
    { metric: 'Correctness', score: results.averageScores.correctness },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Communication Quality Scores</CardTitle>
        <CardDescription>Your average scores across key quality metrics (out of 100).</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
          <RadarChart data={chartData}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey="metric" />
            <PolarGrid />
            <Radar
              dataKey="score"
              fill="var(--color-score)"
              fillOpacity={0.6}
              stroke="var(--color-score)"
              domain={[0, 100]}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
