import React, { useState } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import * as Speech from 'expo-speech';
import { useAudioContext } from '../contexts/AudioContext';

interface AudioPlayerProps {
  text: string;
  language?: string;
  rate?: number;
  pitch?: number;
  size?: 'small' | 'medium' | 'large';
  showText?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  text,
  language,
  rate,
  pitch,
  size = 'medium',
  showText = false
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const { settings, isAudioEnabled } = useAudioContext();
  
  const finalLanguage = language || settings.language;
  const finalRate = rate || settings.rate;
  const finalPitch = pitch || settings.pitch;

  const handlePlay = async () => {
    try {
      if (!isAudioEnabled) {
        Alert.alert('Audio Disabled', 'Please enable audio in settings to use this feature.');
        return;
      }

      if (isPlaying) {
        Speech.stop();
        setIsPlaying(false);
        return;
      }

      setIsPlaying(true);
      
      await Speech.speak(text, {
        language: finalLanguage,
        rate: finalRate,
        pitch: finalPitch,
        onDone: () => setIsPlaying(false),
        onError: (error) => {
          console.error('Speech error:', error);
          setIsPlaying(false);
          Alert.alert('Error', 'Failed to play audio');
        }
      });
    } catch (error) {
      console.error('Speech error:', error);
      setIsPlaying(false);
      Alert.alert('Error', 'Failed to play audio');
    }
  };

  const getButtonSize = () => {
    switch (size) {
      case 'small':
        return styles.buttonSmall;
      case 'large':
        return styles.buttonLarge;
      default:
        return styles.buttonMedium;
    }
  };

  const getIconSize = () => {
    switch (size) {
      case 'small':
        return 16;
      case 'large':
        return 32;
      default:
        return 24;
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button, 
          getButtonSize(), 
          isPlaying && styles.buttonPlaying,
          !isAudioEnabled && styles.buttonDisabled
        ]}
        onPress={handlePlay}
        activeOpacity={0.7}
        disabled={!isAudioEnabled}
      >
        <Text style={[styles.icon, { fontSize: getIconSize() }]}>
          {isPlaying ? '⏸️' : !isAudioEnabled ? '🔇' : '🔊'}
        </Text>
      </TouchableOpacity>
      
      {showText && (
        <Text style={styles.text} numberOfLines={1}>
          {text}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonSmall: {
    width: 32,
    height: 32,
  },
  buttonMedium: {
    width: 48,
    height: 48,
  },
  buttonLarge: {
    width: 64,
    height: 64,
  },
  buttonPlaying: {
    backgroundColor: '#FF3B30',
  },
  buttonDisabled: {
    backgroundColor: '#6c757d',
    opacity: 0.6,
  },
  icon: {
    color: 'white',
    fontWeight: 'bold',
  },
  text: {
    marginTop: 4,
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    maxWidth: 100,
  },
});
