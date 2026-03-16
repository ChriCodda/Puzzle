import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import IconButton from '../components/IconButton';
import ModalSettings from '../components/ModalSettings';

// Schermata principale (Menu)
const MainMenuScreen = ({ navigation }) => {
  const [settingsVisible, setSettingsVisible] = useState(false);

  return (
    <View style={styles.container}>
      {/* Titolo stilizzato */}
      <Text style={styles.title}>Puzzle Game</Text>
      {/* Pulsante GIOCA */}
      <TouchableOpacity style={styles.playButton} onPress={() => navigation.navigate('PuzzleSelect')}>
        <Text style={styles.playText}>GIOCA</Text>
      </TouchableOpacity>
      {/* Icone impostazioni e rimuovi pubblicità */}
      <View style={styles.iconRow}>
        <IconButton
          name="settings"
          size={32}
          color="#4a90e2"
          onPress={() => setSettingsVisible(true)}
        />
        <IconButton
          name="ios-crown"
          size={32}
          color="#ffd700"
          onPress={() => navigation.navigate('AdRemove')}
        />
      </View>
      <ModalSettings visible={settingsVisible} onClose={() => setSettingsVisible(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4a90e2',
    marginBottom: 40,
    textAlign: 'center',
  },
  playButton: {
    backgroundColor: '#ff9800',
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 20,
  },
  playText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  iconRow: {
    flexDirection: 'row',
    position: 'absolute',
    top: 40,
    right: 24,
    gap: 16,
  },
});

export default MainMenuScreen;
