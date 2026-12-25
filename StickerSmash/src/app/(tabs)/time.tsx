import { useState, useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function TimeScreen() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = now.toLocaleTimeString('ru-RU');
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const dateString = `${day}_${month}_${year}`;

  return (
    <View style={styles.container}>
      <Text style={styles.timeText}>{timeString}</Text>
      <Text style={styles.dateText}>{dateString}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    color: '#ffd33d',
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  dateText: {
    color: '#fff',
    fontSize: 24,
  },
});
