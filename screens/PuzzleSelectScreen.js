import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PuzzleGrid from '../components/PuzzleGrid';

// Schermata selezione puzzle
const PuzzleSelectScreen = ({ navigation }) => {
  const [selectedPuzzle, setSelectedPuzzle] = useState(null);
  const [difficulty, setDifficulty] = useState('easy');

  const difficulties = [
    { key: 'easy', label: 'Facile', size: 3 },
    { key: 'medium', label: 'Medio', size: 5 },
    { key: 'hard', label: 'Difficile', size: 7 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seleziona un Puzzle</Text>
      <PuzzleGrid
        onSelect={(puzzle) => setSelectedPuzzle(puzzle)}
        selectedPuzzle={selectedPuzzle}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
      />
      {selectedPuzzle && (
        <View style={styles.previewBox}>
          <Text style={styles.previewTitle}>Anteprima</Text>
          <Image source={selectedPuzzle.image} style={styles.previewImg} />
          <View style={styles.diffRow}>
            {difficulties.map((diff) => (
              <TouchableOpacity
                key={diff.key}
                style={[styles.diffBtn, difficulty === diff.key && styles.diffSelected]}
                onPress={() => setDifficulty(diff.key)}
              >
                <Text style={styles.diffText}>{diff.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity
            style={styles.startBtn}
            onPress={() => navigation.navigate('Game', { puzzleId: selectedPuzzle.id, difficulty })}
          >
            <Text style={styles.startText}>Inizia</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e1f5fe',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 20,
  },
  previewBox: {
    marginTop: 24,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  previewTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  previewImg: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#eee',
  },
  diffRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  diffBtn: {
    backgroundColor: '#e1f5fe',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
  },
  diffSelected: {
    backgroundColor: '#4a90e2',
  },
  diffText: {
    color: '#1976d2',
    fontWeight: 'bold',
  },
  startBtn: {
    backgroundColor: '#ff9800',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 32,
    marginTop: 8,
  },
  startText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default PuzzleSelectScreen;
