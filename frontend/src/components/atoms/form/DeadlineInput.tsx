import {
  DateTimePickerAndroid,
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { NotRequiredString } from "@utils";
import React, { useState } from "react";
import { StyleSheet, Text } from "react-native";
import { ScalableTouchView } from "../animations";
import ErrorWrapper from "./ErrorWrapper";

interface DeadlineInputProps {
  value: NotRequiredString;
  onSubmit: (newDeadline: string) => void;
  error?: string;
}

const DeadlineInput: React.FC<DeadlineInputProps> = ({
  value,
  onSubmit,
  error,
}) => {
  const [date, setDate] = useState(value ? new Date(value) : new Date());

  const onChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (selectedDate) {
      setDate(selectedDate);
      if (event.type === "set") {
        // set correct date if prev date set
        const todayDate = new Date();
        const currentDate = new Date(
          todayDate.getFullYear(),
          todayDate.getMonth(),
          todayDate.getDate(),
          selectedDate.getHours(),
          selectedDate.getMinutes(),
          selectedDate.getSeconds()
        );
        onSubmit(currentDate.toISOString());
      }
    }
  };

  const handleInputPress = () => {
    DateTimePickerAndroid.open({
      mode: "time",
      onChange,
      value: date,
      display: "spinner",
    });
  };

  return (
    <ErrorWrapper error={error}>
      <ScalableTouchView style={styles.input} onPress={handleInputPress}>
        <Text style={styles.text}>
          {value
            ? new Date(value).toLocaleTimeString()
            : "set the task's quest deadline..."}
        </Text>
      </ScalableTouchView>
    </ErrorWrapper>
  );
};

export default DeadlineInput;

const styles = StyleSheet.create({
  input: {
    paddingHorizontal: getUISize(2),
    paddingVertical: getUISize(1.75),
    backgroundColor: COLORS.neutral[800],
    borderRadius: 3,
  },
  text: {
    color: COLORS.neutral[400],
    fontSize: FONTSIZES.BODY,
    fontFamily: FONTFAMILY.MEDIUM,
  },
});
