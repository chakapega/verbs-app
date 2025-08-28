import * as Speech from 'expo-speech';

export interface AudioSettings {
  language: string;
  rate: number;
  pitch: number;
  volume: number;
}

export const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  language: 'en-US',
  rate: 0.8,
  pitch: 1.0,
  volume: 1.0,
};

export const LANGUAGE_OPTIONS = [
  { code: 'en-US', name: 'English (US)', flag: '🇺🇸' },
  { code: 'en-GB', name: 'English (UK)', flag: '🇬🇧' },
  { code: 'en-AU', name: 'English (Australia)', flag: '🇦🇺' },
  { code: 'en-CA', name: 'English (Canada)', flag: '🇨🇦' },
];

export const RATE_OPTIONS = [
  { value: 0.5, label: 'Slow' },
  { value: 0.7, label: 'Slow+' },
  { value: 0.8, label: 'Normal' },
  { value: 1.0, label: 'Fast' },
  { value: 1.2, label: 'Fast+' },
];

export const PITCH_OPTIONS = [
  { value: 0.8, label: 'Low' },
  { value: 1.0, label: 'Normal' },
  { value: 1.2, label: 'High' },
];

export class AudioManager {
  private static instance: AudioManager;
  private currentSettings: AudioSettings;
  private isPlaying: boolean = false;

  private constructor() {
    this.currentSettings = { ...DEFAULT_AUDIO_SETTINGS };
  }

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  public async playText(text: string, customSettings?: Partial<AudioSettings>): Promise<void> {
    try {
      if (this.isPlaying) {
        await this.stop();
      }

      const settings = { ...this.currentSettings, ...customSettings };
      this.isPlaying = true;

      await Speech.speak(text, {
        language: settings.language,
        rate: settings.rate,
        pitch: settings.pitch,
        volume: settings.volume,
        onDone: () => {
          this.isPlaying = false;
        },
        onError: (error) => {
          console.error('Speech error:', error);
          this.isPlaying = false;
          throw error;
        },
      });
    } catch (error) {
      this.isPlaying = false;
      throw error;
    }
  }

  public async stop(): Promise<void> {
    try {
      await Speech.stop();
      this.isPlaying = false;
    } catch (error) {
      console.error('Stop error:', error);
    }
  }

  public isCurrentlyPlaying(): boolean {
    return this.isPlaying;
  }

  public updateSettings(newSettings: Partial<AudioSettings>): void {
    this.currentSettings = { ...this.currentSettings, ...newSettings };
  }

  public getCurrentSettings(): AudioSettings {
    return { ...this.currentSettings };
  }

  public resetToDefaults(): void {
    this.currentSettings = { ...DEFAULT_AUDIO_SETTINGS };
  }
}

export const getAvailableLanguages = async (): Promise<string[]> => {
  try {
    return LANGUAGE_OPTIONS.map(lang => lang.code);
  } catch (error) {
    console.error('Error getting available languages:', error);
    return ['en-US'];
  }
};

export const isLanguageSupported = (languageCode: string): boolean => {
  return LANGUAGE_OPTIONS.some(lang => lang.code === languageCode);
};

export const formatTextForSpeech = (text: string): string => {
  return text.trim().replace(/\s+/g, ' ');
};
