import { NotRequiredString } from "./types";

export type TodoPriority = "LOWEST" | "LOW" | "MEDIUM" | "HIGH" | "HIGHEST";

export type SubTodo = {
  id: string;
  title: string;
  completedAt: NotRequiredString;
  updatedAt: NotRequiredString;
  deletedAt: NotRequiredString;
};

export type Todo = {
  id: string;
  title: string;
  priority: TodoPriority;
  sendNotification: boolean;
  subTodos: SubTodo[];
  description: NotRequiredString;
  emoji: NotRequiredString;
  deadline: NotRequiredString;
  createdAt: string;
  updatedAt: NotRequiredString;
  deletedAt: NotRequiredString;
  completedAt: NotRequiredString;
};

export type QuickTickDayData = {
  todos: Todo[];
  progress: number;
  startedAt: string;
  completedAt: NotRequiredString;
};

export type TodoListSectionItem = {
  priority: TodoPriority;
  todos: Todo[];
};
