import {
  areAllCompleted,
  getDayProgress,
  isAtleastOneUncompleted,
  seedData,
} from "@utils";
import { QuickTickDayData } from "@utils/schema";
import React, { useState } from "react";

type DayContextType = {
  dayData: QuickTickDayData | null;
  markATodoCompleted: ((id: string) => void) | null;
  markATodoUncompleted: ((id: string) => void) | null;
  markASubTodoCompleted: ((id: string, parentId: string) => void) | null;
  markASubTodoUncompleted: ((id: string, parentId: string) => void) | null;
};

const initialState: DayContextType = {
  dayData: null,
  markATodoCompleted: null,
  markATodoUncompleted: null,
  markASubTodoCompleted: null,
  markASubTodoUncompleted: null,
};

export const DayContext = React.createContext<DayContextType>(initialState);
DayContext.displayName = "DayContext";

export const DayProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const [dayData, setDayData] = useState<QuickTickDayData>(seedData);

  const markATodoCompleted = (id: string) => {
    const newCompletedAt = new Date().toISOString();

    setDayData((prevDayData) => {
      const todos = prevDayData.todos.map((todo) => {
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

      return {
        ...prevDayData,
        todos,
        progress,
        completedAt,
      };
    });
  };

  const markATodoUncompleted = (id: string) => {
    const newCompletedAt = null;

    setDayData((prevDayData) => {
      const todos = prevDayData.todos.map((todo) => {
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

      return {
        ...prevDayData,
        todos,
        progress,
        completedAt,
      };
    });
  };

  const markASubTodoCompleted = (id: string, parentId: string) => {
    const newCompletedAt = new Date().toISOString();

    setDayData((prevDayData) => {
      const todos = prevDayData.todos.map((todo) => {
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

      return {
        ...prevDayData,
        todos,
        progress,
        completedAt,
      };
    });
  };

  const markASubTodoUncompleted = (id: string, parentId: string) => {
    const newCompletedAt = null;

    setDayData((prevDayData) => {
      const todos = prevDayData.todos.map((todo) => {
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

      return {
        ...prevDayData,
        todos,
        progress,
        completedAt,
      };
    });
  };

  return (
    <DayContext.Provider
      value={{
        dayData,
        markATodoCompleted,
        markATodoUncompleted,
        markASubTodoCompleted,
        markASubTodoUncompleted,
      }}
    >
      {children}
    </DayContext.Provider>
  );
};
