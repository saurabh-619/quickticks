import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { PageTitle, Progress } from "@components";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { getUISize } from "@styles";
import { useDayContext } from "@hooks";

const Header = () => {
  const { dayData } = useDayContext();

  if (!dayData) return null;

  const getCompletedTasksText = () => {
    if (dayData.todos.length === 0) return 0;
    return Math.floor(dayData.todos.length * dayData.progress);
  };

  const getTotalTasksText = () => {
    return !!dayData.todos.length && `/${dayData.todos.length}`;
  };

  return (
    <View>
      <PageTitle title="monday," subtitle="10 feb" />
      <Text style={styles.tasksCount}>
        {getCompletedTasksText()}
        {getTotalTasksText()} TASKS
      </Text>
      <Progress value={dayData.progress} style={styles.progress} />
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
