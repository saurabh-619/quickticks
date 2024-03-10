import { LinkText } from "@components/atoms";
import { useNavigation } from "@react-navigation/native";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES, metrics } from "@theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Blank = () => {
  const navigation = useNavigation();

  const goBack = () => navigation.goBack();
  return (
    <View style={styles.wrapper}>
      <Text style={styles.text}>something went wrong ☹️</Text>
      <LinkText onPress={goBack} text="<- go back" underline />
    </View>
  );
};

export default Blank;

const styles = StyleSheet.create({
  wrapper: {
    height: metrics.screenHeight,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    textAlign: "center",
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.BODY,
    color: COLORS.neutral[200],
    marginBottom: getUISize(1),
  },
});
