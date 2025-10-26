// components/ReminderItem.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ReminderItem({ reminder }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{reminder.title}</Text>
      <Text style={styles.time}>
        {reminder.scheduledAt?.toDate().toLocaleString()}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    backgroundColor: "#f0f0f0",
    marginVertical: 8,
    borderRadius: 8,
  },
  title: { fontSize: 18, fontWeight: "bold" },
  time: { fontSize: 14, color: "#555" },
});
