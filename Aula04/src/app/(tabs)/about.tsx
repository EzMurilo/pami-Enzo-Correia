import { Text, View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.eyebrow}>SOBRE O PROJETO</Text>
        <Text style={styles.title}>Sticker Smash</Text>
        <Text style={styles.description}>
          Um editor simples para transformar fotos em imagens divertidas com adesivos.
        </Text>
        <View style={styles.divider} />
        <View style={styles.detailRow}>
          <Text style={styles.label}>Versão</Text>
          <Text style={styles.value}>1.0.0</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Plataforma</Text>
          <Text style={styles.value}>Expo SDK 58</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  content: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  eyebrow: {
    color: '#ffd33d',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '700',
    marginTop: 12,
  },
  description: {
    color: '#c4c7cc',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#454a52',
    marginVertical: 28,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  label: {
    color: '#aeb3bb',
    fontSize: 14,
  },
  value: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
