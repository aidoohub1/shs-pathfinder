import type { SubjectQuestion } from "../types";

export const subjectQuestions: SubjectQuestion[] = [
  {
    id: "sq1",
    topic: "Math/Algebra",
    question: "If 2x + 5 = 15, what is x?",
    options: ["3", "5", "10", "7"],
    correctIndex: 1,
  },
  {
    id: "sq2",
    topic: "Math/Algebra",
    question: "Simplify: 3a + 2a - a",
    options: ["4a", "5a", "6a", "3a"],
    correctIndex: 0,
  },
  {
    id: "sq3",
    topic: "English/Comprehension",
    question: "What does 'benevolent' most likely mean in context of helping others?",
    options: ["Cruel", "Kind", "Neutral", "Strict"],
    correctIndex: 1,
  },
  {
    id: "sq4",
    topic: "English/Comprehension",
    question: "Which word is the opposite of 'expand'?",
    options: ["Grow", "Contract", "Spread", "Increase"],
    correctIndex: 1,
  },
  {
    id: "sq5",
    topic: "Science/Biology",
    question: "Which organ pumps blood through the body?",
    options: ["Brain", "Liver", "Heart", "Kidney"],
    correctIndex: 2,
  },
  {
    id: "sq6",
    topic: "Science/Biology",
    question: "Photosynthesis mainly occurs in which part of the plant?",
    options: ["Roots", "Stem", "Leaves", "Flowers"],
    correctIndex: 2,
  },
  {
    id: "sq7",
    topic: "Logic",
    question: "If all A are B, and all B are C, what can we conclude?",
    options: ["All A are C", "No A are C", "Some A are C", "All C are A"],
    correctIndex: 0,
  },
  {
    id: "sq8",
    topic: "Logic",
    question: "What comes next: 2, 4, 8, 16, ___?",
    options: ["24", "32", "20", "18"],
    correctIndex: 1,
  },
];
