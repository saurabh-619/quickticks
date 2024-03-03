import { ScalableTouchView } from "@components";
import { StackNavigation } from "@navigation";
import { useNavigation } from "@react-navigation/native";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const EmptyTodoList = () => {
  const navigation = useNavigation<StackNavigation>();
  const handleAddNewTodoPress = () =>
    navigation.navigate("ADD_TODO", { descriptionText: undefined });

  return (
    <View style={styles.container}>
      <Text style={styles.noTodoText}>
        The calm before the productivity storm! Ready to kickstart your day?
      </Text>
      <ScalableTouchView onPress={handleAddNewTodoPress}>
        <Text style={styles.createNewCTA}>+ add now</Text>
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
    width: "90%",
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
