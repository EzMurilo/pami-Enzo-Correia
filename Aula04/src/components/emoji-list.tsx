import { FlatList, Pressable, StyleSheet, Text } from 'react-native';

const emojis = ['😀', '😎', '🥳', '😍', '🤩', '😺'];

type Props = {
  onSelect: (emoji: string) => void;
  onCloseModal: () => void;
};

export default function EmojiList({ onSelect, onCloseModal }: Props) {
  return (
    <FlatList
      data={emojis}
      numColumns={3}
      columnWrapperStyle={styles.row}
      renderItem={({ item }) => (
        <Pressable
          onPress={() => {
            onSelect(item);
            onCloseModal();
          }}
        >
          <Text style={styles.emoji}>{item}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  row: { justifyContent: 'space-around', marginBottom: 20 },
  emoji: { width: 100, height: 100, fontSize: 64, textAlign: 'center', textAlignVertical: 'center' },
});
