import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { TodoFormUI } from "@screens/AddTodoScreen/types";
import {
  areAllCompleted,
  getDayProgress,
  isAtleastOneUncompleted,
  isDbDataStale,
  nanoId,
} from "@utils";
import { DB_KEY } from "@utils/constants";
import { QuickTickDayData, SubTodo, Todo } from "@utils/schema";
import React, { useEffect, useMemo, useState } from "react";

type DayContextType = {
  dayData: QuickTickDayData | null;
  markATodoCompleted: ((id: string) => void) | null;
  markATodoUncompleted: ((id: string) => void) | null;
  markASubTodoCompleted: ((id: string, parentId: string) => void) | null;
  markASubTodoUncompleted: ((id: string, parentId: string) => void) | null;
  addATodo: ((todoData: TodoFormUI) => Promise<void>) | null;
};

const initialState: DayContextType = {
  dayData: null,
  markATodoCompleted: null,
  markATodoUncompleted: null,
  markASubTodoCompleted: null,
  markASubTodoUncompleted: null,
  addATodo: null,
};

export const DayContext = React.createContext<DayContextType>(initialState);
DayContext.displayName = "DayContext";

export const DayProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const { setItem, getItem, removeItem } = useAsyncStorage(DB_KEY);
  const [dayData, setDayData] = useState<QuickTickDayData | null>(null);

  const getDayDataFromDB = async () => {
    const dbJson = await getItem();
    if (!dbJson) return setDayData(null);
    const dbData = JSON.parse(dbJson) as QuickTickDayData;

    const isDataStale = isDbDataStale(dbData.startedAt);
    console.log({ isDataStale });
    if (isDataStale) {
      setDayData(null);
      await removeItem();
      return;
    }
    setDayData(dbData);
  };

  useEffect(() => {
    getDayDataFromDB();
  }, []);

  const setNewDayData = (updatedDayData: QuickTickDayData) => {
    setDayData(updatedDayData);
    setItem(JSON.stringify(updatedDayData));
  };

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

    setNewDayData(updatedDayData);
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

    setNewDayData(updatedDayData);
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

    setNewDayData(updatedDayData);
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

    setNewDayData(updatedDayData);
  };

  const addATodo = async (todoData: TodoFormUI) => {
    const subTodosData: SubTodo[] = todoData.subTodos.map((subTodo) => ({
      ...subTodo,
      updatedAt: null,
      deletedAt: null,
    }));
    const currentTimestamp = new Date().toISOString();
    const completedAt =
      subTodosData.length !== 0 &&
      subTodosData.every((subTodo) => Boolean(subTodo.completedAt))
        ? currentTimestamp
        : null;
    const newTodo: Todo = {
      id: nanoId(),
      title: todoData.title,
      priority: todoData.priority,
      sendNotification: todoData.sendNotification,
      subTodos: subTodosData,
      description: todoData.description,
      emoji: null,
      deadline: todoData.deadline,
      createdAt: currentTimestamp,
      updatedAt: null,
      deletedAt: null,
      completedAt,
    };

    const updatedTodos = [];
    if (dayData !== null) {
      updatedTodos.push(...dayData.todos);
    }
    updatedTodos.push(newTodo);

    const progress = getDayProgress(updatedTodos);
    const startedAt = dayData === null ? currentTimestamp : dayData.startedAt;

    const updatedDayData = {
      ...dayData,
      startedAt,
      progress,
      todos: updatedTodos,
    } as QuickTickDayData;

    setNewDayData(updatedDayData);
  };

  const contextData = useMemo(
    () => ({
      dayData,
      markATodoCompleted,
      markATodoUncompleted,
      markASubTodoCompleted,
      markASubTodoUncompleted,
      addATodo,
    }),
    [dayData]
  );

  return (
    <DayContext.Provider value={contextData}>{children}</DayContext.Provider>
  );
};
