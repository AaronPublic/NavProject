import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Image } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

export default function App({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{ uri: 'https://i.ytimg.com/vi/MhZrP9reNB0/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGH8gEyggMA8=&rs=AOn4CLDi-KIrKieAsjpxIyfrRy8NsFb6cw' }}
          style={{ width: 300, height: 220, marginTop: 30, borderRadius: 10, }}
        />
        <Text style={styles.Text}>Welcome to HomeScreen!</Text>
        <Button
          title="Back"
          onPress={() => navigation.navigate("Login")} />
        <StatusBar style="auto" />

        <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2DnplGNsWGmSwTXzXgAynWWv74o6zzYM8rQFhZv8PEKE1xVPc8gCTgWMnuwd77RFQ3Ik&usqp=CAU' }}
          style={{ width: 300, height: 220, marginTop: 30, borderRadius: 10, }}
        />
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Text: {
    fontSize: 25,
    marginBottom: 40,
    fontWeight: 'bold',
    color: '#333'
  }
});
