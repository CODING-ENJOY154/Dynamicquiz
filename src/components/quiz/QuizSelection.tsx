"use client";

import { useState } from 'react';
import type { QuizSettings } from '@/lib/types';
import { quizQuestions } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { PlayCircle } from 'lucide-react';

interface QuizSelectionProps {
  onStartQuiz: (settings: QuizSettings) => void;
}

const categories = [...new Set(quizQuestions.map(q => q.category))];
const difficulties = ['easy', 'medium', 'hard'];

export default function QuizSelection({ onStartQuiz }: QuizSelectionProps) {
  const [category, setCategory] = useState(categories[0]);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const questionsForSelection = quizQuestions.filter(q => q.category === category && q.difficulty === difficulty);
    if (questionsForSelection.length > 0) {
      onStartQuiz({
        category,
        difficulty,
        totalQuestions: questionsForSelection.length,
      });
    } else {
        alert('No questions available for this selection. Please try another combination.');
    }
  };

  return (
    <Card className="w-full shadow-lg animate-in fade-in-50">
      <CardHeader>
        <CardTitle className="text-2xl">Customize Your Quiz</CardTitle>
        <CardDescription>Select a category and difficulty to begin.</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category" className="w-full">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="difficulty">Difficulty</Label>
            <Select value={difficulty} onValueChange={(value) => setDifficulty(value as 'easy' | 'medium' | 'hard')}>
              <SelectTrigger id="difficulty" className="w-full">
                <SelectValue placeholder="Select a difficulty" />
              </SelectTrigger>
              <SelectContent>
                {difficulties.map(diff => (
                  <SelectItem key={diff} value={diff} className="capitalize">{diff}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter>
          <Button type="submit" className="w-full" size="lg">
            <PlayCircle className="mr-2 h-5 w-5" />
            Start Quiz
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
