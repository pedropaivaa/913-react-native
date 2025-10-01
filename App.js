import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import MyButton from './MyButton';
import MyText from './MyText';

export default function App() {
  return (
    <View style={styles.container}>
      <MyText />
      <MyButton />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#878907',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
