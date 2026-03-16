import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { AppProvider } from './contexts/AppContext';

// Placeholder screens
import AdRemoveScreen from './components/AdRemoveScreen';
import GameScreen from './screens/GameScreen';
import MainMenuScreen from './screens/MainMenuScreen';
import PuzzleSelectScreen from './screens/PuzzleSelectScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="MainMenu">
          <Stack.Screen name="MainMenu" component={MainMenuScreen} options={{ headerShown: false }} />
          <Stack.Screen name="PuzzleSelect" component={PuzzleSelectScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Game" component={GameScreen} options={{ headerShown: false }} />
          <Stack.Screen name="AdRemove" component={AdRemoveScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}

// TODO: Implement global state, audio, animations, and screens
// TODO: Add comments and structure components
