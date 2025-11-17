import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "./src/screens/loginPage/Login";
import Register from "./src/screens/loginPage/Register";
import Home from "./src/screens/Home";      // ⬅️ ADICIONADO
import Profile from "./src/screens/Profile";
import Coin_Screen from "@/screens/Coin_Screen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Register"
          component={Register}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Home"
          component={Home}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Profile"
          component={Profile}
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="Coin_Screen"
          component={Coin_Screen}
          options={{headerShown: false}}
        />   

      </Stack.Navigator>
    </NavigationContainer>
  );
}
