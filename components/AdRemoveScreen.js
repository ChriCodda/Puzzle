import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Schermata mock acquisto rimozione pubblicità
const AdRemoveScreen = ({ navigation }) => (
  <View style={styles.container}>
    <Text style={styles.title}>Rimuovi Pubblicità</Text>
    <Text style={styles.desc}>Acquista la versione senza pubblicità!</Text>
    <TouchableOpacity style={styles.buyBtn} onPress={() => navigation.goBack()}>
      <Text style={styles.buyText}>Acquista (mock)</Text>
    </TouchableOpacity>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 16,
  },
  desc: {
    fontSize: 16,
    color: '#333',
    marginBottom: 32,
  },
  buyBtn: {
    backgroundColor: '#ffd700',
    paddingVertical: 16,
    paddingHorizontal: 48,
    borderRadius: 24,
  },
  buyText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default AdRemoveScreen;
