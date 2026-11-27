import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import AppButton from '@/components/AppButton';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.code}>404</Text>
      <Text style={styles.title}>Page not found</Text>
      <Text style={styles.message}>
        This address does not match a screen in the task manager.
      </Text>
      <AppButton label="Back to tasks" onPress={() => router.dismissTo('/')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  code: {
    color: '#777777',
    fontSize: 40,
    fontWeight: '600',
  },
  title: {
    color: '#111111',
    fontSize: 22,
    fontWeight: '600',
    marginTop: 8,
  },
  message: {
    color: '#666666',
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
});
