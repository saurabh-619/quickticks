import * as Notification from "expo-notifications";
import { Todo } from "./schema";
import { allowedNotifyBefore } from "./constants";

const requestForNotificationPermissions = async () => {
  const { status } = await Notification.requestPermissionsAsync();
  return status === "granted";
};

const cancelNotification = async (todoId: string) => {
  try {
    await Notification.cancelScheduledNotificationAsync(todoId);
    console.log(`notification cancelled for todoId -  ${todoId}`);
  } catch (error) {
    console.error(
      `Failed to schedule notification for todo - ${todoId}\n`,
      error
    );
  }
};

const scheduleNotification = async (todo: Todo) => {
  const todoId = todo.id;

  try {
    if (!todo.deadline) return;

    if (
      !todo.sendNotification ||
      !allowedNotifyBefore.includes(todo.notifyBefore)
    ) {
      return cancelNotification(todo.id);
    }

    const deadline = new Date(todo.deadline);
    const notifyBefore = todo.notifyBefore ?? 15;
    const reminderTime = new Date(
      deadline.getTime() - notifyBefore * 60 * 1000
    );

    await Notification.scheduleNotificationAsync({
      content: {
        title: "Knock knock",
        body: `Hey, don't forget! Your todo is just ${notifyBefore} minutes away. You've got this! 📝`,
        badge: 1,
        data: { todoId },
      },
      trigger: {
        date: reminderTime,
      },
      identifier: todo.id,
    });

    console.log(
      `notification scheduled for todoId (before - ${notifyBefore} minutes) -  ${todoId}`
    );
  } catch (error) {
    console.error(
      `Failed to schedule notification for todo - ${todoId}\n`,
      error
    );
  }
};

export const notificationService = {
  requestForNotificationPermissions,
  scheduleNotification,
};
