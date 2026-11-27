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
      <AppButton label="Back to tasks" onPress={() => router.replace('/')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  code: {
    color: '#AAB6D2',
    fontSize: 54,
    fontWeight: '900',
  },
  title: {
    color: '#14203A',
    fontSize: 24,
    fontWeight: '800',
    marginTop: 8,
  },
  message: {
    color: '#68738A',
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
});
