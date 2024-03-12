import { ToastContext } from "../context/ToastContext";
import { useContext } from "react";

export function useToastContext() {
  const dayContext = useContext(ToastContext);

  if (dayContext === undefined) {
    throw new Error("useToastContext must be used within a ToastProvider");
  }

  return dayContext;
}
