import PlusIcon from "@assets/images/icons/plus.svg";
import { ScalableTouchView } from "@components";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React, { useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TouchableHighlight,
  View,
} from "react-native";
import uuid from "react-native-uuid";
import AddSubTodoModal from "./AddSubTodoModal";
import SubTodoItem from "./SubTodoItem";
import { nanoId } from "@utils";
import ErrorWrapper from "@components/atoms/form/ErrorWrapper";
import { SubTodoUI } from "../types";

interface AddSubTodoProps {
  subTodos: SubTodoUI[];
  onChange: (newSubTodos: SubTodoUI[]) => void;
  error?: string;
}

const AddSubTodo: React.FC<AddSubTodoProps> = ({
  subTodos,
  onChange,
  error,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const closeModal = () => setTimeout(() => setIsModalVisible(false), 300);

  const showModal = () => setIsModalVisible(true);

  const handleAddSubTodo = (subTodoTitle: string) => {
    closeModal();
    setTimeout(
      () =>
        onChange([
          ...subTodos,
          { id: nanoId(), title: subTodoTitle, completedAt: null },
        ]),
      1200
    );
  };

  const handleSubTodoRemove = (id: string) => () => {
    onChange(subTodos.filter((subTodo) => subTodo.id !== id));
  };

  const handleSubTodoToggle = (id: string) => (hasCompleted: boolean) => {
    const updatedSubTodos = subTodos.map((subTodo) => {
      if (subTodo.id === id) {
        subTodo.completedAt = hasCompleted ? new Date().toISOString() : null;
      }
      return subTodo;
    });
    onChange(updatedSubTodos);
  };

  return (
    <ErrorWrapper error={error}>
      <View style={styles.container}>
        <View style={styles.headerWrapper}>
          <Text style={styles.placeholder}>
            break it down into smaller steps...
          </Text>
          <ScalableTouchView
            onPress={showModal}
            style={styles.plusBg}
            animatedScale={0.9}
          >
            <PlusIcon style={styles.plus} strokeWidth={3} />
          </ScalableTouchView>
        </View>
        <View style={styles.subTodos}>
          {subTodos.length !== 0 &&
            subTodos.map((subTodo) => (
              <SubTodoItem
                key={subTodo.id}
                subTodo={subTodo}
                handleSubTodoRemove={handleSubTodoRemove(subTodo.id)}
                handleSubTodoToggle={handleSubTodoToggle(subTodo.id)}
              />
            ))}
        </View>
        <AddSubTodoModal
          visible={isModalVisible}
          dismiss={closeModal}
          onSubmit={handleAddSubTodo}
        />
      </View>
    </ErrorWrapper>
  );
};

export default AddSubTodo;

const styles = StyleSheet.create({
  container: {
    paddingVertical: getUISize(1.5),
    paddingLeft: getUISize(2),
    backgroundColor: COLORS.neutral[800],
    borderRadius: 3,
  },
  headerWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  placeholder: {
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.BODY,
    color: COLORS.neutral[400],
  },
  plusBg: {
    paddingHorizontal: getUISize(2),
  },
  plus: {
    height: getUISize(2),
    width: getUISize(2),
    color: COLORS.brand,
  },
  subTodos: {
    marginTop: getUISize(3),
    gap: getUISize(1.5),
  },
});
