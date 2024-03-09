import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { StyleSheet, Text } from "react-native";

interface ErrorTextProps {
  text: string;
}

const ErrorText: React.FC<ErrorTextProps> = ({ text }) => {
  return <Text style={styles.text}>{text}</Text>;
};

export default ErrorText;

const styles = StyleSheet.create({
  text: {
    fontSize: FONTSIZES.CAPTION,
    fontFamily: FONTFAMILY.REGULAR,
    color: COLORS.status.error.default,
  },
});
