import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Exercise } from '../types/verbs';
import { AudioPlayer } from './AudioPlayer';

interface ExerciseCardProps {
  exercise: Exercise;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onAnswer, onNext }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerSelect = (answer: string) => {
    if (isAnswered) return;
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    
    const isCorrect = selectedAnswer === exercise.correctAnswer;
    setIsAnswered(true);
    setShowResult(true);
    onAnswer(isCorrect);
  };

  const getButtonStyle = (option: string) => {
    if (!isAnswered) {
      return selectedAnswer === option ? styles.optionSelected : styles.option;
    }
    
    if (option === exercise.correctAnswer) {
      return styles.optionCorrect;
    }
    
    if (option === selectedAnswer && option !== exercise.correctAnswer) {
      return styles.optionIncorrect;
    }
    
    return styles.option;
  };

  const getResultMessage = () => {
    if (!showResult) return null;
    
    const isCorrect = selectedAnswer === exercise.correctAnswer;
    return (
      <View style={[
        styles.resultMessage,
        isCorrect ? styles.resultMessageCorrect : styles.resultMessageIncorrect
      ]}>
        <Text style={styles.resultMessageText}>
          {isCorrect ? '✅ Correct!' : '❌ Incorrect!'}
        </Text>
        {!isCorrect && (
          <Text style={styles.correctAnswerText}>
            Correct answer: {exercise.correctAnswer}
          </Text>
        )}
        <Text style={styles.nextStageText}>
          Ready for the next stage?
        </Text>
        <TouchableOpacity 
          style={styles.skipButton} 
          onPress={onNext}
        >
          <Text style={styles.skipButtonText}>Continue to Next Stage</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.questionContainer}>
          <Text style={styles.question}>
            What is the {exercise.type === 'pastSimple' ? 'past simple' : 'past participle'} form of{' '}
            <Text style={styles.verbInQuestion}>
              {exercise.verb.infinitive}
            </Text>
            <Text style={styles.verbTranslation}> ({exercise.verb.translation})</Text>
            ?
          </Text>
          <View style={styles.audioContainer}>
            <AudioPlayer 
              text={exercise.verb.infinitive} 
              size="small" 
              showText={false}
            />
            <Text style={styles.audioLabel}>Listen</Text>
          </View>
        </View>
        <Text style={styles.verbInfo}>
          {exercise.type === 'pastSimple' ? 'Past Simple' : 'Past Participle'}
        </Text>
      </View>

      <View style={styles.optionsContainer}>
        {exercise.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={getButtonStyle(option)}
            onPress={() => handleAnswerSelect(option)}
            disabled={isAnswered}
          >
            <Text style={[
              styles.optionText,
              selectedAnswer === option && styles.optionTextSelected,
              isAnswered && option === exercise.correctAnswer && styles.optionTextCorrect
            ]}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {getResultMessage()}

      <TouchableOpacity
        style={[
          styles.submitButton,
          (!selectedAnswer || isAnswered) && styles.submitButtonDisabled
        ]}
        onPress={handleSubmit}
        disabled={!selectedAnswer || isAnswered}
      >
        <Text style={styles.submitButtonText}>
          {isAnswered ? 'Answered' : 'Submit Answer'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    marginBottom: 24,
  },
  questionContainer: {
    marginBottom: 8,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
    lineHeight: 28,
  },
  audioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    gap: 8,
  },
  audioLabel: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  verbInQuestion: {
    color: '#007bff',
    fontWeight: '700',
  },
  verbTranslation: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
  },
  verbInfo: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  optionsContainer: {
    marginBottom: 24,
  },
  option: {
    backgroundColor: '#f8f9fa',
    borderWidth: 2,
    borderColor: '#e9ecef',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  optionSelected: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  optionCorrect: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },
  optionIncorrect: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#495057',
  },
  optionTextSelected: {
    color: '#ffffff',
  },
  optionTextCorrect: {
    color: '#155724',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#007bff',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#6c757d',
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultMessage: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  resultMessageCorrect: {
    backgroundColor: '#d4edda',
    borderWidth: 1,
    borderColor: '#28a745',
  },
  resultMessageIncorrect: {
    backgroundColor: '#f8d7da',
    borderWidth: 1,
    borderColor: '#dc3545',
  },
  resultMessageText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#155724',
  },
  correctAnswerText: {
    fontSize: 16,
    color: '#721c24',
    marginTop: 5,
    marginBottom: 8,
  },
  nextStageText: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 10,
    fontStyle: 'italic',
    marginBottom: 15,
  },
  skipButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  skipButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
