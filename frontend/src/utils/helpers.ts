import { Keyboard } from "react-native";
import uuid from "react-native-uuid";
import { QuickTickDayData, SubTodo, Todo, TodoPriority } from "./schema";
import { DAYS } from "./constants";

export const seedData: QuickTickDayData = {
  startedAt: "2024-02-22T17:45:41.057Z",
  progress: 0.74,
  completedAt: null,
  todos: [
    {
      id: "cbcvbcvb",
      title: "Complete project",
      priority: "HIGH",
      sendNotification: true,
      subTodos: [
        // {
        //   id: "asfasf",
        //   title: "Write code",
        //   completedAt: "2024-02-09T08:00:00Z",
        //   updatedAt: null,
        //   deletedAt: null,
        // },
        // {
        //   id: "frgretew",
        //   title: "Test functionality",
        //   completedAt: "2024-02-09T10:00:00Z",
        //   updatedAt: null,
        //   deletedAt: null,
        // },
      ],
      description: "Finish all tasks related to the project",
      emoji: "🚀",
      deadline: "2024-02-08T23:59:59Z",
      createdAt: "2024-02-08T12:00:00Z",
      updatedAt: null,
      deletedAt: null,
      completedAt: "2024-02-08T16:00:00Z",
    },
    {
      id: "reterrter",
      title: "Buy groceries",
      priority: "MEDIUM",
      sendNotification: false,
      subTodos: [
        // {
        //   id: "xcvxcvxcv",
        //   title: "Buy milk",
        //   completedAt: "2024-02-08T18:00:00Z",
        //   updatedAt: null,
        //   deletedAt: null,
        // },
        // {
        //   id: "stwerwe",
        //   title: "Buy eggs",
        //   completedAt: "2024-02-08T18:00:00Z",
        //   updatedAt: null,
        //   deletedAt: null,
        // },
      ],
      description: "",
      emoji: null,
      deadline: "2024-02-08T21:00:00Z",
      createdAt: "2024-02-08T10:00:00Z",
      updatedAt: null,
      deletedAt: null,
      completedAt: "2024-02-08T18:00:00Z",
    },
    {
      id: "sfgdfgdf",
      title: "Workout",
      priority: "HIGH",
      sendNotification: true,
      subTodos: [
        {
          id: "ewrwe2",
          title: "Warm-up",
          completedAt: "2024-02-08T08:00:00Z",
          updatedAt: null,
          deletedAt: null,
        },
        {
          id: "12412",
          title: "Cardio",
          completedAt: "2024-02-08T09:00:00Z",
          updatedAt: null,
          deletedAt: null,
        },
        {
          id: "cvbcvb",
          title: "Strength training",
          completedAt: null,
          updatedAt: null,
          deletedAt: null,
        },
      ],
      description: "",
      emoji: null,
      deadline: null,
      createdAt: "2024-02-08T07:00:00Z",
      updatedAt: null,
      deletedAt: null,
      completedAt: null,
    },
    {
      id: "xvbcvb",
      title: "Read book",
      priority: "MEDIUM",
      sendNotification: false,
      subTodos: [
        {
          id: "gfhfghf",
          title: "Chapter 1",
          completedAt: "2024-02-08T20:00:00Z",
          updatedAt: null,
          deletedAt: null,
        },
        {
          id: "rew2qrc",
          title: "Chapter 2",
          completedAt: null,
          updatedAt: null,
          deletedAt: null,
        },
        {
          id: "vbngfbf",
          title: "Chapter 3",
          completedAt: null,
          updatedAt: null,
          deletedAt: null,
        },
      ],
      description:
        "getting back at reading has never be this fulfilling, looking to continue this.",
      emoji: null,
      deadline: null,
      createdAt: "2024-02-08T15:00:00Z",
      updatedAt: null,
      deletedAt: null,
      completedAt: null,
    },
    {
      id: "gfbfg",
      title: "Learn new skill",
      priority: "LOW",
      sendNotification: false,
      subTodos: [
        {
          id: "213was",
          title: "Research",
          completedAt: "2024-02-09T13:00:00Z",
          updatedAt: null,
          deletedAt: null,
        },
        {
          id: "142qdsac",
          title: "Practice",
          completedAt: "2024-02-09T16:00:00Z",
          updatedAt: null,
          deletedAt: null,
        },
      ],
      description: "",
      emoji: "🕺🏽",
      deadline: null,
      createdAt: "2024-02-09T10:00:00Z",
      updatedAt: null,
      deletedAt: null,
      completedAt: "2024-02-09T16:00:00Z",
    },
  ],
};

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
  const targetTime = new Date(targetIso) as unknown as number;
  const differenceMinutes = ((targetTime - Date.now()) / 1000) * 60;

  const hours = Math.floor(differenceMinutes / 60);
  const minutes = differenceMinutes % 60;

  const isTimeOver = hours < 0;
  return { isTimeOver, text: isTimeOver ? `0h 0m` : `${hours}h ${minutes}m` };
};

export const getNotificationString = (sendNotification: boolean) => {
  return `turned ${sendNotification ? "on" : "off"}`;
};
