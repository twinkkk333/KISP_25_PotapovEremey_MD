import { Text, View, StyleSheet, Pressable } from 'react-native';
import { useState } from 'react';

export default function Index() {
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null);
  const emojis = ['😎', '🔥', '🚀', '💀', '💖'];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>StickerSmash</Text>

      <View style={styles.imageContainer}>
        <Text style={styles.placeholderText}>ФОТО</Text>
        {selectedEmoji && <Text style={styles.sticker}>{selectedEmoji}</Text>}
      </View>

      <Text style={styles.subtitle}>Выбери стикер:</Text>
      <View style={styles.emojiRow}>
        {emojis.map((emoji) => (
          <Pressable key={emoji} onPress={() => setSelectedEmoji(emoji)} style={styles.emojiButton}>
            <Text style={styles.emojiText}>{emoji}</Text>
          </Pressable>
        ))}
      </View>

      {selectedEmoji && (
        <Pressable onPress={() => setSelectedEmoji(null)} style={styles.resetButton}>
          <Text style={styles.resetText}>Убрать стикер</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  imageContainer: {
    width: 280,
    height: 320,
    borderRadius: 18,
    backgroundColor: '#3b4252',
    borderWidth: 2,
    borderColor: '#ffd33d',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  placeholderText: {
    color: '#8892b0',
    fontSize: 24,
    fontWeight: 'bold',
  },
  sticker: {
    position: 'absolute',
    fontSize: 72,
  },
  subtitle: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 10,
  },
  emojiRow: {
    flexDirection: 'row',
    gap: 12,
  },
  emojiButton: {
    backgroundColor: '#333840',
    padding: 10,
    borderRadius: 12,
  },
  emojiText: {
    fontSize: 28,
  },
  resetButton: {
    marginTop: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#ffd33d',
  },
  resetText: {
    color: '#25292e',
    fontWeight: 'bold',
  },
});
