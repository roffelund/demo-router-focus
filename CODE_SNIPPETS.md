# Reusable Code Snippets

Copy-paste these into your own projects to replicate the lifecycle tracking functionality.

## 1. Lifecycle Tracking Hook

```tsx
// hooks/useLifecycleTracking.ts
import { useEffect, useRef } from "react";
import { useFocusEffect } from "@react-navigation/native";

export function useLifecycleTracking(componentName: string) {
  const renderCountRef = useRef(0);
  renderCountRef.current++;

  useEffect(() => {
    console.log(`[${componentName}] Component MOUNTED`);
    return () => {
      console.log(`[${componentName}] Component UNMOUNTED`);
    };
  }, [componentName]);

  useFocusEffect(() => {
    console.log(
      `[${componentName}] Screen FOCUSED (render #${renderCountRef.current})`,
    );
    return () => {
      console.log(`[${componentName}] Screen BLURRED`);
    };
  });

  return renderCountRef.current;
}
```

**Usage in any component:**

```tsx
const renderCount = useLifecycleTracking("MyScreen");
```

---

## 2. Component Status Indicator

```tsx
// components/ComponentStatus.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface ComponentStatusProps {
  componentName: string;
  renderCount: number;
}

export function ComponentStatus({
  componentName,
  renderCount,
}: ComponentStatusProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{componentName}</Text>
      <Text style={styles.badge}>Render #{renderCount}</Text>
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
  badge: {
    fontSize: 12,
    color: "#558b2f",
    marginTop: 4,
  },
  status: {
    fontSize: 13,
    color: "#33691e",
    marginTop: 4,
    fontWeight: "500",
  },
});
```

---

## 3. Advanced: Lifecycle Tracker with Data

```tsx
// hooks/useLifecycleTracker.ts
import { useEffect, useRef } from "react";
import { useFocusEffect } from "@react-navigation/native";

interface LifecycleData {
  mountCount: number;
  focusCount: number;
  blurCount: number;
  lastFocusTime: number | null;
  lastBlurTime: number | null;
}

export function useLifecycleTracker(screenName: string): LifecycleData {
  const dataRef = useRef<LifecycleData>({
    mountCount: 0,
    focusCount: 0,
    blurCount: 0,
    lastFocusTime: null,
    lastBlurTime: null,
  });

  useEffect(() => {
    dataRef.current.mountCount++;
    console.log(
      `✅ [${screenName}] Mounted (total: ${dataRef.current.mountCount})`,
    );

    return () => {
      console.log(`❌ [${screenName}] Unmounted`);
    };
  }, [screenName]);

  useFocusEffect(() => {
    dataRef.current.focusCount++;
    dataRef.current.lastFocusTime = Date.now();
    console.log(
      `👁️ [${screenName}] Focused (total: ${dataRef.current.focusCount})`,
    );

    return () => {
      dataRef.current.blurCount++;
      dataRef.current.lastBlurTime = Date.now();
      console.log(
        `🔲 [${screenName}] Blurred (total: ${dataRef.current.blurCount})`,
      );
    };
  });

  return dataRef.current;
}
```

---

## 4. Enhanced Hook: With Performance Timing

```tsx
// hooks/usePerformanceTracking.ts
import { useEffect, useRef } from "react";
import { useFocusEffect } from "@react-navigation/native";

export function usePerformanceTracking(componentName: string) {
  const mountTimeRef = useRef<number>(0);
  const renderCountRef = useRef(0);
  renderCountRef.current++;

  useEffect(() => {
    mountTimeRef.current = performance.now();
    console.log(
      `✅ [${componentName}] MOUNTED at ${mountTimeRef.current.toFixed(2)}ms`,
    );

    return () => {
      const unmountTime = performance.now();
      const lifespan = unmountTime - mountTimeRef.current;
      console.log(
        `❌ [${componentName}] UNMOUNTED after ${lifespan.toFixed(2)}ms`,
      );
    };
  }, [componentName]);

  useFocusEffect(() => {
    console.log(`👁️ [${componentName}] FOCUSED`);
    return () => {
      console.log(`🔲 [${componentName}] BLURRED`);
    };
  });

  return {
    renderCount: renderCountRef.current,
    mountTime: mountTimeRef.current,
  };
}
```

---

## 5. Tab Navigation Example

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        // This unmounts inactive tabs
        lazy: true,
        // Or use: sceneContainerStyle: { display: 'none' } for inactive tabs
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          // other options
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          // other options
        }}
      />
    </Tabs>
  );
}
```

---

## 6. Stack Navigation Example

```tsx
// app/home/_layout.tsx
import { Stack } from "expo-router";

export default function HomeLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="details"
        options={{
          title: "Details",
          presentation: "card",
        }}
      />
    </Stack>
  );
}
```

---

## 7. Modal Navigation Example

```tsx
// app/_layout.tsx
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="modal"
        options={{
          presentation: "modal",
          title: "Modal Screen",
        }}
      />
    </Stack>
  );
}
```

---

## 8. Screen with Lifecycle Demo

```tsx
// app/screen.tsx
import { useLifecycleTracking } from "@/hooks/useLifecycleTracking";
import { ComponentStatus } from "@/components/ComponentStatus";
import { ScrollView, View, Text, StyleSheet } from "react-native";

export default function MyScreen() {
  const renderCount = useLifecycleTracking("MyScreen");

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>My Screen</Text>
        <ComponentStatus componentName="MyScreen" renderCount={renderCount} />
        {/* Rest of screen */}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold" },
});
```

---

## 9. Conditional Mounting

```tsx
// Hook to track if component is currently mounted
import { useState, useEffect } from "react";

export function useMounted() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  return isMounted;
}

// Usage
function MyComponent() {
  const isMounted = useMounted();

  if (!isMounted) return null;

  return <Text>Component is mounted!</Text>;
}
```

---

## 10. Focus State Tracker

```tsx
// Hook to know if screen is currently in focus
import { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";

export function useIsFocused() {
  const [isFocused, setIsFocused] = useState(false);

  useFocusEffect(() => {
    setIsFocused(true);
    return () => setIsFocused(false);
  });

  return isFocused;
}

// Usage
function MyScreen() {
  const isFocused = useIsFocused();

  return <Text>{isFocused ? "Screen is visible" : "Screen is hidden"}</Text>;
}
```

---

## 11. Data Fetching on Focus

```tsx
// Common pattern: Fetch data when screen becomes focused
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";

export function MyScreen() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);

      // Fetch data when screen gains focus
      fetch("/api/data")
        .then((res) => res.json())
        .then((data) => setData(data))
        .finally(() => setLoading(false));

      // Cleanup when screen loses focus (optional)
      return () => {
        // Cancel requests, stop timers, etc.
      };
    }, []),
  );

  if (loading) return <Text>Loading...</Text>;
  return <Text>{JSON.stringify(data)}</Text>;
}
```

---

## 12. Prevent Going Back

```tsx
// Prevent back navigation in stack
import { useEffect } from "react";
import { useFocusEffect } from "@react-navigation/native";

export function MyScreen() {
  useFocusEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      if (e.data.action.type === "GO_BACK") {
        e.preventDefault();
        Alert.alert("Hold on!", "Are you sure?", [
          { text: "Don't leave", onPress: () => {} },
          { text: "Leave", onPress: () => navigation.dispatch(e.data.action) },
        ]);
      }
    });

    return unsubscribe;
  });

  return <Text>Screen with back prevention</Text>;
}
```

---

## Quick Reference: Common Patterns

| Need                | Solution                                 |
| ------------------- | ---------------------------------------- |
| Track mount/unmount | `useEffect`                              |
| Track focus/blur    | `useFocusEffect`                         |
| Know if focused now | `useFocused()` (from react-navigation)   |
| Run on every render | `renderCount` ref inside component       |
| Prevent back        | `navigation.addListener('beforeRemove')` |
| Pause on blur       | Use `useFocusEffect` to start/stop       |
| Fetch on focus      | `useFocusEffect` with cleanup            |

---

Feel free to copy and adapt these snippets for your own projects!
