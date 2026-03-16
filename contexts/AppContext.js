import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useEffect, useState } from 'react';

// Contesto globale per punteggio, impostazioni, sblocco puzzle
export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Stato globale
  const [score, setScore] = useState(0);
  const [settings, setSettings] = useState({
    sound: true,
    music: true,
    theme: 'default',
  });
  const [unlockedPuzzles, setUnlockedPuzzles] = useState([0]); // Indici puzzle sbloccati

  // Carica dati da AsyncStorage
  useEffect(() => {
    const loadData = async () => {
      const savedScore = await AsyncStorage.getItem('score');
      const savedSettings = await AsyncStorage.getItem('settings');
      const savedUnlocked = await AsyncStorage.getItem('unlockedPuzzles');
      if (savedScore) setScore(Number(savedScore));
      if (savedSettings) setSettings(JSON.parse(savedSettings));
      if (savedUnlocked) setUnlockedPuzzles(JSON.parse(savedUnlocked));
    };
    loadData();
  }, []);

  // Salva dati su AsyncStorage
  useEffect(() => {
    AsyncStorage.setItem('score', String(score));
    AsyncStorage.setItem('settings', JSON.stringify(settings));
    AsyncStorage.setItem('unlockedPuzzles', JSON.stringify(unlockedPuzzles));
  }, [score, settings, unlockedPuzzles]);

  return (
    <AppContext.Provider value={{ score, setScore, settings, setSettings, unlockedPuzzles, setUnlockedPuzzles }}>
      {children}
    </AppContext.Provider>
  );
};

// Utilizza AppProvider in App.js per fornire il contesto globale
