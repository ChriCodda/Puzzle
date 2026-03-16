import { useContext } from 'react';
import { Modal, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { AppContext } from '../contexts/AppContext';

// Modale impostazioni
const ModalSettings = ({ visible, onClose }) => {
  const { settings, setSettings } = useContext(AppContext);

  const toggleSound = () => setSettings({ ...settings, sound: !settings.sound });
  const toggleMusic = () => setSettings({ ...settings, music: !settings.music });
  const setTheme = (theme) => setSettings({ ...settings, theme });

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <Text style={styles.title}>Impostazioni</Text>
          <View style={styles.row}>
            <Text>Effetti Sonori</Text>
            <Switch value={settings.sound} onValueChange={toggleSound} />
          </View>
          <View style={styles.row}>
            <Text>Musica</Text>
            <Switch value={settings.music} onValueChange={toggleMusic} />
          </View>
          <View style={styles.row}>
            <Text>Sfondo</Text>
            <View style={styles.themeRow}>
              <TouchableOpacity style={[styles.themeBtn, { backgroundColor: '#fff' }]} onPress={() => setTheme('default')} />
              <TouchableOpacity style={[styles.themeBtn, { backgroundColor: '#e1f5fe' }]} onPress={() => setTheme('blue')} />
              <TouchableOpacity style={[styles.themeBtn, { backgroundColor: '#fff3e0' }]} onPress={() => setTheme('orange')} />
            </View>
          </View>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>Chiudi</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    width: 320,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  themeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginHorizontal: 4,
    borderWidth: 2,
    borderColor: '#ccc',
  },
  closeBtn: {
    marginTop: 24,
    backgroundColor: '#4a90e2',
    borderRadius: 12,
    paddingVertical: 10,
  },
  closeText: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
});

export default ModalSettings;
