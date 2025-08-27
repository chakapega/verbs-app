import { IrregularVerb, Exercise } from '../types/verbs';

export const STAGES_COUNT = 5;

export const generateExercise = (verb: IrregularVerb, type: 'pastSimple' | 'pastParticiple'): Exercise => {
  const correctAnswer = verb[type];
  const incorrectOptions = verb.incorrectOptions[type];
  
  const allOptions = [correctAnswer, ...incorrectOptions];
  const shuffledOptions = shuffleArray([...allOptions]);
  
  const question = type === 'pastSimple' 
    ? `What is the past simple form of "${verb.infinitive}"?`
    : `What is the past participle form of "${verb.infinitive}"?`;

  return {
    verb,
    question,
    correctAnswer,
    options: shuffledOptions,
    type
  };
};

export const generateExerciseSeries = (verbs: IrregularVerb[], count: number = STAGES_COUNT): Exercise[] => {
  const exercises: Exercise[] = [];
  const usedVerbs = new Set<number>();
  
  for (let i = 0; i < count; i++) {
    let randomVerb: IrregularVerb;
    
    do {
      randomVerb = getRandomVerb(verbs);
    } while (usedVerbs.has(randomVerb.id) && usedVerbs.size < verbs.length);
    
    usedVerbs.add(randomVerb.id);
    const randomType = getRandomExerciseType();
    const exercise = generateExercise(randomVerb, randomType);
    exercises.push(exercise);
  }
  
  return exercises;
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const getRandomVerb = (verbs: IrregularVerb[]): IrregularVerb => {
  const randomIndex = Math.floor(Math.random() * verbs.length);
  return verbs[randomIndex];
};

export const getRandomExerciseType = (): 'pastSimple' | 'pastParticiple' => {
  return Math.random() > 0.5 ? 'pastSimple' : 'pastParticiple';
};
