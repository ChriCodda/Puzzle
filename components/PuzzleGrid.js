import { useContext } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppContext } from '../contexts/AppContext';

// Placeholder puzzle data
const puzzles = [
  { id: 0, name: 'Puzzle 1', image: require('../assets/puzzles/puzzle1.png'), pointsToUnlock: 0 },
  { id: 1, name: 'Puzzle 2', image: require('../assets/puzzles/puzzle2.png'), pointsToUnlock: 250 },
  { id: 2, name: 'Puzzle 3', image: require('../assets/puzzles/puzzle3.png'), pointsToUnlock: 500 },
];

const PuzzleGrid = ({ onSelect, selectedPuzzle, difficulty, setDifficulty }) => {
  const { score, unlockedPuzzles } = useContext(AppContext);

  return (
    <View style={styles.grid}>
      {puzzles.map((puzzle) => {
        const unlocked = unlockedPuzzles.includes(puzzle.id) || score >= puzzle.pointsToUnlock;
        return (
          <View key={puzzle.id} style={styles.puzzleItem}>
            <Image source={puzzle.image} style={styles.thumbnail} />
            <Text style={styles.name}>{puzzle.name}</Text>
            {!unlocked && <Text style={styles.lock}>🔒 {puzzle.pointsToUnlock} punti</Text>}
            {unlocked && (
              <View style={styles.difficultyRow}>
                <TouchableOpacity
                  style={[styles.diffBtn, difficulty === 'easy' && styles.selected]}
                  onPress={() => setDifficulty('easy')}
                >
                  <Text>Facile</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.diffBtn, difficulty === 'medium' && styles.selected]}
                  onPress={() => setDifficulty('medium')}
                >
                  <Text>Medio</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.diffBtn, difficulty === 'hard' && styles.selected]}
                  onPress={() => setDifficulty('hard')}
                >
                  <Text>Difficile</Text>
                </TouchableOpacity>
              </View>
            )}
            <TouchableOpacity
              style={[styles.startBtn, !unlocked && styles.disabled]}
              onPress={() => unlocked && onSelect(puzzle)}
              disabled={!unlocked}
            >
              <Text style={styles.startText}>Inizia</Text>
            </TouchableOpacity>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  puzzleItem: {
    width: 120,
    margin: 8,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#eee', // Placeholder
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  lock: {
    color: '#d32f2f',
    fontSize: 14,
    marginBottom: 8,
  },
  difficultyRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  diffBtn: {
    backgroundColor: '#e1f5fe',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginHorizontal: 2,
  },
  selected: {
    backgroundColor: '#4a90e2',
  },
  startBtn: {
    backgroundColor: '#ff9800',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 24,
    marginTop: 8,
  },
  startText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  disabled: {
    backgroundColor: '#ccc',
  },
});

export default PuzzleGrid;
