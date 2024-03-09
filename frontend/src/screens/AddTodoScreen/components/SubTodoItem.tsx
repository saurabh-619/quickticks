import MinusIcon from "@assets/images/icons/minus.svg";
import { ScalableTouchView } from "@components";
import TodoCircleIcon from "@screens/HomeScreen/components/atoms/TodoCircleIcon";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SubTodoUI } from "../types";

interface SubTodoItemProps {
  subTodo: SubTodoUI;
  handleSubTodoRemove: () => void;
  handleSubTodoToggle: (hasCompleted: boolean) => void;
  showModal: (id?: string) => void;
}

const SubTodoItem: React.FC<SubTodoItemProps> = ({
  subTodo,
  handleSubTodoRemove,
  handleSubTodoToggle,
  showModal,
}) => {
  const [isCompleted, setIsCompleted] = useState(Boolean(subTodo.completedAt));

  const handleSubTodoCircleClicked = () => {
    const newStatus = !isCompleted;
    setIsCompleted(newStatus);
    handleSubTodoToggle(newStatus);
  };

  const handleSubTodoClicked = () => {
    // check if edit screen
    if (subTodo.id) {
      showModal(subTodo.id);
    } else {
      handleSubTodoCircleClicked;
    }
  };

  const getDoneStyle = (mandStyle: any) => {
    return [mandStyle, ...(false ? [styles.doneTodo] : [])];
  };

  return (
    <View style={styles.subTodo}>
      <View style={styles.left}>
        <ScalableTouchView
          onPress={handleSubTodoCircleClicked}
          animatedScale={0.97}
        >
          <TodoCircleIcon
            strokeWidth={2}
            style={getDoneStyle(styles.circleIcon)}
            isCompleted={isCompleted}
          />
        </ScalableTouchView>
        <ScalableTouchView onPress={handleSubTodoClicked} animatedScale={0.97}>
          <Text style={styles.title}>{subTodo.title}</Text>
        </ScalableTouchView>
      </View>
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
    paddingHorizontal: getUISize(2.25),
  },
  minus: {
    color: COLORS.neutral[200],
    width: getUISize(1.5),
    height: getUISize(1.5),
  },
});
