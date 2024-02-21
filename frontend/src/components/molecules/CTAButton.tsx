import { appStyleConstants, getUISize } from "@styles";
import { FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import {
  GestureResponderEvent,
  Pressable,
  StyleSheet,
  Text,
} from "react-native";
import { ScalableTouchView } from "../atoms";

interface CTAButtonProps {
  text: string;
  onClick: (event: GestureResponderEvent) => void;
}

const CTAButton: React.FC<CTAButtonProps> = ({ text, onClick }) => {
  return (
    <ScalableTouchView>
      <Pressable style={styles.cta} onPress={onClick}>
        <Text style={styles.text}>{text}</Text>
      </Pressable>
    </ScalableTouchView>
  );
};

export default CTAButton;

const styles = StyleSheet.create({
  cta: {
    backgroundColor: appStyleConstants.accentColor,
    paddingHorizontal: getUISize(1),
    paddingVertical: getUISize(1.5),
    borderRadius: 3,
  },
  text: {
    textAlign: "center",
    fontFamily: FONTFAMILY.SEMIBOLD,
    fontSize: FONTSIZES.TITLE1,
  },
});
