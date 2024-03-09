import { Keyboard } from "react-native";
import uuid from "react-native-uuid";
import { DAYS } from "./constants";
import { SubTodo, Todo, TodoPriority } from "./schema";

export const allPriorities: TodoPriority[] = [
  "LOWEST",
  "LOW",
  "MEDIUM",
  "HIGH",
  "HIGHEST",
];

export const getEllipsedText = (text: string, len = 28) => {
  return text.length > len ? `${text.substring(0, len)}...` : text;
};

export const capitalizeFirstLetter = (word: string) => {
  return word.charAt(0).toUpperCase() + word.slice(1);
};

export const getDayProgress = (todos: Todo[]) => {
  if (todos.length === 0) return 0;

  const completedCount = todos.filter((todo) =>
    Boolean(todo.completedAt)
  ).length;
  const progress = Number((completedCount / todos.length).toPrecision(3));
  return progress;
};

export const areAllCompleted = (todos: SubTodo[]) => {
  return todos.every((todo) => Boolean(todo.completedAt));
};

export const isAtleastOneUncompleted = (todos: SubTodo[]) => {
  return todos.some((todo) => todo.completedAt === null);
};

export const dismissKeyBoard = () => Keyboard.dismiss();

export const nanoId = (len = 8) => {
  return (uuid.v4() as string).substring(0, len);
};

export const isDbDataStale = (startedAt?: string) => {
  if (!startedAt) return true;

  startedAt = new Date(startedAt).toLocaleDateString();
  const currentDate = new Date().toLocaleDateString();
  console.log(startedAt, currentDate);
  // return currentDate.slice(0, 10) !== startedAt.slice(0, 10);
  return false;
};

export const getCurrentDayString = () => DAYS[new Date().getDay()];

export const getCurrentDateString = () =>
  new Date()
    .toLocaleDateString("en-US", { day: "2-digit", month: "short" })
    .toLowerCase();

export const getTimeString = (isoTime: string) =>
  new Date(isoTime).toLocaleTimeString("en-US", {
    minute: "2-digit",
    hour: "2-digit",
  });

export const getRemainingTimeFromCurrent = (targetIso: string) => {
  const targetTime = +new Date(targetIso);
  const differenceMinutes = (targetTime - Date.now()) / 1000 / 60;

  const hours = Math.floor(differenceMinutes / 60);
  const minutes = Math.floor(differenceMinutes % 60);

  const isTimeOver = hours < 0;
  return { isTimeOver, text: isTimeOver ? `0h 0m` : `${hours}h ${minutes}m` };
};
