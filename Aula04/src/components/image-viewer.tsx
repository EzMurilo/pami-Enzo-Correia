import { StyleSheet, Text, View } from 'react-native';
import { Image, type ImageSource } from 'expo-image';

type Props = {
  imgSource?: ImageSource;
  selectedImage?: string;
};

export default function ImageViewer({ imgSource, selectedImage }: Props) {
  if (selectedImage || imgSource) {
    return <Image source={selectedImage ? { uri: selectedImage } : imgSource} style={styles.image} />;
  }

  return (
    <View style={styles.placeholder}>
      <View style={styles.emojiRow}>
        <Text style={styles.sideEmoji}>💛</Text>
        <Text style={styles.mainEmoji}>😎</Text>
        <Text style={styles.sideEmoji}>✨</Text>
      </View>
      <Text style={styles.brand}>STICKER</Text>
      <Text style={styles.brandAccent}>SMASH</Text>
      <View style={styles.bottomEmoji}>
        <Text style={styles.sideEmoji}>🌈</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 320,
    height: 440,
    borderRadius: 18,
  },
  placeholder: {
    width: 320,
    height: 440,
    borderRadius: 18,
    backgroundColor: '#e8eee8',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  emojiRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    marginBottom: 26,
  },
  mainEmoji: {
    fontSize: 88,
  },
  sideEmoji: {
    fontSize: 38,
  },
  brand: {
    color: '#25292e',
    fontSize: 38,
    fontWeight: '900',
  },
  brandAccent: {
    color: '#d46b45',
    fontSize: 38,
    fontWeight: '900',
  },
  bottomEmoji: {
    position: 'absolute',
    bottom: 30,
    right: 34,
    transform: [{ rotate: '12deg' }],
  },
});
