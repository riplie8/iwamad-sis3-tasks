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
        <AppButton label="Back to tasks" onPress={() => router.dismissTo('/')} />
      </View>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    router.dismissTo('/');
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: task.title }} />
      <Text style={styles.title}>{task.title}</Text>

      <Text style={styles.notesLabel}>Notes</Text>
      <Text style={styles.notes}>{task.notes || 'No notes were added.'}</Text>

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
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  centered: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#111111',
    fontSize: 26,
    fontWeight: '600',
    marginBottom: 20,
  },
  notesLabel: {
    color: '#222222',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  notes: {
    color: '#444444',
    fontSize: 16,
    lineHeight: 23,
  },
  deleteHint: {
    color: '#666666',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 'auto',
    marginBottom: 12,
    paddingTop: 32,
  },
  errorCode: {
    color: '#777777',
    fontSize: 40,
    fontWeight: '600',
  },
  missingTitle: {
    color: '#111111',
    fontSize: 22,
    fontWeight: '600',
    marginTop: 8,
  },
  missingText: {
    color: '#666666',
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
});
