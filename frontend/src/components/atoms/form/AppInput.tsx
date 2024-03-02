import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import ErrorText from "./ErrorText";
import ErrorWrapper from "./ErrorWrapper";

interface AppInputProps extends TextInputProps {
  value: string;
  onChange: any;
  error?: string;
}

const AppInput: React.FC<AppInputProps> = ({
  value,
  onChange,
  onBlur,
  style,
  error,
  ...rest
}) => {
  return (
    <ErrorWrapper error={error}>
      <TextInput
        value={value}
        style={[styles.input, style]}
        onChangeText={onChange}
        placeholderTextColor={COLORS.neutral[400]}
        selectionColor={COLORS.brand}
        {...rest}
      />
    </ErrorWrapper>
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
