"use client";

import { useState } from 'react';
import type { QuizSettings, QuizResult } from '@/lib/types';
import QuizSelection from '@/components/quiz/QuizSelection';
import QuizInProgress from '@/components/quiz/QuizInProgress';
import QuizResults from '@/components/quiz/QuizResults';
import { quizQuestions } from '@/lib/quiz-data';
import { Sparkles } from 'lucide-react';

type QuizState = 'selection' | 'in-progress' | 'results';

export default function Home() {
  const [quizState, setQuizState] = useState<QuizState>('selection');
  const [quizSettings, setQuizSettings] = useState<QuizSettings | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  const handleStartQuiz = (settings: QuizSettings) => {
    setQuizSettings(settings);
    setQuizState('in-progress');
  };

  const handleFinishQuiz = (result: QuizResult) => {
    setQuizResult(result);
    setQuizState('results');
  };

  const handlePlayAgain = () => {
    setQuizState('selection');
    setQuizSettings(null);
    setQuizResult(null);
  };
  
  const getFilteredQuestions = () => {
    if (!quizSettings) return [];
    return quizQuestions
      .filter(q => q.category === quizSettings.category && q.difficulty === quizSettings.difficulty)
      .slice(0, quizSettings.totalQuestions);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8 md:p-12 font-body">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-primary flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-accent" />
            QuizWhiz
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">Test your knowledge with our dynamic quizzes!</p>
        </header>

        <div className="transition-all duration-300">
          {quizState === 'selection' && (
            <QuizSelection onStartQuiz={handleStartQuiz} />
          )}
          {quizState === 'in-progress' && quizSettings && (
            <QuizInProgress
              questions={getFilteredQuestions()}
              onFinishQuiz={handleFinishQuiz}
            />
          )}
          {quizState === 'results' && quizResult && (
            <QuizResults result={quizResult} onPlayAgain={handlePlayAgain} />
          )}
        </div>
      </div>
    </main>
  );
}
