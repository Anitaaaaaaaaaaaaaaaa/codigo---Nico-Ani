import { supabase } from "../lib/supabase";

export type VaccineType =
  | "influenza"
  | "pneumococcal"
  | "tetanus"
  | "hepatitis_b";

export interface Vaccination {
  id: string;
  user_id: string;
  vaccine_type: VaccineType;
  dose_number: number;
  application_date: string;
  next_dose_date: string | null;
  status: "taken" | "pending";
  notes: string | null;
}

export async function getVaccinations() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Usuário não autenticado");
  }

  const { data, error } = await supabase
    .from("vaccinations")
    .select("*")
    .eq("user_id", user.id)
    .order("application_date", {
      ascending: false,
    });

  if (error) throw error;

  return data as Vaccination[];
}

export async function createVaccination(
  vaccine: Omit<Vaccination, "id" | "user_id">
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Usuário não autenticado");
  }

  const { data, error } = await supabase
    .from("vaccinations")
    .insert({
      ...vaccine,
      user_id: user.id,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function deleteVaccination(id: string) {
  const { error } = await supabase
    .from("vaccinations")
    .delete()
    .eq("id", id);

  if (error) throw error;
}