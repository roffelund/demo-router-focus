import { Stack } from "expo-router";

export default function HomeStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: "Nested Modal Index",
        }}
      />
      <Stack.Screen
        name="Nested Modal Page"
        options={{
          title: "Nested Modal Page",
          presentation: "card",
        }}
      />
    </Stack>
  );
}
