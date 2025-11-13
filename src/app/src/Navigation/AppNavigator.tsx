import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../screens/Home";
import Coin_Screen from "../screens/Coin_Screen";

export type RootStackParamList = {
    Home: undefined;
    Coin_Screen: { coinId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: true,
                    headerStyle: { backgroundColor: "#000" },
                    headerTintColor: "#FFD700",
                    contentStyle: { backgroundColor: "#000" },
                }}
            >
                <Stack.Screen
                    name="Home"
                    component={Home}
                    options={{ title: "CriptoGrid" }}
                />
                <Stack.Screen
                    name="Coin_Screen"
                    component={Coin_Screen}
                    options={{ title: "Detalhes da Moeda" }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
