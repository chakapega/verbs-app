import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { LANGUAGE_OPTIONS, RATE_OPTIONS, PITCH_OPTIONS, AudioSettings } from '../utils/audioUtils';
import { NavigationProps } from '../types/navigation';
import { useAudioContext } from '../contexts/AudioContext';
import { testAudioWithSettings, getTestTextForLanguage } from '../utils/audioTest';

interface AudioSettingsScreenProps extends NavigationProps {
  route: any;
}

export const AudioSettingsScreen: React.FC<AudioSettingsScreenProps> = ({ navigation }) => {
  const { settings, updateSettings, resetSettings, isAudioEnabled, toggleAudio, isReady } = useAudioContext();

  const updateSetting = (key: keyof AudioSettings, value: any) => {
    updateSettings({ [key]: value });
  };

  const testAudio = async () => {
    try {
      const testText = getTestTextForLanguage(settings.language);
      await testAudioWithSettings(settings, testText);
      
      Alert.alert(
        'Test Audio Playing', 
        `Audio settings applied:\n\n🌍 Language: ${settings.language}\n⚡ Speed: ${settings.rate}\n🎵 Pitch: ${settings.pitch}\n\nTest text: "${testText}"`
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to play test audio. Please check your device settings.');
    }
  };

  const resetToDefaults = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all audio settings to default?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetSettings();
          },
        },
      ]
    );
  };

  const renderLanguageSelector = () => (
    <View style={styles.settingSection}>
      <Text style={styles.settingTitle}>Language</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsContainer}>
        {LANGUAGE_OPTIONS.map((lang) => (
          <TouchableOpacity
            key={lang.code}
            style={[
              styles.optionButton,
              settings.language === lang.code && styles.optionButtonSelected,
            ]}
            onPress={() => updateSetting('language', lang.code)}
          >
            <Text style={styles.optionFlag}>{lang.flag}</Text>
            <Text style={[
              styles.optionText,
              settings.language === lang.code && styles.optionTextSelected,
            ]}>
              {lang.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderRateSelector = () => (
    <View style={styles.settingSection}>
      <Text style={styles.settingTitle}>Speed</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsContainer}>
        {RATE_OPTIONS.map((rate) => (
          <TouchableOpacity
            key={rate.value}
            style={[
              styles.optionButton,
              settings.rate === rate.value && styles.optionButtonSelected,
            ]}
            onPress={() => updateSetting('rate', rate.value)}
          >
            <Text style={[
              styles.optionText,
              settings.rate === rate.value && styles.optionTextSelected,
            ]}>
              {rate.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderPitchSelector = () => (
    <View style={styles.settingSection}>
      <Text style={styles.settingTitle}>Pitch</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsContainer}>
        {PITCH_OPTIONS.map((pitch) => (
          <TouchableOpacity
            key={pitch.value}
            style={[
              styles.optionButton,
              settings.pitch === pitch.value && styles.optionButtonSelected,
            ]}
            onPress={() => updateSetting('pitch', pitch.value)}
          >
            <Text style={[
              styles.optionText,
              settings.pitch === pitch.value && styles.optionTextSelected,
            ]}>
              {pitch.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>🔊 Audio Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {!isReady ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>Loading audio settings...</Text>
          </View>
        ) : (
          <>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Voice Settings</Text>
              <Text style={styles.sectionDescription}>
                Customize how the app pronounces words and phrases
              </Text>
            </View>

        {renderLanguageSelector()}
        {renderRateSelector()}
        {renderPitchSelector()}

        <View style={styles.settingSection}>
          <Text style={styles.settingTitle}>Audio Enabled</Text>
          <View style={styles.switchContainer}>
            <Switch
              value={isAudioEnabled}
              onValueChange={toggleAudio}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={isAudioEnabled ? '#007AFF' : '#f4f3f4'}
            />
          </View>
        </View>

        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.testButton} onPress={testAudio}>
            <Text style={styles.testButtonText}>🎵 Test Audio</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.resetButton} onPress={resetToDefaults}>
            <Text style={styles.resetButtonText}>🔄 Reset to Defaults</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>💡 Tips</Text>
          <Text style={styles.infoText}>
            • Slower speed is better for learning new words{'\n'}
            • Different accents can help with listening comprehension{'\n'}
            • Test audio before starting exercises
          </Text>
        </View>
          </>
        )}
      </ScrollView>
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
    color: '#007AFF',
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  placeholder: {
    width: 60,
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    padding: 20,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 16,
    color: '#666',
    lineHeight: 22,
  },
  settingSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  settingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 15,
  },
  optionsContainer: {
    flexDirection: 'row',
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    borderWidth: 2,
    borderColor: '#e9ecef',
    marginRight: 10,
    alignItems: 'center',
    minWidth: 80,
  },
  optionButtonSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  optionFlag: {
    fontSize: 20,
    marginBottom: 4,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    textAlign: 'center',
  },
  optionTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
  switchContainer: {
    alignItems: 'flex-end',
  },
  actionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  testButton: {
    backgroundColor: '#28a745',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  testButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resetButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  resetButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoSection: {
    padding: 20,
    backgroundColor: '#e3f2fd',
    margin: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196f3',
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1976d2',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#1565c0',
    lineHeight: 20,
  },
});
