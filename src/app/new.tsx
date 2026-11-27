import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import AppButton from '@/components/AppButton';
import { useTasks } from '@/context/TasksContext';

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (title.trim().length === 0) {
      setError('Enter a title before saving.');
      return;
    }

    addTask(title, notes);
    router.dismissTo('/');
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (error.length > 0 && value.trim().length > 0) {
      setError('');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.keyboardView}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.heading}>Add a new task</Text>
        <Text style={styles.label}>Title</Text>
        <TextInput
          accessibilityLabel="Task title"
          autoFocus
          maxLength={80}
          onChangeText={handleTitleChange}
          onSubmitEditing={handleSave}
          placeholder="For example, play chess today"
          returnKeyType="done"
          style={[styles.input, error.length > 0 && styles.inputError]}
          value={title}
        />
        {error.length > 0 && (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            {error}
          </Text>
        )}

        <Text style={styles.label}>Notes (optional)</Text>
        <TextInput
          accessibilityLabel="Task notes"
          maxLength={240}
          multiline
          onChangeText={setNotes}
          placeholder="Any extra details"
          style={[styles.input, styles.notesInput]}
          textAlignVertical="top"
          value={notes}
        />

        <View style={styles.actions}>
          <AppButton label="Save task" onPress={handleSave} />
          <AppButton
            label="Cancel"
            onPress={() => router.back()}
            variant="secondary"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  heading: {
    color: '#111111',
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 24,
  },
  label: {
    color: '#222222',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#BBBBBB',
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
    color: '#111111',
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
  },
  inputError: {
    borderColor: '#D32F2F',
    marginBottom: 6,
  },
  error: {
    color: '#D32F2F',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 18,
  },
  notesInput: {
    minHeight: 110,
  },
  actions: {
    gap: 12,
    marginTop: 6,
  },
});
