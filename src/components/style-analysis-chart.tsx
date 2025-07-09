'use client';

import { Pie, PieChart, Cell, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { AggregatedResults } from '@/lib/types';

const chartConfig = {
  Assertive: { label: 'Assertive', color: 'hsl(var(--chart-1))' },
  Passive: { label: 'Passive', color: 'hsl(var(--chart-2))' },
  Aggressive: { label: 'Aggressive', color: 'hsl(var(--chart-3))' },
};

interface StyleAnalysisChartProps {
  results: AggregatedResults;
}

export function StyleAnalysisChart({ results }: StyleAnalysisChartProps) {
  const chartData = Object.entries(results.styleCounts).map(([name, value]) => ({
    name,
    value,
    fill: chartConfig[name as keyof typeof chartConfig]?.color || '#8884d8',
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Communication Style Breakdown</CardTitle>
        <CardDescription>Distribution of your communication styles across the scenarios.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[250px]">
          <PieChart>
            <Tooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={5}
            >
                {chartData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
