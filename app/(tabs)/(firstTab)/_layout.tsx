import { Stack } from "expo-router";

export default function HomeStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "First Tab Index",
        }}
      />
      <Stack.Screen
        name="nestedScreenOne"
        options={{
          title: "Nested Screen One",
          presentation: "card",
        }}
      />
      <Stack.Screen
        name="nestedScreenTwo"
        options={{
          title: "Nested Screen Two",
          presentation: "card",
        }}
      />
    </Stack>
  );
}
