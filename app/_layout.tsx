import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, TouchableOpacity } from "react-native";
import "react-native-reanimated";

import { MountedComponentsProvider } from "@/hooks/MountedComponentsContext";
import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();

  return (
    <MountedComponentsProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="modal"
            options={{
              presentation: "modal",
              title: "Component Lifecycle Modal",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => router.back()}
                  style={{ paddingRight: 16 }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      color: "#2196F3",
                      fontWeight: "600",
                    }}
                  >
                    Close
                  </Text>
                </TouchableOpacity>
              ),
            }}
          />
          <Stack.Screen
            name="(nestedModal)"
            options={{
              presentation: "pageSheet",
              title: "Component Lifecycle Modal",
            }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </MountedComponentsProvider>
  );
}
