import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { StyleSheet, Text } from "react-native";

interface PageTitleProps {
  title: string;
}

const PageTitle: React.FC<PageTitleProps> = ({ title }) => {
  return <Text style={styles.title}>{title}</Text>;
};

export default PageTitle;

const styles = StyleSheet.create({
  title: {
    fontSize: FONTSIZES.H4,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.white,
  },
});
