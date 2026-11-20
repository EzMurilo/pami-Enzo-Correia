import { Pressable, StyleSheet, Text } from 'react-native';
import { SymbolView, type AndroidSymbol } from 'expo-symbols';

type Props = {
  icon: { android: unknown; ios: string; web: AndroidSymbol };
  label: string;
  onPress: () => void;
};

export default function IconButton({ icon, label, onPress }: Props) {
  return (
    <Pressable style={styles.iconButton} onPress={onPress}>
      <SymbolView name={{ web: icon.web }} size={24} tintColor="#fff" />
      <Text style={styles.iconButtonLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  iconButton: { justifyContent: 'center', alignItems: 'center' },
  iconButtonLabel: { color: '#fff', marginTop: 12 },
});
