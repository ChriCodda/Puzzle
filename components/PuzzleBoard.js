import { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

// PuzzleBoard: logica drag-and-drop semplificata
// pieces: array di pezzi (placeholder)
const createPieces = (size) => {
  // Genera pezzi con posizione random
  const pieces = [];
  for (let i = 0; i < size * size; i++) {
    pieces.push({
      id: i,
      position: { x: Math.random() * 200, y: Math.random() * 200 },
      correct: false,
    });
  }
  return pieces;
};

const PuzzleBoard = ({ size = 3, onComplete }) => {
  const [pieces, setPieces] = useState(createPieces(size));
  const [completed, setCompleted] = useState(false);

  // Placeholder: considera completato se tutti i pezzi sono "corretti"
  useEffect(() => {
    if (pieces.every((p) => p.correct)) {
      setCompleted(true);
      onComplete && onComplete();
    }
  }, [pieces, onComplete]);

  // Drag-and-drop semplificato
  // TODO: Implementare logica reale

  return (
    <View style={styles.board}>
      {pieces.map((piece) => (
        <Animated.View
          key={piece.id}
          style={[styles.piece, { left: piece.position.x, top: piece.position.y }]}
        >
          <Text>{piece.id + 1}</Text>
        </Animated.View>
      ))}
      {completed && <Text style={styles.complete}>Completato!</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  board: {
    width: 320,
    height: 320,
    backgroundColor: '#eee',
    borderRadius: 16,
    marginVertical: 16,
    position: 'relative',
    alignSelf: 'center',
  },
  piece: {
    width: 40,
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 8,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  complete: {
    position: 'absolute',
    top: 140,
    left: 80,
    fontSize: 24,
    color: '#4caf50',
    fontWeight: 'bold',
  },
});

export default PuzzleBoard;
