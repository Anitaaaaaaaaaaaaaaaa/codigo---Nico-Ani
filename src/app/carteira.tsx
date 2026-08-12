import { useEffect, useState } from "react";

import {
  Alert,
  Button,
  Text,
  View,
  ScrollView,
} from "react-native";

import {
  getVaccinations,
  Vaccination,
} from "../services/vacinas";

import {
  uploadVaccinationCard,
} from "../services/storage";

const vaccineNames: Record<string, string> = {
  influenza: "Gripe / Influenza",
  pneumococcal: "Pneumocócica",
  tetanus: "Tétano",
  hepatitis_b: "Hepatite B",
};

export default function Carteira() {
  const [vaccinations, setVaccinations] =
    useState<Vaccination[]>([]);

  async function loadVaccinations() {
    try {
      const data =
        await getVaccinations();

      setVaccinations(data);
    } catch (error) {
      console.error(error);

      Alert.alert(
        "Erro",
        "Não foi possível carregar as vacinas."
      );
    }
  }

  useEffect(() => {
    loadVaccinations();
  }, []);

  async function handleUpload() {
    try {
      const path =
        await uploadVaccinationCard();

      if (!path) {
        return;
      }

      Alert.alert(
        "Carteira salva",
        "A foto da carteira foi armazenada com sucesso."
      );
    } catch (error) {
      console.error(error);

      Alert.alert(
        "Erro",
        "Não foi possível salvar a foto."
      );
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 20,
        gap: 15,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
        }}
      >
        💉 Minha Carteira
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#666",
        }}
      >
        Histórico de vacinação
      </Text>

      {vaccinations.length === 0 && (
        <Text>
          Nenhuma vacinação registrada.
        </Text>
      )}

      {vaccinations.map(
        (vaccination) => (
          <View
            key={vaccination.id}
            style={{
              borderWidth: 1,
              borderColor: "#ddd",
              borderRadius: 12,
              padding: 15,
              gap: 5,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
              }}
            >
              {
                vaccineNames[
                  vaccination.vaccine_type
                ]
              }
            </Text>

            <Text>
              Dose: {vaccination.dose_number}
            </Text>

            <Text>
              Aplicação:{" "}
              {vaccination.application_date}
            </Text>

            {vaccination.next_dose_date && (
              <Text>
                Próxima dose:{" "}
                {vaccination.next_dose_date}
              </Text>
            )}

            <Text>
              Status:{" "}
              {vaccination.status === "taken"
                ? "✓ Tomada"
                : "⚠ Pendente"}
            </Text>
          </View>
        )
      )}

      <View
        style={{
          marginTop: 20,
          gap: 10,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          📷 Carteira física
        </Text>

        <Text>
          Faça uma cópia digital da sua
          carteira de vacinação.
        </Text>

        <Button
          title="Adicionar foto da carteira"
          onPress={handleUpload}
        />
      </View>
    </ScrollView>
  );
}