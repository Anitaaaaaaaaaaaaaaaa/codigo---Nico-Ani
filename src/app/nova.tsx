import { useState } from "react";

import {
  Alert,
  Button,
  Text,
  TextInput,
  ScrollView,
} from "react-native";

import {
  createVaccination,
  VaccineType,
} from "../services/vacinas";

import {
  scheduleVaccinationReminder,
} from "../services/notifications";

const vaccines = [
  {
    label: "Gripe / Influenza",
    value: "influenza",
  },
  {
    label: "Pneumocócica",
    value: "pneumococcal",
  },
  {
    label: "Tétano",
    value: "tetanus",
  },
  {
    label: "Hepatite B",
    value: "hepatitis_b",
  },
];

export default function NovaVacina() {
  const [selected, setSelected] =
    useState<VaccineType>("influenza");

  const [dose, setDose] = useState("1");

  const [date, setDate] = useState("");

  const [nextDate, setNextDate] =
    useState("");

  async function handleSave() {
    try {
      if (!date) {
        Alert.alert(
          "Atenção",
          "Informe a data da aplicação."
        );

        return;
      }

      if (!dose) {
        Alert.alert(
          "Atenção",
          "Informe o número da dose."
        );

        return;
      }

      const vaccination =
        await createVaccination({
          vaccine_type: selected,

          dose_number: Number(dose),

          application_date: date,

          next_dose_date:
            nextDate || null,

          status: "taken",

          notes: null,
        });

      if (nextDate) {
        const vaccineName =
          vaccines.find(
            (vaccine) =>
              vaccine.value === selected
          )?.label || "vacina";

        await scheduleVaccinationReminder(
          vaccineName,
          new Date(
            `${nextDate}T09:00:00`
          )
        );
      }

      Alert.alert(
        "Sucesso",
        "Vacinação registrada!"
      );

      console.log(vaccination);

      setDose("1");
      setDate("");
      setNextDate("");

    } catch (error) {
      console.error(error);

      Alert.alert(
        "Erro",
        "Não foi possível registrar a vacinação."
      );
    }
  }

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 20,
        gap: 15,
        paddingBottom: 40,
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
        }}
      >
        Registrar vacinação
      </Text>

      <Text>
        Selecione a vacina:
      </Text>

      {vaccines.map((vaccine) => (
        <Button
          key={vaccine.value}
          title={
            selected === vaccine.value
              ? `✓ ${vaccine.label}`
              : vaccine.label
          }
          onPress={() =>
            setSelected(
              vaccine.value as VaccineType
            )
          }
        />
      ))}

      <Text>
        Número da dose:
      </Text>

      <TextInput
        value={dose}
        onChangeText={setDose}
        keyboardType="numeric"
        placeholder="Ex.: 1"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 8,
        }}
      />

      <Text>
        Data da aplicação:
      </Text>

      <TextInput
        value={date}
        onChangeText={setDate}
        placeholder="AAAA-MM-DD"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 8,
        }}
      />

      <Text>
        Data da próxima dose:
      </Text>

      <TextInput
        value={nextDate}
        onChangeText={setNextDate}
        placeholder="AAAA-MM-DD"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 8,
        }}
      />

      <Button
        title="Salvar vacinação"
        onPress={handleSave}
      />
    </ScrollView>
  );
}