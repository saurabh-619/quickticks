import { DayContext } from "@context";
import { useContext } from "react";

export function useDayContext() {
  const dayContext = useContext(DayContext);

  if (dayContext === undefined) {
    throw new Error(
      `useDayContext must be used within a ${
        DayContext.displayName ?? "DayProvider"
      }`
    );
  }

  return dayContext;
}
