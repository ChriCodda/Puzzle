import React from 'react';
import { Animated, StyleSheet, Text } from 'react-native';

// Animazione di congratulazioni (placeholder)
const CongratsAnimation = () => {
  // TODO: Migliora animazione con Reanimated
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <Animated.View style={[styles.box, { opacity: fadeAnim }]}> 
      <Text style={styles.text}>🎉 Complimenti! 🎉</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  box: {
    padding: 24,
    backgroundColor: '#4caf50',
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  text: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default CongratsAnimation;
