import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { Slot, Stack } from "expo-router";

import "../styles/global.css";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(public)" />
      </Stack>
    </SafeAreaProvider>
  );
}
