import { create } from 'zustand';

interface AssessmentState {
  currentScore: number;
  totalQuestions: number;
  answeredQuestions: number[];
  incrementScore: () => void;
  incrementTotal: () => void;
  markAnswered: (questionId: number) => void;
  resetSession: () => void;
}

export const useAssessmentStore = create<AssessmentState>((set) => ({
  currentScore: 0,
  totalQuestions: 0,
  answeredQuestions: [],
  incrementScore: () => set((state) => ({ currentScore: state.currentScore + 1 })),
  incrementTotal: () => set((state) => ({ totalQuestions: state.totalQuestions + 1 })),
  markAnswered: (questionId) =>
    set((state) => ({
      answeredQuestions: [...state.answeredQuestions, questionId],
    })),
  resetSession: () =>
    set({
      currentScore: 0,
      totalQuestions: 0,
      answeredQuestions: [],
    }),
}));
