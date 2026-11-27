import { Stack, router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import AppButton from '@/components/AppButton';
import { useTasks } from '@/context/TasksContext';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask } = useTasks();
  const taskId = Number(id);
  const task = tasks.find((item) => item.id === taskId);

  if (task === undefined) {
    return (
      <View style={styles.centered}>
        <Stack.Screen options={{ title: 'Task Not Found' }} />
        <Text style={styles.errorCode}>404</Text>
        <Text style={styles.missingTitle}>Task not found</Text>
        <Text style={styles.missingText}>
          There is no task with the id “{id}”. It may have been deleted.
        </Text>
        <AppButton label="Back to tasks" onPress={() => router.replace('/')} />
      </View>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    router.replace('/');
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: task.title }} />
      <Text style={styles.eyebrow}>TASK {task.id}</Text>
      <Text style={styles.title}>{task.title}</Text>

      <View style={styles.notesCard}>
        <Text style={styles.notesLabel}>Notes</Text>
        <Text style={styles.notes}>{task.notes || 'No notes were added.'}</Text>
      </View>

      <Text style={styles.deleteHint}>
        You can also delete this task by swiping it left on the task list.
      </Text>
      <AppButton label="Delete task" onPress={handleDelete} variant="danger" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyebrow: {
    color: '#6677AA',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  title: {
    color: '#14203A',
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '800',
    marginTop: 8,
    marginBottom: 24,
  },
  notesCard: {
    minHeight: 150,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DDE3F2',
    backgroundColor: '#FFFFFF',
    padding: 18,
  },
  notesLabel: {
    color: '#6677AA',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 10,
  },
  notes: {
    color: '#33405C',
    fontSize: 17,
    lineHeight: 25,
  },
  deleteHint: {
    color: '#68738A',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 'auto',
    marginBottom: 12,
    paddingTop: 32,
  },
  errorCode: {
    color: '#AAB6D2',
    fontSize: 54,
    fontWeight: '900',
  },
  missingTitle: {
    color: '#14203A',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 8,
  },
  missingText: {
    color: '#68738A',
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
});
