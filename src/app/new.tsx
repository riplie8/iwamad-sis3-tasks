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
    router.replace('/');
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
        <Text style={styles.eyebrow}>NEW TASK</Text>
        <Text style={styles.heading}>What needs your attention?</Text>
        <Text style={styles.label}>Title</Text>
        <TextInput
          accessibilityLabel="Task title"
          autoFocus
          maxLength={80}
          onChangeText={handleTitleChange}
          onSubmitEditing={handleSave}
          placeholder="For example, finish the reading"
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
          placeholder="Add a useful detail"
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
    padding: 20,
    paddingBottom: 40,
  },
  eyebrow: {
    color: '#6677AA',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  heading: {
    color: '#14203A',
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 28,
  },
  label: {
    color: '#253250',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#CBD3E5',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    color: '#14203A',
    fontSize: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 20,
  },
  inputError: {
    borderColor: '#C7384F',
    marginBottom: 6,
  },
  error: {
    color: '#B4233A',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 18,
  },
  notesInput: {
    minHeight: 130,
  },
  actions: {
    gap: 12,
    marginTop: 6,
  },
});
