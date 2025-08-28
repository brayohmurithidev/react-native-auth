import { Button,CircularProgress  } from '@expo/ui/jetpack-compose';
import {StyleSheet, Text} from 'react-native';

import {SafeAreaView} from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
      <SafeAreaView style={{ flex: 1, gap:20, backgroundColor: '#fff', paddingHorizontal:24 }}>
          <Text >Login</Text>
          <Button variant="default" >Edit Profile</Button>
          <CircularProgress progress={0.8} style={{width:100}} color="blue" elementColors={{ trackColor: '#cccccc' }}  />
      </SafeAreaView>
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
