import { Audio } from 'expo-av';

let soundObject = null;
let musicObject = null;

export const playSound = async (file) => {
  try {
    soundObject = new Audio.Sound();
    await soundObject.loadAsync(file);
    await soundObject.playAsync();
  } catch (error) {
    // Gestione errore
  }
};

export const playMusic = async (file, loop = true) => {
  try {
    musicObject = new Audio.Sound();
    await musicObject.loadAsync(file);
    await musicObject.setIsLoopingAsync(loop);
    await musicObject.playAsync();
  } catch (error) {
    // Gestione errore
  }
};

export const stopMusic = async () => {
  if (musicObject) {
    await musicObject.stopAsync();
    await musicObject.unloadAsync();
    musicObject = null;
  }
};

export const stopSound = async () => {
  if (soundObject) {
    await soundObject.stopAsync();
    await soundObject.unloadAsync();
    soundObject = null;
  }
};
