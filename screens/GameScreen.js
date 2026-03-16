import { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CongratsAnimation from '../components/CongratsAnimation';
import PuzzleBoard from '../components/PuzzleBoard';
import { AppContext } from '../contexts/AppContext';

// Schermata di gioco
const GameScreen = ({ route, navigation }) => {
  const { puzzleId, difficulty } = route.params || {};
  const [timer, setTimer] = useState(0);
  const [running, setRunning] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [points, setPoints] = useState(0);
  const { setScore, score } = useContext(AppContext);

  useEffect(() => {
    let interval;
    if (running && !completed) {
      interval = setInterval(() => setTimer((t) => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [running, completed]);

  const handleComplete = () => {
    setCompleted(true);
    setRunning(false);
    // Calcolo punti
    let base = difficulty === 'easy' ? 100 : difficulty === 'medium' ? 250 : 500;
    let bonus = Math.max(0, Math.floor(base * (1 - timer / 120)));
    let total = base + bonus;
    setPoints(total);
    setScore(score + total);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Puzzle in corso</Text>
      <Text style={styles.timer}>⏱ {timer}s</Text>
      <PuzzleBoard size={difficulty === 'easy' ? 3 : difficulty === 'medium' ? 5 : 7} onComplete={handleComplete} />
      <TouchableOpacity style={styles.pauseBtn} onPress={() => setRunning((r) => !r)}>
        <Text style={styles.pauseText}>{running ? 'Pausa' : 'Riprendi'}</Text>
      </TouchableOpacity>
      {completed && (
        <View style={styles.completeBox}>
          <CongratsAnimation />
          <Text style={styles.completeText}>Tempo: {timer}s</Text>
          <Text style={styles.completeText}>Punti: {points}</Text>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>Torna al menu</Text>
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
    backgroundColor: '#fff3e0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f57c00',
    marginBottom: 20,
  },
  timer: {
    fontSize: 18,
    color: '#333',
    marginBottom: 8,
  },
  pauseBtn: {
    backgroundColor: '#4a90e2',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 24,
    marginTop: 8,
  },
  pauseText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  completeBox: {
    marginTop: 24,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  completeText: {
    fontSize: 20,
    color: '#4caf50',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  backBtn: {
    backgroundColor: '#ff9800',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 24,
    marginTop: 8,
  },
  backText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default GameScreen;
