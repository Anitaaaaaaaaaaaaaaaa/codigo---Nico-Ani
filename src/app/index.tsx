import { Button, Text, View } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        gap: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        💉 Carteira de Vacinação
      </Text>

      <Text
        style={{
          fontSize: 16,
          textAlign: "center",
        }}
      >
        Tenha suas vacinas organizadas em um só lugar.
      </Text>

      <Button
        title="💉 Registrar vacinação"
        onPress={() => router.push("/nova")}
      />

      <Button
        title="📋 Minha carteira"
        onPress={() => router.push("/carteira")}
      />
    </View>
  );
}