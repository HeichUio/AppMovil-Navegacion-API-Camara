import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import ApiScreen from "./src/screens/ApiScreen";
import CameraScreen from "./src/screens/CameraScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Inicio" }} />
        <Stack.Screen name="Api" component={ApiScreen} options={{ title: "Información API" }} />
        <Stack.Screen name="Camera" component={CameraScreen} options={{ title: "Cámara" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
