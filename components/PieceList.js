import { useState } from 'react';
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// PieceList: lista laterale dei pezzi da trascinare con anteprima ingrandita
const PieceList = ({ pieces, onPick }) => {
  const [preview, setPreview] = useState(null);

  const handlePress = (piece) => {
    setPreview(piece);
    onPick(piece);
  };

  return (
    <View style={styles.list}>
      {pieces.map((piece) => (
        <TouchableOpacity key={piece.id} onPress={() => handlePress(piece)}>
          <Image
            source={piece.image}
            style={styles.pieceImg}
          />
        </TouchableOpacity>
      ))}
      <Modal visible={!!preview} transparent animationType="fade">
        <View style={styles.previewOverlay}>
          <View style={styles.previewBox}>
            <Image source={preview?.image} style={styles.previewImg} />
            <Text style={styles.previewText}>Pezzo #{preview?.id + 1}</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setPreview(null)}>
              <Text style={styles.closeText}>Chiudi</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  list: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginRight: 12,
  },
  pieceImg: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginVertical: 4,
    backgroundColor: '#eee',
  },
  previewOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  previewImg: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#eee',
  },
  previewText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  closeBtn: {
    marginTop: 12,
    backgroundColor: '#4a90e2',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  closeText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default PieceList;
