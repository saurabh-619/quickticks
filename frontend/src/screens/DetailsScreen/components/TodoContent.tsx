import { Divider } from "@components";
import SubTodoList from "@screens/HomeScreen/components/atoms/SubTodoList";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import {
  getEllipsedText,
  getRemainingTimeFromCurrent,
  getTimeString,
} from "@utils";
import { Todo } from "@utils/schema";
import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";

interface TodoContentProps {
  todo: Todo;
}

const TodoContent: React.FC<TodoContentProps> = ({ todo }) => {
  const deadlineData = useMemo(() => {
    if (!todo.deadline) return null;
    const { isTimeOver, text } = getRemainingTimeFromCurrent(todo.deadline);
    const style = isTimeOver
      ? { color: COLORS.status.error.default }
      : { color: COLORS.brand };

    return {
      isTimeOver,
      text,
      style,
    };
  }, [todo]);

  const getNotificationString = (sendNotification: boolean) => {
    return `turned ${sendNotification ? "on" : "off"}`;
  };

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      overScrollMode="never"
      style={styles.bottomMargin}
    >
      <Text style={styles.title} numberOfLines={2}>
        {getEllipsedText(todo.title, 60)}
      </Text>
      {todo.description.length > 0 && (
        <View style={styles.descriptionWrapper}>
          <Text style={styles.sectionTitle}>description</Text>
          <Text style={styles.description}>{todo.description}</Text>
        </View>
      )}
      <Text style={styles.createdAt}>~ {getTimeString(todo.createdAt)}</Text>
      <Divider style={styles.divider} />
      <View style={styles.row}>
        <View>
          <Text style={styles.sectionTitle}>priority</Text>
          <Text style={styles.sectionValue}>{todo.priority.toLowerCase()}</Text>
        </View>
        <View>
          <Text style={[styles.sectionTitle, styles.textRight]}>reminder</Text>
          <Text style={styles.sectionValue}>
            {getNotificationString(Boolean(todo.sendNotification))}
          </Text>
        </View>
      </View>
      {todo.deadline && (
        <React.Fragment>
          <Text style={styles.sectionTitle}>
            time left ({getTimeString(todo.deadline)})
          </Text>
          <Text style={[styles.deadline, deadlineData?.style]}>
            {deadlineData?.text}
          </Text>
        </React.Fragment>
      )}
      {todo.subTodos.length > 0 && (
        <React.Fragment>
          <Text style={styles.sectionTitle}>subtodos</Text>
          <SubTodoList todo={todo} isReadOnly />
        </React.Fragment>
      )}
      {todo.completedAt && (
        <View>
          <Text style={styles.sectionTitle}>completed at</Text>
          <Text style={styles.sectionValue}>
            {getTimeString(todo.completedAt)}
          </Text>
        </View>
      )}
      <View style={styles.bottomMargin} />
    </ScrollView>
  );
};

export default TodoContent;

const styles = StyleSheet.create({
  bottomMargin: {
    marginBottom: getUISize(2),
  },
  title: {
    fontSize: FONTSIZES.H5,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.white,
  },
  descriptionWrapper: {
    marginBottom: getUISize(2),
  },
  sectionTitle: {
    marginTop: getUISize(3),
    fontSize: FONTSIZES.CAPTION,
    fontFamily: FONTFAMILY.REGULAR,
    color: COLORS.neutral[500],
  },
  description: {
    marginTop: getUISize(1),
    textAlign: "justify",
    fontSize: FONTSIZES.BODY,
    fontFamily: FONTFAMILY.REGULAR,
    color: COLORS.neutral[300],
    lineHeight: 1.25 * 16,
  },
  createdAt: {
    textAlign: "right",
    fontSize: FONTSIZES.BODY,
    fontFamily: FONTFAMILY.REGULAR,
    color: COLORS.neutral[50],
  },
  divider: {
    marginTop: getUISize(2),
  },
  mb3: { marginBottom: getUISize(3) },
  textRight: { textAlign: "right" },
  sectionValue: {
    fontSize: FONTSIZES.TITLE2,
    fontFamily: FONTFAMILY.MEDIUM,
    color: COLORS.white,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  deadline: {
    fontSize: FONTSIZES.H5,
    fontFamily: FONTFAMILY.MEDIUM,
  },
});
