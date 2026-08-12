import { Stack } from "expo-router";
import { useEffect } from "react";

import { configureNotifications } from "../services/notifications";

export default function RootLayout() {
  useEffect(() => {
    configureNotifications();
  }, []);

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Carteira de Vacinação",
        }}
      />

      <Stack.Screen
        name="login"
        options={{
          title: "Entrar",
        }}
      />

      <Stack.Screen
        name="carteira"
        options={{
          title: "Minha Carteira",
        }}
      />

      <Stack.Screen
        name="nova"
        options={{
          title: "Nova Vacinação",
        }}
      />

      <Stack.Screen
        name="explore"
        options={{
          title: "Explorar",
        }}
      />
    </Stack>
  );
}