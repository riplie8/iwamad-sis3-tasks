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
          <Text style={styles.eyebrow}>TASK MANAGER</Text>
          <Text style={styles.heading}>Keep today manageable.</Text>
          <Text style={styles.intro}>
            Create a task, tap it for details, or swipe left to delete it.
          </Text>
          <AppButton label="Add a task" onPress={() => router.push('/new')} />
          <View style={styles.countRow}>
            <Text style={styles.sectionTitle}>Your tasks</Text>
            <Text style={styles.count}>{tasks.length}</Text>
          </View>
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
    padding: 20,
    paddingBottom: 40,
  },
  emptyList: {
    flexGrow: 1,
  },
  header: {
    gap: 10,
    marginBottom: 8,
  },
  eyebrow: {
    color: '#6677AA',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1.6,
  },
  heading: {
    color: '#14203A',
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
  },
  intro: {
    color: '#59647B',
    fontSize: 16,
    lineHeight: 23,
    marginBottom: 8,
  },
  countRow: {
    marginTop: 14,
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: '#14203A',
    fontSize: 20,
    fontWeight: '800',
  },
  count: {
    minWidth: 32,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 99,
    overflow: 'hidden',
    backgroundColor: '#E9EEFF',
    color: '#2855D9',
    textAlign: 'center',
    fontWeight: '800',
  },
  emptyState: {
    flex: 1,
    minHeight: 220,
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#B8C3DF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyTitle: {
    color: '#24314F',
    fontSize: 19,
    fontWeight: '800',
  },
  emptyText: {
    color: '#6D7890',
    fontSize: 15,
    marginTop: 6,
  },
});
