import { CTAButton, Content, Layout, PageTitle } from "@components";
import { useDayContext } from "@hooks";
import { AddTodoScreenProps } from "@navigation";
import { getUISize } from "@styles";
import React, { useRef } from "react";
import { StyleSheet } from "react-native";
import { AddTodoForm } from "./components";
import { TodoFormUI } from "./types";

const AddTodoScreen: React.FC<AddTodoScreenProps> = ({ navigation }) => {
  const { addATodo } = useDayContext();
  const formRef = useRef(null);

  const handleSaveTodo = () => {
    // @ts-ignore
    formRef.current.handleSubmit();
  };

  const handleOnSubmit = (values: TodoFormUI) => {
    navigation.goBack();
    setTimeout(() => {
      addATodo?.(values);
    }, 700);
  };

  return (
    <Layout>
      <Content>
        <PageTitle title="add a todo" style={styles.title} />
        <AddTodoForm
          ref={formRef}
          onSubmit={handleOnSubmit}
          formType="ADD_TODO"
        />
      </Content>
      <CTAButton onClick={handleSaveTodo} text="add" />
    </Layout>
  );
};

export default AddTodoScreen;

const styles = StyleSheet.create({
  title: {
    marginBottom: getUISize(3),
  },
});
