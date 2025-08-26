
import { Platform, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/ThemedText.tsx';
import { ThemedView } from '@/components/ThemedView.tsx';

export default function HomeScreen() {
  return (
    <ThemedView style={{ flex: 1, paddingHorizontal:24, paddingVertical: 40 }}>
      <ThemedText type="title">Login</ThemedText>

    </ThemedView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
