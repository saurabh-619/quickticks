import { useToastContext } from "@hooks/useToastContext";
import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import {
  areAllCompleted,
  getDayProgress,
  isAtleastOneUncompleted,
  isDbDataStale,
  nanoId,
} from "@utils";
import { DB_KEY } from "@utils/constants";
import { notificationService } from "@utils/notifications";
import { QuickTickDayData, SubTodo, Todo, TodoFormUI } from "@utils/schema";
import React, { useEffect, useMemo, useState } from "react";

type DayContextType = {
  isDBLoading: boolean;
  dayData: QuickTickDayData | null;
  markATodoCompleted: ((id: string) => void) | null;
  markATodoUncompleted: ((id: string) => void) | null;
  markASubTodoCompleted: ((id: string, parentId: string) => void) | null;
  markASubTodoUncompleted: ((id: string, parentId: string) => void) | null;
  addATodo: ((todoData: TodoFormUI) => void) | null;
  editATodo: ((todoId: string, todoData: TodoFormUI) => void) | null;
  deleteATodo: ((id: string) => void) | null;
};

const defaultValue: DayContextType = {
  isDBLoading: false,
  dayData: null,
  markATodoCompleted: null,
  markATodoUncompleted: null,
  markASubTodoCompleted: null,
  markASubTodoUncompleted: null,
  addATodo: null,
  editATodo: null,
  deleteATodo: null,
};

export const DayContext = React.createContext<DayContextType>(defaultValue);
DayContext.displayName = "DayContext";

export const DayProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const { showToast } = useToastContext();
  const { setItem, getItem, removeItem } = useAsyncStorage(DB_KEY);
  const [isDBLoading, setIsDBLoading] = useState(true);
  const [dayData, setDayData] = useState<QuickTickDayData | null>(null);

  useEffect(() => {
    async function setupNotification() {
      const granted =
        await notificationService.requestForNotificationPermissions();
      if (granted) {
        console.log("we have the notification permission");
      } else {
        console.log("we don't have the notification permission");
      }
    }

    setupNotification();
  }, []);

  useEffect(() => {
    if (dayData?.completedAt) {
      showToast?.({
        message:
          "mission accomplished! 🎉 all tasks for today have been conquered!",
        delay: 3000,
      });
    }
    if (!isDBLoading) {
      setItem(JSON.stringify(dayData));
    }
  }, [isDBLoading, dayData]);

  const getDayDataFromDB = async () => {
    const dbJson = await getItem();
    if (!dbJson) {
      setDayData(null);
      return setIsDBLoading(false);
    }
    const dbData = JSON.parse(dbJson) as QuickTickDayData;

    let newDayData: QuickTickDayData | null = dbData;
    setDayData(newDayData);
    setIsDBLoading(false);

    const isDataStale = isDbDataStale(dbData?.startedAt);
    console.log({ isDataStale });

    if (isDataStale) {
      showToast?.({
        type: "warning",
        message:
          "out with the old, in with the new! 🚀 clearing yesterday's todos in 10 seconds!",
      });
      setTimeout(async () => {
        await removeItem();
        setDayData(null);
      }, 10000);
    }
  };

  useEffect(() => {
    getDayDataFromDB();
  }, []);

  const markATodoCompleted = (id: string) => {
    if (dayData === null) return;

    const newCompletedAt = new Date().toISOString();
    const todos = dayData.todos.map((todo) => {
      if (todo.id === id) {
        todo.completedAt = newCompletedAt;
        todo.subTodos = todo.subTodos.map((subTodo) => ({
          ...subTodo,
          completedAt: newCompletedAt,
        }));
      }
      return todo;
    });
    const progress = getDayProgress(todos);
    const completedAt = progress === 1 ? newCompletedAt : null;

    const updatedDayData: QuickTickDayData = {
      ...dayData,
      todos,
      progress,
      completedAt,
    };

    setDayData(updatedDayData);
  };

  const markATodoUncompleted = (id: string) => {
    if (dayData === null) return;

    const newCompletedAt = null;
    const todos = dayData.todos.map((todo) => {
      if (todo.id === id) {
        todo.completedAt = newCompletedAt;
        todo.subTodos = todo.subTodos.map((subTodo) => ({
          ...subTodo,
          completedAt: newCompletedAt,
        }));
      }
      return todo;
    });
    const progress = getDayProgress(todos);
    const completedAt = newCompletedAt;

    const updatedDayData: QuickTickDayData = {
      ...dayData,
      todos,
      progress,
      completedAt,
    };

    setDayData(updatedDayData);
  };

  const markASubTodoCompleted = (id: string, parentId: string) => {
    if (dayData === null) return;

    const newCompletedAt = new Date().toISOString();
    const todos = dayData.todos.map((todo) => {
      if (todo.id === parentId) {
        todo.subTodos = todo.subTodos.map((subTodo) => {
          if (subTodo.id === id) {
            subTodo.completedAt = newCompletedAt;
          }
          return subTodo;
        });

        if (areAllCompleted(todo.subTodos)) {
          todo.completedAt = newCompletedAt;
        }
      }
      return todo;
    });
    const progress = getDayProgress(todos);
    const completedAt = progress === 1 ? newCompletedAt : null;

    const updatedDayData: QuickTickDayData = {
      ...dayData,
      todos,
      progress,
      completedAt,
    };

    setDayData(updatedDayData);
  };

  const markASubTodoUncompleted = (id: string, parentId: string) => {
    if (dayData === null) return;

    const newCompletedAt = null;
    const todos = dayData.todos.map((todo) => {
      if (todo.id === parentId) {
        todo.subTodos = todo.subTodos.map((subTodo) => {
          if (subTodo.id === id) {
            subTodo.completedAt = newCompletedAt;
          }
          return subTodo;
        });

        if (isAtleastOneUncompleted(todo.subTodos)) {
          todo.completedAt = newCompletedAt;
        }
      }
      return todo;
    });
    const progress = getDayProgress(todos);
    const completedAt = newCompletedAt;

    const updatedDayData: QuickTickDayData = {
      ...dayData,
      todos,
      progress,
      completedAt,
    };

    setDayData(updatedDayData);
  };

  const addATodo = (todoData: TodoFormUI) => {
    const subTodosData: SubTodo[] = todoData.subTodos.map((subTodo) => ({
      ...subTodo,
      updatedAt: null,
      deletedAt: null,
    }));
    const currentTimestamp = new Date().toISOString();
    const todoCompletedAt =
      subTodosData.length !== 0 &&
      subTodosData.every((subTodo) => Boolean(subTodo.completedAt))
        ? currentTimestamp
        : null;
    const newTodo: Todo = {
      id: nanoId(),
      title: todoData.title,
      priority: todoData.priority,
      sendNotification: todoData.sendNotification,
      notifyBefore: todoData.notifyBefore,
      subTodos: subTodosData,
      description: todoData.description,
      emoji: null,
      deadline: todoData.deadline,
      createdAt: currentTimestamp,
      updatedAt: null,
      deletedAt: null,
      completedAt: todoCompletedAt,
    };

    const updatedTodos = [];
    if (dayData !== null) {
      updatedTodos.push(...dayData.todos);
    }
    updatedTodos.push(newTodo);

    const progress = getDayProgress(updatedTodos);
    const startedAt = dayData === null ? currentTimestamp : dayData.startedAt;
    const completedAt = progress === 1 ? currentTimestamp : null;

    const updatedDayData = {
      ...dayData,
      startedAt,
      progress,
      completedAt,
      todos: updatedTodos,
    } as QuickTickDayData;

    notificationService.scheduleNotification(newTodo);
    showToast?.({
      type: "success",
      message: "new todo added successfully",
      delay: 1000,
    });
    setDayData(updatedDayData);
  };

  const editATodo = (todoId: string, todoData: TodoFormUI) => {
    if (!dayData) return;

    // return if todo doesn't exist
    const existingTodo = dayData.todos.find((t) => t.id === todoId);
    if (!existingTodo) return;

    const currentTimestamp = new Date().toISOString();

    // update updatedAt if any subtodo already exists
    const updatedSubTodos: SubTodo[] = todoData.subTodos.map((subTodo) => {
      const oldSubTodo = existingTodo?.subTodos.find(
        (oldSubTodo) => oldSubTodo.id === subTodo.id
      );
      return {
        ...subTodo,
        updatedAt: oldSubTodo ? currentTimestamp : null,
        deletedAt: null,
      } as SubTodo;
    });

    const updatedTodoCompletedAt =
      updatedSubTodos.length !== 0 &&
      updatedSubTodos.every((subTodo) => Boolean(subTodo.completedAt))
        ? currentTimestamp
        : null;

    const updatedTodo: Todo = {
      ...existingTodo,
      ...todoData,
      subTodos: updatedSubTodos,
      completedAt: updatedTodoCompletedAt,
      updatedAt: currentTimestamp,
      id: todoId,
    };

    const updatedTodos = [];
    const todos = dayData.todos.map((todo) => {
      if (todo.id === todoId) {
        return updatedTodo;
      }
      return todo;
    });
    updatedTodos.push(...todos);

    const progress = getDayProgress(updatedTodos);
    const completedAt = progress === 1 ? currentTimestamp : null;

    const updatedDayData = {
      ...dayData,
      todos: updatedTodos,
      completedAt,
      progress,
    } as QuickTickDayData;

    notificationService.scheduleNotification(updatedTodo);
    showToast?.({
      type: "success",
      message: "todo edited successfully",
      delay: 1000,
    });
    setDayData(updatedDayData);
  };

  const deleteATodo = (id: string) => {
    if (dayData === null) return;

    const todos = dayData.todos.filter((todo) => todo.id !== id);
    const progress = getDayProgress(todos);
    const completedAt = null;

    const updatedDayData: QuickTickDayData = {
      ...dayData,
      todos,
      progress,
      completedAt,
    };
    showToast?.({
      type: "success",
      message: "todo deleted successfully",
      delay: 1000,
    });
    setDayData(updatedDayData);
  };

  const contextData = useMemo(
    () => ({
      isDBLoading,
      dayData,
      markATodoCompleted,
      markATodoUncompleted,
      markASubTodoCompleted,
      markASubTodoUncompleted,
      addATodo,
      editATodo,
      deleteATodo,
    }),
    [isDBLoading, dayData]
  );

  return (
    <DayContext.Provider value={contextData}>{children}</DayContext.Provider>
  );
};
