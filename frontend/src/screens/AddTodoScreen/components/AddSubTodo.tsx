import PlusIcon from "@assets/images/icons/plus.svg";
import { ScalableTouchView } from "@components";
import ErrorWrapper from "@components/atoms/form/ErrorWrapper";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { nanoId } from "@utils";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SubTodoUI } from "../types";
import AddSubTodoModal from "./AddSubTodoModal";
import SubTodoItem from "./SubTodoItem";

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
  const [oldSubtodoId, setOldSubtodoId] = useState<string>();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const closeModal = () => setTimeout(() => setIsModalVisible(false), 300);

  const showModal = (id?: string) => {
    setOldSubtodoId(id);
    setIsModalVisible(true);
  };

  const handleAddSubTodo = (subTodoTitle: string, id?: string) => {
    closeModal();

    let isEditOperation = false;
    const newSubTodos = subTodos.map((st) => {
      if (st.id === id) {
        // existing subtodo -> update the title
        isEditOperation = true;
        st.title = subTodoTitle;
      }
      return st;
    });
    if (!isEditOperation) {
      newSubTodos.push({
        id: nanoId(),
        title: subTodoTitle,
        completedAt: null,
      });
    }
    setTimeout(() => onChange(newSubTodos), 1200);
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
        <View>
          <ScalableTouchView
            onPress={showModal}
            style={styles.headerWrapper}
            animatedScale={0.99}
          >
            <Text style={styles.placeholder}>
              break it down into smaller steps...
            </Text>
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
                showModal={showModal}
              />
            ))}
        </View>
        <AddSubTodoModal
          visible={isModalVisible}
          dismiss={closeModal}
          onSubmit={handleAddSubTodo}
          oldData={subTodos.find((st) => st.id === oldSubtodoId)}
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
  plus: {
    height: getUISize(2),
    width: getUISize(2),
    color: COLORS.brand,
    marginRight: getUISize(2),
  },
  subTodos: {
    marginTop: getUISize(3),
    gap: getUISize(1.5),
  },
});
