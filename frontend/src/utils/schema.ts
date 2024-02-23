export type NotRequired = string | null;

export type TodoPriority = "LOWEST" | "LOW" | "MEDIUM" | "HIGH" | "HIGHEST";

export type SubTodo = {
  id: string;
  title: string;
  completedAt: NotRequired;
  updatedAt: NotRequired;
  deletedAt: NotRequired;
};

export type Todo = {
  id: string;
  title: string;
  priority: TodoPriority;
  sendNotification: boolean;
  subTodos: SubTodo[];
  description: NotRequired;
  emoji: NotRequired;
  deadline: NotRequired;
  createdAt: string;
  updatedAt: NotRequired;
  deletedAt: NotRequired;
  completedAt: NotRequired;
};

export type QuickTickDayData = {
  todos: Todo[];
  progress: number;
  startedAt: string;
  completedAt: NotRequired;
};

export type TodoListSectionItem = {
  priority: TodoPriority;
  todos: Todo[];
};
