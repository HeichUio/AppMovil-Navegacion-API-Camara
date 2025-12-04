import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla de inicio</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Api")}
      >
        <Text style={styles.buttonText}>Ir a API</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Camera")}
      >
        <Text style={styles.buttonText}>Ir a Cámara</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, marginBottom: 40 },
  button: {
    width: "70%",
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 10,
    marginVertical: 10,
  },
  buttonText: { textAlign: "center", color: "white", fontSize: 18 },
});
