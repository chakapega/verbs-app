export interface IrregularVerb {
  id: number;
  infinitive: string;
  pastSimple: string;
  pastParticiple: string;
  translation: string;
  examples: {
    infinitive: string;
    pastSimple: string;
    pastParticiple: string;
  };
  incorrectOptions: {
    pastSimple: string[];
    pastParticiple: string[];
  };
}

export interface Exercise {
  verb: IrregularVerb;
  question: string;
  correctAnswer: string;
  options: string[];
  type: 'pastSimple' | 'pastParticiple';
}

export interface UserProgress {
  verbId: number;
  correctAnswers: number;
  totalAttempts: number;
  lastPracticed: Date;
}
