import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import PuzzleGrid from '../components/PuzzleGrid';

// Schermata selezione puzzle
const PuzzleSelectScreen = ({ navigation }) => {
  const [selectedPuzzle, setSelectedPuzzle] = useState(null);
  const [difficulty, setDifficulty] = useState('easy');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seleziona un Puzzle</Text>
      <PuzzleGrid
        onSelect={(puzzle) => {
          setSelectedPuzzle(puzzle);
          navigation.navigate('Game', { puzzleId: puzzle.id, difficulty });
        }}
        selectedPuzzle={selectedPuzzle}
        difficulty={difficulty}
        setDifficulty={setDifficulty}
      />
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
});

export default PuzzleSelectScreen;
