import { seedData } from "@utils";
import { QuickTickDayData } from "@utils/schema";
import React, { useState } from "react";

type DayContextType = {
  dayData: QuickTickDayData | null;
};

const initialState: DayContextType = {
  dayData: null,
};

export const DayContext = React.createContext<DayContextType>(initialState);
DayContext.displayName = "DayContext";

export const DayProvider: React.FC<{ children?: React.ReactNode }> = ({
  children,
}) => {
  const [dayData, setDayData] = useState<QuickTickDayData>(seedData);

  return (
    <DayContext.Provider value={{ dayData }}>{children}</DayContext.Provider>
  );
};
