import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface ComponentStatusProps {
  componentName: string;
}

export function ComponentStatus({ componentName }: ComponentStatusProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{componentName}</Text>
      <Text style={styles.status}>✓ Mounted</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#e8f5e9",
    borderColor: "#4caf50",
    borderWidth: 2,
    borderRadius: 8,
    padding: 12,
    marginVertical: 6,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2e7d32",
  },
  status: {
    fontSize: 13,
    color: "#33691e",
    marginTop: 4,
    fontWeight: "500",
  },
});
