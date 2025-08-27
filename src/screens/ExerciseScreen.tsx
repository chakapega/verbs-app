import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { ExerciseCard } from '../components/ExerciseCard';
import { generateExercise, getRandomVerb, getRandomExerciseType, STAGES_COUNT } from '../utils/exerciseGenerator';
import { IrregularVerb, Exercise } from '../types/verbs';
import { NavigationProps } from '../types/navigation';
import irregularVerbsData from '../data/irregularVerbs.json';

export const ExerciseScreen: React.FC<NavigationProps> = ({ navigation }) => {
  const [verbs] = useState<IrregularVerb[]>(irregularVerbsData);
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [currentStage, setCurrentStage] = useState(1);
  const [isExerciseComplete, setIsExerciseComplete] = useState(false);

  useEffect(() => {
    if (!currentExercise && currentStage <= STAGES_COUNT) {
      generateNewExercise();
    }
  }, [currentExercise, currentStage]);

  const generateNewExercise = () => {
    const randomVerb = getRandomVerb(verbs);
    const randomType = getRandomExerciseType();
    const exercise = generateExercise(randomVerb, randomType);
    setCurrentExercise(exercise);
  };

  const handleAnswer = (isCorrect: boolean) => {
    setScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
  };

  const handleNext = () => {
    if (currentStage < STAGES_COUNT) {
      setCurrentStage(prev => prev + 1);
      setCurrentExercise(null);
    } else {
      setIsExerciseComplete(true);
      setCurrentExercise(null);
    }
  };

  const handleBackToHome = () => {
    navigation.navigate('Home');
  };

  const handleRestartExercise = () => {
    setScore({ correct: 0, total: 0 });
    setCurrentStage(1);
    setIsExerciseComplete(false);
    generateNewExercise();
  };

  if (isExerciseComplete) {
    const percentage = Math.round((score.correct / score.total) * 100);
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBackToHome} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back to Home</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.completionContainer}>
          <Text style={styles.completionTitle}>Exercise Complete! 🎉</Text>
          <View style={styles.resultCard}>
            <Text style={styles.resultScore}>
              {score.correct}/{score.total} correct
            </Text>
            <Text style={styles.resultPercentage}>{percentage}%</Text>
            <Text style={styles.resultMessage}>
              {percentage >= 80 ? 'Excellent work!' : 
               percentage >= 60 ? 'Good job!' : 
               'Keep practicing!'}
            </Text>
          </View>
          <TouchableOpacity style={styles.restartButton} onPress={handleRestartExercise}>
            <Text style={styles.restartButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (currentExercise) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBackToHome} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <View style={styles.progressContainer}>
            <Text style={styles.progressText}>
              Stage {currentStage}/{STAGES_COUNT}
            </Text>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${(currentStage / STAGES_COUNT) * 100}%` }
                ]} 
              />
            </View>
          </View>
          <View style={styles.scoreContainer}>
            <Text style={styles.scoreText}>
              {score.correct}/{score.total}
            </Text>
          </View>
        </View>
        <ExerciseCard
          exercise={currentExercise}
          onAnswer={handleAnswer}
          onNext={handleNext}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading exercise...</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: '500',
  },
  scoreContainer: {
    backgroundColor: '#007bff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  scoreText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  progressText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  progressBar: {
    width: '100%',
    height: 10,
    backgroundColor: '#e9ecef',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007bff',
    borderRadius: 5,
  },
  completionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  completionTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 20,
    textAlign: 'center',
  },
  resultCard: {
    backgroundColor: '#ffffff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  resultScore: {
    fontSize: 24,
    fontWeight: '700',
    color: '#007bff',
    marginBottom: 10,
  },
  resultPercentage: {
    fontSize: 48,
    fontWeight: '700',
    color: '#007bff',
    marginBottom: 10,
  },
  resultMessage: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  restartButton: {
    backgroundColor: '#007bff',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  restartButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
});
