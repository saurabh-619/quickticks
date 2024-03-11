import { useAsyncStorage } from "@react-native-async-storage/async-storage";
import { SETTINGS_KEY } from "@utils/constants";
import { AppSetting } from "@utils/schema";
import { useEffect, useState } from "react";

export function useAppSettings() {
  const [appSettings, setAppSettings] = useState<AppSetting>();

  const { getItem, setItem } = useAsyncStorage(SETTINGS_KEY);

  const setAppDBSettings = (settings: Partial<AppSetting>, inplace = false) => {
    let updates = { ...appSettings };
    if (inplace) {
      updates = {};
    }
    updates = { ...updates, ...settings };
    setAppSettings(updates);
    setItem(JSON.stringify(updates));
  };

  const getSettings = async () => {
    try {
      const settingsJson = await getItem();
      settingsJson && setAppSettings(JSON.parse(settingsJson));
    } catch (error) {
      console.log("Error while fetching app settings from db - ", error);
    }
  };

  useEffect(() => {
    getSettings();
  }, []);

  return { appSettings, setAppDBSettings };
}
