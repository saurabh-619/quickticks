import { PageTitle, Progress } from "@components";
import { useDayContext } from "@hooks";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { getCurrentDateString, getCurrentDayString } from "@utils";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Header = () => {
  const { dayData } = useDayContext();

  const getCompletedTasksText = () => {
    if (!dayData || dayData.todos.length === 0) return 0;
    return Math.floor(dayData.todos.length * dayData.progress);
  };

  const getTotalTasksText = () => {
    return dayData?.todos.length ? `/${dayData.todos.length}` : "";
  };

  return (
    <View>
      <PageTitle
        title={`${getCurrentDayString()},`}
        subtitle={`${getCurrentDateString()}`}
      />
      <Text style={styles.tasksCount}>
        {getCompletedTasksText()}
        {getTotalTasksText()} TASKS
      </Text>
      <Progress value={dayData?.progress} style={styles.progress} />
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
