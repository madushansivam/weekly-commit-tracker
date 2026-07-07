import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, Pressable } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@commitments_data';

const initialCommitments = [
  { id: '1', text: 'Publish one piece of content', done: false },
  { id: '2', text: 'Kill 2 of 3 Hēlapidi engines, keep one', done: false },
  { id: '3', text: 'Book the CLF-C02 exam date', done: false },
  { id: '4', text: 'Fix the Behance typo + finish SEO checklist', done: false },
  { id: '5', text: 'Write the 90-day post-grad plan', done: false },
  { id: '6', text: 'Put a real number on the relocation goal', done: false },
];

export default function App() {
  const [commitments, setCommitments] = useState(initialCommitments);

  // 1. Load data from AsyncStorage when the app starts up
  useEffect(() => {
    const loadSavedCommitments = async () => {
      try {
        const savedData = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedData !== null) {
          setCommitments(JSON.parse(savedData));
        }
      } catch (error) {
        console.error("Failed to load commitments from storage:", error);
      }
    };

    loadSavedCommitments();
  }, []);

  // 2. Toggle state and write the new array straight to AsyncStorage
  const toggleDone = async (id) => {
    const updatedCommitments = commitments.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    );
    
    setCommitments(updatedCommitments);

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedCommitments));
    } catch (error) {
      console.error("Failed to save commitments to storage:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>This Week</Text>
      <FlatList
        data={commitments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => toggleDone(item.id)} style={styles.row}>
            <Text style={styles.checkbox}>{item.done ? '☑' : '☐'}</Text>
            <Text style={[styles.text, item.done && styles.done]}>
              {item.text}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 60, paddingHorizontal: 20, backgroundColor: '#111' },
  header: { fontSize: 24, fontWeight: '700', color: '#fff', marginBottom: 20 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#333' },
  checkbox: { fontSize: 20, color: '#fff', marginRight: 12 },
  text: { fontSize: 16, color: '#fff', flexShrink: 1 },
  done: { textDecorationLine: 'line-through', color: '#777' },
});