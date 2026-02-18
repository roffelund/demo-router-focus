import { useMountedComponents } from "@/hooks/MountedComponentsContext";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export function MountedComponentsList() {
  const { mountedComponents } = useMountedComponents();

  if (mountedComponents.length === 0) {
    return null;
  }

  console.log(
    "Mounted Components:",
    JSON.stringify(mountedComponents, null, 2),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        📊 Currently Mounted ({mountedComponents.length})
      </Text>
      <ScrollView style={styles.list} nestedScrollEnabled>
        {mountedComponents.map((component) => (
          <View key={component.name} style={styles.item}>
            <Text style={styles.name}>{component.name}</Text>
            <View style={styles.badge}>
              <Text
                style={[styles.status, component.isFocused && styles.focused]}
              >
                {component.isFocused ? "👁️ Focused" : "🔲 Blurred"}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff3e0",
    borderTopWidth: 2,
    borderTopColor: "#ff9800",
    flex: 1,
  },
  title: {
    fontSize: 12,
    fontWeight: "700",
    color: "#e65100",
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ffb74d",
  },
  list: {
    flex: 1,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#ffe0b2",
  },
  name: {
    fontSize: 12,
    fontWeight: "600",
    color: "#bf360c",
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: "rgba(255, 152, 0, 0.2)",
  },
  status: {
    fontSize: 11,
    color: "#ff6f00",
    fontWeight: "500",
  },
  focused: {
    color: "#d84315",
    fontWeight: "700",
  },
});
