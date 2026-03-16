# Puzzle Game Expo

App mobile di puzzle compatibile iOS/Android, sviluppata con React Native + Expo.

## Funzionalità principali
- Schermata principale con titolo, pulsante GIOCA, impostazioni e rimozione pubblicità
- Selezione puzzle con griglia, difficoltà, sblocco tramite punti
- Puzzle interattivo drag-and-drop, timer, calcolo punti, animazione congratulazioni
- Sistema punti e sblocco puzzle, salvataggio dati con AsyncStorage
- Audio e musica con expo-av, impostazioni personalizzabili
- UI moderna, colorata, componenti riutilizzabili

## Struttura cartelle
- `/components`: componenti UI (IconButton, ModalSettings, PuzzleGrid, PuzzleBoard, AdRemoveScreen, CongratsAnimation)
- `/screens`: MainMenuScreen, PuzzleSelectScreen, GameScreen
- `/contexts`: AppContext per stato globale
- `/utils`: audio.js per gestione suoni
- `/assets/puzzles`: immagini placeholder puzzle

## Testing su iOS/Android
1. Assicurati di avere Expo Go installato sul dispositivo.
2. Avvia il progetto:
   ```sh
   npm start
   ```
3. Scansiona il QR code con Expo Go (iOS/Android) oppure usa `npm run ios`/`npm run android` per emulatore.

## Note
- Le immagini puzzle sono placeholder: sostituiscile con immagini reali in `/assets/puzzles`.
- Il sistema di acquisto è mock (non funzionale).
- Il drag-and-drop è semplificato, puoi migliorarlo con React Native Reanimated.

## Personalizzazione
- Modifica i temi, difficoltà, audio e logica puzzle secondo le tue esigenze.

---

Per domande o miglioramenti, consulta i commenti nei file sorgente.

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
