import { nanoId } from "@utils";
import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

type ToastType = "error" | "success" | "warning";

type Toast = {
  id?: string;
  title?: string;
  message: string;
  visible?: boolean;
  type?: ToastType;
};

type ShowToastInput = Toast & { delay?: number };

type ToastContextType = {
  toast: Toast | null;
  showToast: ((toastData: ShowToastInput) => void) | null;
  hideToast: ((id: string) => void) | null;
};

const defaultValue: ToastContextType = {
  toast: null,
  showToast: null,
  hideToast: null,
};

export const ToastContext = createContext<ToastContextType>(defaultValue);

interface ToastProviderProps {
  children?: React.ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toast, setToast] = useState<Toast>({ message: "", type: "success" });

  useEffect(() => {
    if (toast?.visible && hideToast) {
      const id = setTimeout(hideToast, 5000);
      return () => clearTimeout(id);
    }
  }, [toast]);

  const showToast = ({
    type = "success",
    delay = 0,
    ...toastData
  }: ShowToastInput) => {
    setTimeout(() => {
      setToast({ type, ...toastData, id: nanoId(), visible: true });
    }, delay);
  };

  const hideToast = useCallback(
    (id: string) => {
      setToast((p) => ({ ...p, visible: false }));
    },
    [toast]
  );

  const contextData = useMemo(
    () => ({ toast, showToast, hideToast }),
    [toast, showToast, hideToast]
  );

  return (
    <ToastContext.Provider value={contextData}>
      {children}
    </ToastContext.Provider>
  );
};
