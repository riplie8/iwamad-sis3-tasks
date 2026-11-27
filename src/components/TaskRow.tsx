import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Task } from '@/data/tasks';

type TaskRowProps = {
  task: Task;
  onPress: () => void;
};

export default function TaskRow({ task, onPress }: TaskRowProps) {
  return (
    <Pressable
      accessibilityHint="Opens task details"
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.numberBadge}>
        <Text style={styles.number}>{task.id}</Text>
      </View>
      <View style={styles.copy}>
        <Text numberOfLines={1} style={styles.title}>
          {task.title}
        </Text>
        <Text numberOfLines={1} style={styles.notes}>
          {task.notes || 'No notes'}
        </Text>
      </View>
      <Text accessibilityElementsHidden style={styles.chevron}>
        ›
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 76,
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DDE3F2',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#172A5B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardPressed: {
    backgroundColor: '#F2F5FF',
    borderColor: '#A8B8E8',
    transform: [{ scale: 0.99 }],
  },
  numberBadge: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#E9EEFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    color: '#2855D9',
    fontSize: 15,
    fontWeight: '800',
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: '#14203A',
    fontSize: 17,
    fontWeight: '700',
  },
  notes: {
    color: '#667085',
    fontSize: 14,
  },
  chevron: {
    color: '#7A8AB5',
    fontSize: 28,
    lineHeight: 30,
  },
});
