export interface Question {
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options: string[];
  correctAnswer: string;
  timeLimit: number;
}

export interface QuizSettings {
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  totalQuestions: number;
}

export interface UserAnswer {
  question: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timeTaken: number;
}

export interface QuizResult {
  questions: Question[];
  userAnswers: UserAnswer[];
  score: number;
  totalCorrect: number;
  totalIncorrect: number;
  totalTime: number;
}
