import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import PieceList from './PieceList';

// PuzzleBoard: drag-and-drop fluido con Reanimated, lista laterale
const createPieces = (size, puzzleImg) => {
  // Genera pezzi con immagini e posizione iniziale
  const pieces = [];
  for (let i = 0; i < size * size; i++) {
    pieces.push({
      id: i,
      image: puzzleImg,
      position: { x: 0, y: 0 },
      placed: false,
    });
  }
  return pieces;
};

const PuzzleBoard = ({ size = 3, onComplete, puzzleImg, theme }) => {
  const [pieces, setPieces] = useState(createPieces(size, puzzleImg));
  const [completed, setCompleted] = useState(false);
  const [selected, setSelected] = useState(null);

  // Gestione posizionamento
  const handlePick = (piece) => setSelected(piece);
  const handleDrop = (index) => {
    if (selected) {
      const newPieces = pieces.map((p, i) =>
        i === index ? { ...selected, placed: true, position: { x: 0, y: 0 } } : p
      );
      setPieces(newPieces);
      setSelected(null);
    }
  };

  useEffect(() => {
    if (pieces.every((p) => p.placed)) {
      setCompleted(true);
      onComplete && onComplete();
    }
  }, [pieces]);

  // Sfondo dinamico
  const boardBg = theme === 'blue' ? '#e1f5fe' : theme === 'orange' ? '#fff3e0' : '#eee';

  return (
    <View style={styles.row}>
      <PieceList pieces={pieces.filter((p) => !p.placed)} onPick={handlePick} />
      <View style={[styles.board, { backgroundColor: boardBg }]}> 
        {[...Array(size * size)].map((_, idx) => {
          const piece = pieces[idx];
          return (
            <Animated.View
              key={idx}
              style={[styles.piece, { left: (idx % size) * 60, top: Math.floor(idx / size) * 60 }]}
              onTouchEnd={() => handleDrop(idx)}
            >
              {piece && piece.placed && (
                <Text style={styles.pieceText}>✔</Text>
              )}
            </Animated.View>
          );
        })}
        {completed && <Text style={styles.complete}>Completato!</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  board: {
    width: 320,
    height: 320,
    borderRadius: 16,
    marginVertical: 16,
    position: 'relative',
    alignSelf: 'center',
    flexWrap: 'wrap',
    flexDirection: 'row',
    backgroundColor: '#eee',
  },
  piece: {
    width: 60,
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 8,
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  pieceText: {
    fontSize: 24,
    color: '#4caf50',
    fontWeight: 'bold',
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
