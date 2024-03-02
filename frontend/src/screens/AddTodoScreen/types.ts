import { NotRequiredString } from "@utils";
import { TodoPriority } from "@utils/schema";

export type SubTodoUI = {
  id: string;
  title: string;
  completedAt: NotRequiredString;
};

export type TodoFormUI = {
  title: string;
  subTodos: SubTodoUI[];
  priority: TodoPriority;
  deadline: NotRequiredString;
  sendNotification: boolean;
  description: string;
};
