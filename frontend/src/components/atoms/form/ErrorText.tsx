import { StyleSheet, Text } from "react-native";
import React from "react";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";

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
