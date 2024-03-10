import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { CustomStyle } from "@utils";
import React from "react";
import { StyleSheet, Text, TextStyle } from "react-native";
import { ScalableTouchView } from "./animations";

interface LinkTextProps {
  onPress: () => void;
  text: string;
  underline?: boolean;
  textStyle?: CustomStyle;
}

const LinkText: React.FC<LinkTextProps> = ({
  onPress,
  text,
  underline,
  textStyle,
}) => {
  const underlineStyle = {
    textDecorationLine: underline ? "underline" : "none",
  } as TextStyle;

  return (
    <ScalableTouchView onPress={onPress}>
      <Text style={[styles.createNewCTA, underlineStyle, textStyle]}>
        {text}
      </Text>
    </ScalableTouchView>
  );
};

export default LinkText;

const styles = StyleSheet.create({
  createNewCTA: {
    color: COLORS.brand,
    fontFamily: FONTFAMILY.SEMIBOLD,
    fontSize: FONTSIZES.TITLE2,
    textDecorationColor: COLORS.brand,
  },
});
