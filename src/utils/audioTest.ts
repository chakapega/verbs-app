import * as Speech from 'expo-speech';
import { AudioSettings } from './audioUtils';

export const testAudioWithSettings = async (settings: AudioSettings, text: string = 'Hello, this is a test of the audio settings.') => {
  try {
    await Speech.stop();
    
    await Speech.speak(text, {
      language: settings.language,
      rate: settings.rate,
      pitch: settings.pitch,
      volume: settings.volume,
    });
    
    return true;
  } catch (error) {
    console.error('Audio test error:', error);
    throw error;
  }
};

export const getTestTextForLanguage = (language: string): string => {
  const testTexts: { [key: string]: string } = {
    'en-US': 'Hello, this is a test of the American English pronunciation.',
    'en-GB': 'Hello, this is a test of the British English pronunciation.',
    'en-AU': 'Hello, this is a test of the Australian English pronunciation.',
    'en-CA': 'Hello, this is a test of the Canadian English pronunciation.',
  };
  
  return testTexts[language] || testTexts['en-US'];
};
