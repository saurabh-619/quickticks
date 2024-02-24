import { getDayProgress, seedData } from "@utils";
import { QuickTickDayData } from "@utils/schema";
import React, { useState } from "react";

type DayContextType = {
  dayData: QuickTickDayData | null;
  markATodoCompleted: ((id: string, parentId?: string) => void) | null;
  markATodoUncompleted: ((id: string, parentId?: string) => void) | null;
};

const initialState: DayContextType = {
  dayData: null,
  markATodoCompleted: null,
  markATodoUncompleted: null,
};

export const DayContext = React.createContext<DayContextType>(initialState);
DayContext.displayName = "DayContext";

export const DayProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const [dayData, setDayData] = useState<QuickTickDayData>(seedData);

  const markATodoCompleted = (id: string, parentId?: string) => {
    const newCompletedAt = new Date().toISOString();

    setDayData((prevDayData) => {
      const todos = prevDayData.todos.map((todo) => {
        if (todo.id === id) {
          todo.completedAt = newCompletedAt;
          todo.subTodos = todo.subTodos.map((subTodo) => ({
            ...subTodo,
            newCompletedAt,
          }));
        }
        return todo;
      });

      const progress = getDayProgress(todos);
      const completedAt = progress === 1 ? newCompletedAt : null;

      return {
        ...dayData,
        todos,
        progress,
        completedAt,
      };
    });
  };

  const markATodoUncompleted = (id: string, parentId?: string) => {
    const newCompletedAt = null;

    setDayData((prevDayData) => {
      const todos = prevDayData.todos.map((todo) => {
        if (todo.id === id) {
          todo.completedAt = newCompletedAt;
          todo.subTodos = todo.subTodos.map((subTodo) => ({
            ...subTodo,
            newCompletedAt,
          }));
        }
        return todo;
      });

      const progress = getDayProgress(todos);
      const completedAt = progress === 1 ? newCompletedAt : null;

      return {
        ...dayData,
        todos,
        progress,
        completedAt,
      };
    });
  };

  return (
    <DayContext.Provider
      value={{ dayData, markATodoCompleted, markATodoUncompleted }}
    >
      {children}
    </DayContext.Provider>
  );
};
