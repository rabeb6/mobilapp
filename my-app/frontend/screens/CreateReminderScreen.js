// screens/CreateReminderScreen.js
import React, { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import { registerForPushNotificationsAsync } from "../services/notifications";

export default function CreateReminderScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");

  async function handleSave() {
    const token = await registerForPushNotificationsAsync();

    await addDoc(collection(db, "reminders"), {
      userId: auth.currentUser.uid,
      title,
      scheduledAt: Timestamp.fromDate(new Date(time)), // expects "YYYY-MM-DD HH:mm"
      expoPushToken: token,
      createdAt: Timestamp.now(),
    });

    navigation.goBack();
  }

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Reminder Title</Text>
      <TextInput
        placeholder="e.g. Drink Water"
        value={title}
        onChangeText={setTitle}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          marginBottom: 20,
        }}
      />
      <Text>Reminder Time (YYYY-MM-DD HH:mm)</Text>
      <TextInput
        placeholder="2025-09-26 14:30"
        value={time}
        onChangeText={setTime}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          marginBottom: 20,
        }}
      />
      <Button title="Save Reminder" onPress={handleSave} />
    </View>
  );
}
