
export interface QuizStage {
  id: number;
  question: string;
  optionA: {
    label: string;
    description: string;
  };
  optionB: {
    label: string;
    description: string;
  };
}

export type AppState = 'START' | 'QUIZ' | 'CHOICE' | 'MESSAGE' | 'MAGIC';
