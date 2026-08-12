import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export async function configureNotifications() {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(
      "vaccinations",
      {
        name: "Vacinação",
        importance: Notifications.AndroidImportance.HIGH,
      }
    );
  }

  const { status: existingStatus } =
    await Notifications.getPermissionsAsync();

  if (existingStatus !== "granted") {
    const { status } =
      await Notifications.requestPermissionsAsync();

    return status === "granted";
  }

  return true;
}

export async function scheduleVaccinationReminder(
  vaccineName: string,
  date: Date
) {
  return await Notifications.scheduleNotificationAsync({
    content: {
      title: "💉 Lembrete de vacinação",
      body: `Está na hora da dose de ${vaccineName}.`,
      data: {
        type: "vaccination",
        vaccine: vaccineName,
      },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date,
    },
  });
}

export async function cancelVaccinationReminder(
  notificationId: string
) {
  await Notifications.cancelScheduledNotificationAsync(
    notificationId
  );
}