import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, View } from 'react-native';

// IconButton: bottone icona generico
const IconButton = ({ name, size = 32, color = '#333', onPress, style }) => (
  <TouchableOpacity onPress={onPress} style={style}>
    <View>
      <Ionicons name={name} size={size} color={color} />
    </View>
  </TouchableOpacity>
);

export default IconButton;
