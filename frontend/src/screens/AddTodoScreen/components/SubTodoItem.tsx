import { StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import TodoCircleIcon from "@screens/HomeScreen/components/atoms/TodoCircleIcon";
import { ScalableTouchView } from "@components";
import { getUISize } from "@styles";
import MinusIcon from "@assets/images/icons/minus.svg";
import { NotRequiredString } from "@utils";
import { SubTodoUI } from "../types";

interface SubTodoItemProps {
  subTodo: SubTodoUI;
  handleSubTodoRemove: () => void;
  handleSubTodoToggle: (hasCompleted: boolean) => void;
}

const SubTodoItem: React.FC<SubTodoItemProps> = ({
  subTodo,
  handleSubTodoRemove,
  handleSubTodoToggle,
}) => {
  const [isCompleted, setIsCompleted] = useState(false);

  const handleTodoCircleClicked = () => {
    const newStatus = !isCompleted;
    setIsCompleted(newStatus);
    handleSubTodoToggle(newStatus);
  };

  const getDoneStyle = (mandStyle: any) => {
    return [mandStyle, ...(false ? [styles.doneTodo] : [])];
  };

  return (
    <View style={styles.subTodo}>
      <ScalableTouchView
        onPress={handleTodoCircleClicked}
        animatedScale={0.97}
        style={styles.left}
      >
        <TodoCircleIcon
          strokeWidth={2}
          style={getDoneStyle(styles.circleIcon)}
          isCompleted={isCompleted}
        />
        <Text style={styles.title}>{subTodo.title}</Text>
      </ScalableTouchView>
      <ScalableTouchView
        style={styles.minusBg}
        animatedScale={0.9}
        onPress={handleSubTodoRemove}
      >
        <MinusIcon style={styles.minus} strokeWidth={3} />
      </ScalableTouchView>
    </View>
  );
};

export default SubTodoItem;

const styles = StyleSheet.create({
  subTodo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: getUISize(0.5),
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  doneTodo: {
    textDecorationLine: "line-through",
    textDecorationColor: COLORS.neutral[400],
    color: COLORS.neutral[400],
  },
  circleIcon: {
    marginRight: getUISize(1.25),
    width: getUISize(1.5),
    height: getUISize(1.5),
    color: COLORS.white,
  },
  title: {
    color: COLORS.white,
    fontFamily: FONTFAMILY.MEDIUM,
    fontSize: FONTSIZES.BODY,
  },
  minusBg: {
    paddingHorizontal: getUISize(2),
  },
  minus: {
    color: COLORS.neutral[200],
    width: getUISize(1.5),
    height: getUISize(1.5),
  },
});
