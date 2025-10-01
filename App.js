import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import MyButton from './MyButton';
import MyText from './MyText';

export default function App() {
  return (
    <View style={styles.container}>
      <MyText text="Eu disse: Eu quero meu beneficio se nao eu vou derrubar tudo dentro do crás!" color="white"/>
      <MyButton />
      <MyText text="Que texto é esse engraçado?"/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'lightblue',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
