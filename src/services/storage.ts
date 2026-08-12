import * as ImagePicker from "expo-image-picker";
import { supabase } from "../lib/supabase";

export async function uploadVaccinationCard() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Usuário não autenticado");
  }

  const permission =
    await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    throw new Error("Permissão para acessar a galeria não concedida.");
  }

  const result =
    await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.8,
    });

  if (result.canceled || !result.assets?.length) {
    return null;
  }

  const image = result.assets[0];

  const response = await fetch(image.uri);
  const arrayBuffer = await response.arrayBuffer();

  const extension =
    image.fileName?.split(".").pop()?.toLowerCase() || "jpg";

  const filePath =
    `${user.id}/carteira-${Date.now()}.${extension}`;

  const { error } = await supabase.storage
    .from("vaccination-cards")
    .upload(filePath, arrayBuffer, {
      contentType: image.mimeType || "image/jpeg",
      upsert: false,
    });

  if (error) throw error;

  return filePath;
}