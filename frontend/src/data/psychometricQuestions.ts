import type { PsychometricQuestion } from "../types";

export const psychometricQuestions: PsychometricQuestion[] = [
  {
    id: "pq1",
    trait: "conscientiousness",
    question: "I finish tasks on time and pay attention to details.",
    scaleLabels: { low: "Strongly disagree", high: "Strongly agree" },
  },
  {
    id: "pq2",
    trait: "conscientiousness",
    question: "I keep my workspace and notes organized.",
    scaleLabels: { low: "Strongly disagree", high: "Strongly agree" },
  },
  {
    id: "pq3",
    trait: "curiosity",
    question: "I enjoy learning about new topics even outside school.",
    scaleLabels: { low: "Strongly disagree", high: "Strongly agree" },
  },
  {
    id: "pq4",
    trait: "curiosity",
    question: "I often ask 'why' or 'how' to understand things better.",
    scaleLabels: { low: "Strongly disagree", high: "Strongly agree" },
  },
  {
    id: "pq5",
    trait: "social_orientation",
    question: "I prefer working in a team rather than alone.",
    scaleLabels: { low: "Strongly disagree", high: "Strongly agree" },
  },
  {
    id: "pq6",
    trait: "social_orientation",
    question: "Helping others succeed matters to me.",
    scaleLabels: { low: "Strongly disagree", high: "Strongly agree" },
  },
  {
    id: "pq7",
    trait: "risk_tolerance",
    question: "I am willing to try new approaches even if they might fail.",
    scaleLabels: { low: "Strongly disagree", high: "Strongly agree" },
  },
  {
    id: "pq8",
    trait: "risk_tolerance",
    question: "I prefer taking on challenging tasks over safe, familiar ones.",
    scaleLabels: { low: "Strongly disagree", high: "Strongly agree" },
  },
];
