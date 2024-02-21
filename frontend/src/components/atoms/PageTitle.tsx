import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { CustomStyle } from "@utils/types";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface PageTitleProps {
  title: string;
  subtitle?: string;
  style?: CustomStyle;
}

const PageTitle: React.FC<PageTitleProps> = ({ title, subtitle, style }) => {
  return (
    <View style={[styles.wrapper, style]}>
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};

export default PageTitle;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: getUISize(1),
  },
  title: {
    fontSize: FONTSIZES.H4,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.white,
  },
  subtitle: {
    fontSize: FONTSIZES.TITLE1,
    fontFamily: FONTFAMILY.REGULAR,
    color: COLORS.neutral[200],
  },
});
