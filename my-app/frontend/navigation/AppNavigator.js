// navigation/AppNavigator.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";

import LoginScreen from "../screens/LoginScreen";
import ReminderListScreen from "../screens/ReminderListScreen";
import CreateReminderScreen from "../screens/CreateReminderScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Reminders" component={ReminderListScreen} />
        <Stack.Screen name="CreateReminder" component={CreateReminderScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
