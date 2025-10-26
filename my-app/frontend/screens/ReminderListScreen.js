// screens/ReminderListScreen.js
import React, { useEffect, useState } from "react";
import { View, FlatList, Button } from "react-native";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db, auth } from "../services/firebase";
import ReminderItem from "../components/ReminderItem";

export default function ReminderListScreen({ navigation }) {
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "reminders"),
      where("userId", "==", auth.currentUser.uid)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setReminders(items);
    });

    return () => unsub();
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Button
        title="Create Reminder"
        onPress={() => navigation.navigate("CreateReminder")}
      />
      <FlatList
        data={reminders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ReminderItem reminder={item} />}
      />
    </View>
  );
}
