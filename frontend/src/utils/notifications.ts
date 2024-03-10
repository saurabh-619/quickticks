import * as Notification from "expo-notifications";
import { Todo } from "./schema";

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

    if (!todo.sendNotification) {
      return cancelNotification(todo.id);
    }

    await Notification.scheduleNotificationAsync({
      content: {
        title: "Knock knock!",
        body: "Todo's up in 15 min, you've got it.",
        badge: 1,
        data: { todoId },
      },
      trigger: {
        date: new Date(todo.deadline),
      },
      identifier: todo.id,
    });

    console.log(`notification scheduled for todoId -  ${todoId}`);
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
