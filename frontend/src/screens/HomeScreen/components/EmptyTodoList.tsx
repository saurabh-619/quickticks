import { LinkText } from "@components";
import { StackNavigation } from "@navigation";
import { useNavigation } from "@react-navigation/native";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { StyleSheet, Text } from "react-native";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";

const EmptyTodoList = () => {
  const navigation = useNavigation<StackNavigation>();
  const handleAddNewTodoPress = () =>
    navigation.navigate("ADD_TODO", { descriptionText: undefined });

  return (
    <Animated.View
      style={styles.container}
      entering={FadeInDown}
      exiting={FadeOutDown}
    >
      <Text style={styles.noTodoText}>
        The calm before the productivity storm! Ready to kickstart your day?
      </Text>
      <LinkText onPress={handleAddNewTodoPress} text="+ add now" underline />
    </Animated.View>
  );
};

export default EmptyTodoList;

const styles = StyleSheet.create({
  container: {
    flex: 0.9,
    justifyContent: "center",
    alignItems: "center",
  },
  noTodoText: {
    width: "90%",
    textAlign: "center",
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.CAPTION,
    color: COLORS.neutral[200],
    marginBottom: getUISize(1),
  },
});
