import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AudioSettings, DEFAULT_AUDIO_SETTINGS } from '../utils/audioUtils';

interface AudioContextType {
  settings: AudioSettings;
  updateSettings: (newSettings: Partial<AudioSettings>) => Promise<void>;
  resetSettings: () => Promise<void>;
  isAudioEnabled: boolean;
  toggleAudio: () => Promise<void>;
  isReady: boolean;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

const STORAGE_KEY = 'audio_settings';

export const useAudioContext = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudioContext must be used within an AudioProvider');
  }
  return context;
};

interface AudioProviderProps {
  children: ReactNode;
}

export const AudioProvider: React.FC<AudioProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<AudioSettings>(DEFAULT_AUDIO_SETTINGS);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const storedSettings = await AsyncStorage.getItem(STORAGE_KEY);
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        setSettings(parsedSettings);
      }
      
      const audioEnabled = await AsyncStorage.getItem('audio_enabled');
      if (audioEnabled !== null) {
        setIsAudioEnabled(JSON.parse(audioEnabled));
      }
    } catch (error) {
      console.error('Error loading audio settings:', error);
    } finally {
      setIsReady(true);
    }
  };

  const saveSettings = async (newSettings: AudioSettings) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    } catch (error) {
      console.error('Error saving audio settings:', error);
    }
  };

  const saveAudioEnabled = async (enabled: boolean) => {
    try {
      await AsyncStorage.setItem('audio_enabled', JSON.stringify(enabled));
    } catch (error) {
      console.error('Error saving audio enabled state:', error);
    }
  };

  const updateSettings = async (newSettings: Partial<AudioSettings>) => {
    const updatedSettings = { ...settings, ...newSettings };
    setSettings(updatedSettings);
    await saveSettings(updatedSettings);
  };

  const resetSettings = async () => {
    setSettings(DEFAULT_AUDIO_SETTINGS);
    await saveSettings(DEFAULT_AUDIO_SETTINGS);
  };

  const toggleAudio = async () => {
    const newState = !isAudioEnabled;
    setIsAudioEnabled(newState);
    await saveAudioEnabled(newState);
  };

  const value: AudioContextType = {
    settings,
    updateSettings,
    resetSettings,
    isAudioEnabled,
    toggleAudio,
    isReady,
  };

  return (
    <AudioContext.Provider value={value}>
      {children}
    </AudioContext.Provider>
  );
};
