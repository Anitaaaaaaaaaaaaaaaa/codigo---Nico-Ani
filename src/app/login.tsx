import { useState } from "react";

import {
  Alert,
  Button,
  Text,
  TextInput,
  View,
} from "react-native";

import { router } from "expo-router";

import { supabase } from "../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin() {
    if (!email || !password) {
      Alert.alert(
        "Atenção",
        "Informe e-mail e senha."
      );
      return;
    }

    supabase.auth
      .signInWithPassword({
        email: email,
        password: password,
      })
      .then(function (result) {
        if (result.error) {
          Alert.alert(
            "Erro",
            "E-mail ou senha incorretos."
          );
          return;
        }

        router.replace("/");
      })
      .catch(function () {
        Alert.alert(
          "Erro",
          "Não foi possível fazer login."
        );
      });
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        gap: 15,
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
          textAlign: "center",
        }}
      >
        Entre para acessar sua carteira
      </Text>

      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 8,
        }}
      />

      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 12,
          borderRadius: 8,
        }}
      />

      <Button
        title="Entrar"
        onPress={handleLogin}
      />
    </View>
  );
}
