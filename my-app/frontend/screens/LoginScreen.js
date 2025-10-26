// screens/LoginScreen.js
import React, { useEffect } from "react";
import { View, Text, Button } from "react-native";
import { loginAnonymously } from "../services/firebase";

export default function LoginScreen({ navigation }) {
  async function handleLogin() {
    await loginAnonymously();
    navigation.replace("Reminders");
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 20, marginBottom: 20 }}>Login</Text>
      <Button title="Login Anonymously" onPress={handleLogin} />
    </View>
  );
}
