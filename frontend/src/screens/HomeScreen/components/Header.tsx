import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { PageTitle, Progress } from "@components";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { getUISize } from "@styles";

const Header = () => {
  const tasks = [];

  return (
    <View>
      <PageTitle title="monday," subtitle="10 feb" />
      <Text style={styles.tasksCount}>
        0{!!tasks.length && `/${tasks.length}`} TASKS
      </Text>
      <Progress value={0.1} style={styles.progress} />
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  tasksCount: {
    fontSize: FONTSIZES.CAPTION,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.neutral[500],
  },
  progress: {
    marginTop: getUISize(2),
    marginBottom: getUISize(3),
  },
});
