import { ScalableTouchView } from "@components";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const EmptyTodoList = () => {
  const handleAddNewTodoPress = () => {};

  return (
    <View style={styles.container}>
      <Text style={styles.noTodoText}>
        The calm before the productivity storm! Ready to kickstart your day?
      </Text>
      <ScalableTouchView>
        <Pressable onPress={handleAddNewTodoPress}>
          <Text style={styles.createNewCTA}>+ add now</Text>
        </Pressable>
      </ScalableTouchView>
    </View>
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
    textAlign: "center",
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.CAPTION,
    color: COLORS.neutral[200],
    marginBottom: getUISize(1),
  },
  createNewCTA: {
    color: COLORS.brand,
    fontFamily: FONTFAMILY.SEMIBOLD,
    fontSize: FONTSIZES.TITLE2,
    textDecorationLine: "underline",
    textDecorationColor: COLORS.brand,
  },
});
