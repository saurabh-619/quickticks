import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { StyleSheet, TextInput, TextInputProps } from "react-native";

interface AppInputProps extends TextInputProps {
  value: string;
  onChange: any;
}

const AppInput: React.FC<AppInputProps> = ({
  value,
  onChange,
  onBlur,
  style,
  ...rest
}) => {
  return (
    <TextInput
      value={value}
      style={[styles.input, style]}
      onChangeText={onChange}
      placeholderTextColor={COLORS.neutral[400]}
      selectionColor={COLORS.brand}
      {...rest}
    />
  );
};

export default AppInput;

const styles = StyleSheet.create({
  input: {
    paddingHorizontal: getUISize(2),
    paddingVertical: getUISize(1),
    color: COLORS.white,
    backgroundColor: COLORS.neutral[800],
    fontFamily: FONTFAMILY.MEDIUM,
    fontSize: FONTSIZES.BODY,
    borderRadius: 3,
  },
});
