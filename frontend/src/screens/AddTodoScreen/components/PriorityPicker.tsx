import { StyleSheet, Text, View } from "react-native";
import React from "react";
import ErrorWrapper from "@components/atoms/form/ErrorWrapper";
import { Picker } from "@react-native-picker/picker";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { allPriorities } from "@utils";

interface PriorityPickerProps {
  value?: string;
  error?: string;
  onValueChange: (newValue: string) => void;
}

const PriorityPicker: React.FC<PriorityPickerProps> = ({
  value,
  onValueChange,
  error,
}) => {
  return (
    <ErrorWrapper error={error}>
      <Picker
        placeholder="adventure level..."
        selectedValue={value}
        onValueChange={onValueChange}
        dropdownIconColor={COLORS.neutral[400]}
        dropdownIconRippleColor={COLORS.neutral[400]}
        mode="dropdown"
        style={styles.picker}
      >
        {allPriorities.map((priority) => (
          <Picker.Item
            key={priority}
            label={`${priority.toLowerCase()} priority`}
            value={priority}
            style={styles.pickerItem}
          />
        ))}
      </Picker>
    </ErrorWrapper>
  );
};

export default PriorityPicker;

const styles = StyleSheet.create({
  picker: {
    color: COLORS.neutral[400],
    backgroundColor: COLORS.neutral[800],
  },
  pickerItem: {
    color: COLORS.neutral[400],
    fontSize: FONTSIZES.BODY,
    fontFamily: FONTFAMILY.MEDIUM,
    backgroundColor: COLORS.neutral[800],
  },
});
