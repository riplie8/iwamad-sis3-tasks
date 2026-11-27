import { router } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import AppButton from '@/components/AppButton';
import TaskRow from '@/components/TaskRow';
import { useTasks } from '@/context/TasksContext';

export default function TasksScreen() {
  const { tasks, deleteTask } = useTasks();

  return (
    <FlatList
      contentContainerStyle={[styles.list, tasks.length === 0 && styles.emptyList]}
      data={tasks}
      keyExtractor={(task) => String(task.id)}
      keyboardShouldPersistTaps="handled"
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.intro}>
            Swipe left on a task to delete it.
          </Text>
          <AppButton label="Add a task" onPress={() => router.push('/new')} />
          <Text style={styles.sectionTitle}>Tasks ({tasks.length})</Text>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>Nothing on your list</Text>
          <Text style={styles.emptyText}>Add a task when you are ready.</Text>
        </View>
      }
      renderItem={({ item }) => (
        <TaskRow
          task={item}
          onDelete={() => deleteTask(item.id)}
          onPress={() =>
            router.push({ pathname: '/tasks/[id]', params: { id: item.id } })
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  emptyList: {
    flexGrow: 1,
  },
  header: {
    marginBottom: 12,
  },
  intro: {
    color: '#555555',
    fontSize: 14,
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#222222',
    fontSize: 18,
    fontWeight: '600',
    marginTop: 24,
    marginBottom: 2,
  },
  emptyState: {
    flex: 1,
    minHeight: 180,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  emptyTitle: {
    color: '#222222',
    fontSize: 18,
    fontWeight: '600',
  },
  emptyText: {
    color: '#666666',
    fontSize: 15,
    marginTop: 6,
  },
});
