"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import type { Question, UserAnswer, QuizResult } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { AlertCircle, CheckCircle, XCircle } from 'lucide-react';

interface QuizInProgressProps {
  questions: Question[];
  onFinishQuiz: (result: QuizResult) => void;
}

export default function QuizInProgress({ questions, onFinishQuiz }: QuizInProgressProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [timeLeft, setTimeLeft] = useState(questions[0]?.timeLimit || 15);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const timeSpentRef = useRef<number>(0);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;

  const finishQuiz = useCallback((finalAnswers: UserAnswer[]) => {
    const totalCorrect = finalAnswers.filter(a => a.isCorrect).length;
    const totalIncorrect = finalAnswers.length - totalCorrect;
    const score = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0;
    const totalTime = finalAnswers.reduce((sum, a) => sum + a.timeTaken, 0);

    onFinishQuiz({
        questions,
        userAnswers: finalAnswers,
        score,
        totalCorrect,
        totalIncorrect,
        totalTime,
    });
  }, [onFinishQuiz, questions, totalQuestions]);

  const handleAnswerSelect = useCallback((selectedAnswer: string) => {
    if (showFeedback) return;

    if (timerRef.current) clearInterval(timerRef.current);

    setShowFeedback(true);
    setSelectedOption(selectedAnswer);

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    const answer: UserAnswer = {
      question: currentQuestion.question,
      selectedAnswer,
      correctAnswer: currentQuestion.correctAnswer,
      isCorrect,
      timeTaken: timeSpentRef.current,
    };
    
    const updatedAnswers = [...userAnswers, answer];
    setUserAnswers(updatedAnswers);

    setTimeout(() => {
      setShowFeedback(false);
      setSelectedOption(null);
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        finishQuiz(updatedAnswers);
      }
    }, 1500);
  }, [showFeedback, currentQuestion, userAnswers, currentQuestionIndex, totalQuestions, finishQuiz]);

  useEffect(() => {
    if (showFeedback) return;

    timeSpentRef.current = 0;
    setTimeLeft(currentQuestion.timeLimit);

    timerRef.current = setInterval(() => {
      timeSpentRef.current++;
      setTimeLeft(prev => {
        if (prev <= 1) {
          if(timerRef.current) clearInterval(timerRef.current);
          handleAnswerSelect('Time is up!');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentQuestionIndex, showFeedback, currentQuestion.timeLimit, handleAnswerSelect]);

  
  const getButtonClass = (option: string) => {
    if (!showFeedback) {
      return 'outline';
    }
    if (option === currentQuestion.correctAnswer) {
      return 'default';
    }
    if (option === selectedOption && option !== currentQuestion.correctAnswer) {
      return 'destructive';
    }
    return 'outline';
  };

  return (
    <Card className="w-full shadow-lg animate-in fade-in-50">
      <CardHeader>
        <div className="flex justify-between items-center mb-4">
          <CardTitle>Question {currentQuestionIndex + 1}/{totalQuestions}</CardTitle>
          <div className="flex items-center gap-2 text-lg font-semibold text-accent">
            <AlertCircle className="w-6 h-6" />
            <span>{timeLeft}s</span>
          </div>
        </div>
        <Progress value={(timeLeft / currentQuestion.timeLimit) * 100} className="w-full h-2" />
      </CardHeader>
      <CardContent className="space-y-6 min-h-[250px] flex flex-col justify-center">
        <p className="text-xl font-semibold text-center" dangerouslySetInnerHTML={{ __html: currentQuestion.question }} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <Button
              key={index}
              variant={getButtonClass(option)}
              size="lg"
              className={cn("h-auto py-3 whitespace-normal justify-start text-left transition-all duration-300", 
                showFeedback && "pointer-events-none"
              )}
              onClick={() => handleAnswerSelect(option)}
            >
              {showFeedback && (
                option === currentQuestion.correctAnswer ? <CheckCircle className="mr-2 text-green-500 flex-shrink-0" /> :
                option === selectedOption ? <XCircle className="mr-2 flex-shrink-0" /> : <div className="w-6 mr-2 flex-shrink-0" />
              )}
              <span dangerouslySetInnerHTML={{ __html: option }} />
            </Button>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground mx-auto">Select an answer before the time runs out.</p>
      </CardFooter>
    </Card>
  );
}
