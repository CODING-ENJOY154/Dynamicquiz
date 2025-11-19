import type { Question } from '@/lib/types';

export const quizQuestions: Question[] = [
  // JavaScript
  {
    category: 'JavaScript',
    difficulty: 'easy',
    question: 'Which keyword is used to declare a variable in JavaScript?',
    options: ['var', 'let', 'const', 'all of the above'],
    correctAnswer: 'all of the above',
    timeLimit: 15,
  },
  {
    category: 'JavaScript',
    difficulty: 'easy',
    question: 'What does "DOM" stand for?',
    options: ['Document Object Model', 'Data Object Model', 'Document Order Model', 'Dynamic Object Management'],
    correctAnswer: 'Document Object Model',
    timeLimit: 15,
  },
  {
    category: 'JavaScript',
    difficulty: 'medium',
    question: 'What is a closure in JavaScript?',
    options: [
      'A function having access to the parent scope, even after the parent function has closed.',
      'A way to close the browser window.',
      'A built-in method to close network connections.',
      'A type of variable that cannot be changed.',
    ],
    correctAnswer: 'A function having access to the parent scope, even after the parent function has closed.',
    timeLimit: 25,
  },
   {
    category: 'JavaScript',
    difficulty: 'medium',
    question: 'What is the difference between `==` and `===`?',
    options: [
      '`==` performs type coercion, `===` does not.',
      '`===` performs type coercion, `==` does not.',
      'They are interchangeable.',
      'One is for assignment, the other for comparison.',
    ],
    correctAnswer: '`==` performs type coercion, `===` does not.',
    timeLimit: 20,
  },
  {
    category: 'JavaScript',
    difficulty: 'hard',
    question: 'What is the purpose of the `bind` method?',
    options: [
      'To create a new function that, when called, has its `this` keyword set to the provided value.',
      'To attach an event listener to an element.',
      'To connect to a database.',
      'To bundle JavaScript files.',
    ],
    correctAnswer: 'To create a new function that, when called, has its `this` keyword set to the provided value.',
    timeLimit: 30,
  },
   {
    category: 'JavaScript',
    difficulty: 'hard',
    question: 'Explain event delegation in JavaScript.',
    options: [
        'A pattern for handling events efficiently by attaching a single event listener to a parent element.',
        'A way to delegate tasks to other functions.',
        'A browser security feature.',
        'A method for creating custom events.',
    ],
    correctAnswer: 'A pattern for handling events efficiently by attaching a single event listener to a parent element.',
    timeLimit: 30,
   },

  // HTML & CSS
  {
    category: 'HTML & CSS',
    difficulty: 'easy',
    question: 'What does CSS stand for?',
    options: ['Cascading Style Sheets', 'Creative Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'],
    correctAnswer: 'Cascading Style Sheets',
    timeLimit: 15,
  },
  {
    category: 'HTML & CSS',
    difficulty: 'easy',
    question: 'Which HTML tag is used to define an internal style sheet?',
    options: ['<style>', '<css>', '<script>', '<link>'],
    correctAnswer: '<style>',
    timeLimit: 15,
  },
  {
    category: 'HTML & CSS',
    difficulty: 'medium',
    question: 'What is the difference between `display: none;` and `visibility: hidden;`?',
    options: [
      '`display: none;` removes the element from the document flow, while `visibility: hidden;` only hides it.',
      '`visibility: hidden;` removes the element, while `display: none;` hides it.',
      'There is no difference.',
      'They are used for different types of elements.',
    ],
    correctAnswer: '`display: none;` removes the element from the document flow, while `visibility: hidden;` only hides it.',
    timeLimit: 25,
  },
  {
    category: 'HTML & CSS',
    difficulty: 'hard',
    question: 'What is a "CSS pseudo-element"?',
    options: [
      'A keyword added to a selector that lets you style a specific part of the selected element(s).',
      'An element that is not really in the DOM.',
      'A JavaScript function that manipulates CSS.',
      'A CSS property for hiding elements.',
    ],
    correctAnswer: 'A keyword added to a selector that lets you style a specific part of the selected element(s).',
    timeLimit: 30,
  },
];
