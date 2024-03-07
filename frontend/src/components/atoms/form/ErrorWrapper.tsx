import { getUISize } from "@styles";
import React from "react";
import { StyleSheet, View } from "react-native";
import ErrorText from "./ErrorText";
import { CustomStyle } from "@utils";

interface ErrorWrapperProps {
  error?: string;
  style?: CustomStyle;
  children?: React.ReactNode;
}

const ErrorWrapper: React.FC<ErrorWrapperProps> = ({
  error,
  style,
  children,
}) => {
  return (
    <View style={[styles.wrapper, style]}>
      {children}
      {error && error.length > 0 && <ErrorText text={error} />}
    </View>
  );
};

export default ErrorWrapper;

const styles = StyleSheet.create({
  wrapper: {
    gap: getUISize(1),
  },
});
