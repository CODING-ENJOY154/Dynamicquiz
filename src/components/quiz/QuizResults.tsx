"use client";

import type { QuizResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle, BarChart, PieChartIcon, Clock } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { Bar, BarChart as RechartsBarChart, Pie, PieChart as RechartsPieChart, XAxis, YAxis } from 'recharts';

interface QuizResultsProps {
  result: QuizResult;
  onPlayAgain: () => void;
}

const pieChartConfig = {
    correct: { label: 'Correct', color: 'hsl(var(--chart-2))' },
    incorrect: { label: 'Incorrect', color: 'hsl(var(--destructive))' },
};

const barChartConfig = {
    time: { label: 'Time (s)', color: 'hsl(var(--chart-1))' },
};

export default function QuizResults({ result, onPlayAgain }: QuizResultsProps) {
  const { score, totalCorrect, totalIncorrect, totalTime, userAnswers } = result;

  const pieChartData = [
    { name: 'correct', value: totalCorrect, fill: 'var(--color-correct)' },
    { name: 'incorrect', value: totalIncorrect, fill: 'var(--color-incorrect)' },
  ];

  const barChartData = userAnswers.map((answer, index) => ({
    question: `Q${index + 1}`,
    time: answer.timeTaken,
  }));

  return (
    <div className="space-y-8 animate-in fade-in-50">
      <Card className="text-center shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
          <CardDescription>Here's how you performed.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-6xl font-bold text-primary mb-2">{Math.round(score)}%</p>
          <p className="text-muted-foreground">Your final score</p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-4 text-center">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Correct</CardTitle>
                <CheckCircle className="w-4 h-4 text-green-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{totalCorrect}</div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Incorrect</CardTitle>
                <XCircle className="w-4 h-4 text-red-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{totalIncorrect}</div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">Total Time</CardTitle>
                <Clock className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{totalTime}s</div>
            </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><PieChartIcon />Answer Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={pieChartConfig} className="mx-auto aspect-square h-[250px]">
              <RechartsPieChart>
                 <ChartTooltip content={<ChartTooltipContent hideLabel />} />
                <Pie data={pieChartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={80} />
                <ChartLegend content={<ChartLegendContent nameKey="name" />} />
              </RechartsPieChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChart />Time Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={barChartConfig} className="h-[250px] w-full">
              <RechartsBarChart data={barChartData} accessibilityLayer>
                <XAxis dataKey="question" tickLine={false} tickMargin={10} axisLine={false} stroke="hsl(var(--foreground))" fontSize={12}/>
                <YAxis stroke="hsl(var(--foreground))" fontSize={12}/>
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Bar dataKey="time" fill="var(--color-time)" radius={4} />
              </RechartsBarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="text-center">
        <Button onClick={onPlayAgain} size="lg">Play Again</Button>
      </div>
    </div>
  );
}
