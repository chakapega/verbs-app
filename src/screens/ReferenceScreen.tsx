import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  SafeAreaView,
  Modal,
  Dimensions
} from 'react-native';
import { IrregularVerb } from '../types/verbs';
import { NavigationProps } from '../types/navigation';
import irregularVerbsData from '../data/irregularVerbs.json';
import { AudioPlayer } from '../components/AudioPlayer';

interface ReferenceScreenProps extends NavigationProps {
  route: any;
}

interface GroupedVerbs {
  [key: string]: IrregularVerb[];
}

export const ReferenceScreen: React.FC<ReferenceScreenProps> = ({ navigation }) => {
  const [verbs] = useState<IrregularVerb[]>(irregularVerbsData);
  const [selectedVerb, setSelectedVerb] = useState<IrregularVerb | null>(null);
  const [showModal, setShowModal] = useState(false);

  const groupedVerbs = useMemo(() => {
    const grouped: GroupedVerbs = {};
    
    verbs.forEach(verb => {
      const firstLetter = verb.infinitive.charAt(0).toUpperCase();
      if (!grouped[firstLetter]) {
        grouped[firstLetter] = [];
      }
      grouped[firstLetter].push(verb);
    });

    Object.keys(grouped).forEach(key => {
      grouped[key].sort((a, b) => a.infinitive.localeCompare(b.infinitive));
    });

    return grouped;
  }, [verbs]);

  const handleVerbPress = (verb: IrregularVerb) => {
    setSelectedVerb(verb);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedVerb(null);
  };

  const renderVerbItem = (verb: IrregularVerb) => (
    <TouchableOpacity
      key={verb.id}
      style={styles.verbItem}
      onPress={() => handleVerbPress(verb)}
    >
      <View style={styles.verbInfo}>
        <Text style={styles.verbInfinitive}>{verb.infinitive}</Text>
        <Text style={styles.verbTranslation}>{verb.translation}</Text>
      </View>
      <View style={styles.verbForms}>
        <Text style={styles.verbForm}>
          <Text style={styles.formLabel}>Past: </Text>
          {verb.pastSimple}
        </Text>
        <Text style={styles.verbForm}>
          <Text style={styles.formLabel}>P.P.: </Text>
          {verb.pastParticiple}
        </Text>
      </View>
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  const renderAlphabetSection = (letter: string, verbsInGroup: IrregularVerb[]) => (
    <View key={letter} style={styles.alphabetSection}>
      <Text style={styles.alphabetLetter}>{letter}</Text>
      {verbsInGroup.map(renderVerbItem)}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>📚 Verb reference book</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.description}>
            Click on a verb to see examples of its use
          </Text>
          
          {Object.keys(groupedVerbs)
            .sort()
            .map(letter => renderAlphabetSection(letter, groupedVerbs[letter]))}
        </View>
      </ScrollView>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedVerb && (
              <>
                <View style={styles.modalHeader}>
                  <View style={styles.titleContainer}>
                    <Text style={styles.modalTitle}>{selectedVerb.infinitive}</Text>
                    <AudioPlayer 
                      text={selectedVerb.infinitive} 
                      size="medium" 
                      showText={false}
                    />
                  </View>
                  <Text style={styles.modalTranslation}>{selectedVerb.translation}</Text>
                  <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
                    <Text style={styles.closeButtonText}>✕</Text>
                  </TouchableOpacity>
                </View>

                <ScrollView style={styles.examplesContainer}>
                  <View style={styles.exampleSection}>
                    <Text style={styles.exampleTitle}>Infinitive</Text>
                    <Text style={styles.exampleText}>{selectedVerb.examples.infinitive}</Text>
                  </View>

                  <View style={styles.exampleSection}>
                    <Text style={styles.exampleTitle}>Past Simple</Text>
                    <Text style={styles.exampleText}>{selectedVerb.examples.pastSimple}</Text>
                  </View>

                  <View style={styles.exampleSection}>
                    <Text style={styles.exampleTitle}>Past Participle</Text>
                    <Text style={styles.exampleText}>{selectedVerb.examples.pastParticiple}</Text>
                  </View>

                  <View style={styles.formsSection}>
                    <Text style={styles.formsTitle}>All forms of the verb</Text>
                    <View style={styles.formsGrid}>
                      <View style={styles.formCard}>
                        <Text style={styles.formCardLabel}>Infinitive</Text>
                        <View style={styles.formCardContent}>
                          <Text style={styles.formCardValue}>{selectedVerb.infinitive}</Text>
                          <AudioPlayer 
                            text={selectedVerb.infinitive} 
                            size="small" 
                            showText={false}
                          />
                        </View>
                      </View>
                      <View style={styles.formCard}>
                        <Text style={styles.formCardLabel}>Past Simple</Text>
                        <View style={styles.formCardContent}>
                          <Text style={styles.formCardValue}>{selectedVerb.pastSimple}</Text>
                          <AudioPlayer 
                            text={selectedVerb.pastSimple} 
                            size="small" 
                            showText={false}
                          />
                        </View>
                      </View>
                      <View style={styles.formCard}>
                        <Text style={styles.formCardLabel}>Past Participle</Text>
                        <View style={styles.formCardContent}>
                          <Text style={styles.formCardValue}>{selectedVerb.pastParticiple}</Text>
                          <AudioPlayer 
                            text={selectedVerb.pastParticiple} 
                            size="small" 
                            showText={false}
                          />
                        </View>
                      </View>
                    </View>
                  </View>
                </ScrollView>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const { width, height } = Dimensions.get('window');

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
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  placeholder: {
    width: 60,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  alphabetSection: {
    marginBottom: 24,
  },
  alphabetLetter: {
    fontSize: 24,
    fontWeight: '700',
    color: '#007bff',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  verbItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  verbInfo: {
    flex: 1,
  },
  verbInfinitive: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  verbTranslation: {
    fontSize: 14,
    color: '#666',
  },
  verbForms: {
    flex: 1,
    alignItems: 'flex-end',
    marginRight: 12,
  },
  verbForm: {
    fontSize: 12,
    color: '#666',
    marginBottom: 2,
  },
  formLabel: {
    fontWeight: '500',
    color: '#007bff',
  },
  arrow: {
    fontSize: 20,
    color: '#007bff',
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    width: width * 0.9,
    maxHeight: height * 0.8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
    position: 'relative',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 8,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  modalTranslation: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  closeButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '600',
  },
  examplesContainer: {
    padding: 24,
  },
  exampleSection: {
    marginBottom: 24,
  },
  exampleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007bff',
    marginBottom: 8,
  },
  exampleText: {
    fontSize: 16,
    color: '#1a1a1a',
    lineHeight: 24,
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
  },
  formsSection: {
    marginBottom: 24,
  },
  formsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 16,
  },
  formsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  formCard: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  formCardContent: {
    alignItems: 'center',
    gap: 8,
  },
  formCardLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666',
    marginBottom: 8,
    textAlign: 'center',
  },
  formCardValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
    textAlign: 'center',
  },
});
