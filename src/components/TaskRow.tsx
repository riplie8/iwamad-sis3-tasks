import { Pressable, StyleSheet, Text, View } from 'react-native';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
} from 'react-native-reanimated';

import type { Task } from '@/data/tasks';

type TaskRowProps = {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
};

const enteringAnimation = FadeIn.duration(200);
const exitingAnimation = FadeOut.duration(200);
const layoutAnimation = LinearTransition.duration(200);

export default function TaskRow({ task, onPress, onDelete }: TaskRowProps) {
  return (
    <Animated.View
      entering={enteringAnimation}
      exiting={exitingAnimation}
      layout={layoutAnimation}
      style={styles.animatedRow}
    >
      <Swipeable
        friction={2}
        onSwipeableOpen={onDelete}
        overshootRight={false}
        renderRightActions={() => (
          <View accessibilityLabel={`Delete ${task.title}`} style={styles.deleteAction}>
            <Text style={styles.deleteText}>Delete</Text>
          </View>
        )}
        rightThreshold={56}
      >
        <Pressable
          accessibilityHint="Opens task details. Swipe left to delete."
          accessibilityRole="button"
          onPress={onPress}
          style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        >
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
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  animatedRow: {
    marginBottom: 10,
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#D32F2F',
  },
  card: {
    minHeight: 68,
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    backgroundColor: '#F9F9F9',
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardPressed: {
    backgroundColor: '#EAEAEA',
  },
  copy: {
    flex: 1,
  },
  title: {
    color: '#111111',
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 4,
  },
  notes: {
    color: '#666666',
    fontSize: 14,
  },
  chevron: {
    color: '#777777',
    fontSize: 24,
    marginLeft: 8,
  },
  deleteAction: {
    width: 80,
    minHeight: 68,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D32F2F',
  },
  deleteText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
