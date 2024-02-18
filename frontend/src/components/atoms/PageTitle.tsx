import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { CustomStyle } from "@utils/types";
import React from "react";
import { StyleSheet, Text } from "react-native";

interface PageTitleProps {
  title: string;
  style?: CustomStyle;
}

const PageTitle: React.FC<PageTitleProps> = ({ title, style }) => {
  return <Text style={[styles.title, style]}>{title}</Text>;
};

export default PageTitle;

const styles = StyleSheet.create({
  title: {
    fontSize: FONTSIZES.H4,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.white,
  },
});
