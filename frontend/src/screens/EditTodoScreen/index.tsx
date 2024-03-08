import { CTAButton, Content, Layout, PageTitle } from "@components";
import { useDayContext } from "@hooks";
import { EditTodoScreenProps } from "@navigation";
import { AddTodoForm } from "@screens/AddTodoScreen/components";
import { TodoFormUI } from "@screens/AddTodoScreen/types";
import { getUISize } from "@styles";
import React, { useRef } from "react";
import { StyleSheet } from "react-native";

const EditTodoScreen: React.FC<EditTodoScreenProps> = ({
  navigation,
  route: {
    params: { todo },
  },
}) => {
  const { addATodo } = useDayContext();
  const formRef = useRef(null);

  const handleSaveTodo = () => {
    // @ts-ignore
    formRef.current.handleSubmit();
  };

  const handleOnSubmit = (values: TodoFormUI) => {
    navigation.goBack();
    console.log(JSON.stringify(values));
    // setTimeout(() => {
    //   addATodo?.(values);
    // }, 700);
  };

  return (
    <Layout>
      <Content>
        <PageTitle title="edit the todo" style={styles.title} />
        <AddTodoForm
          ref={formRef}
          onSubmit={handleOnSubmit}
          todo={todo}
          formType="EDIT_TODO"
        />
      </Content>
      <CTAButton onClick={handleSaveTodo} text="edit" />
    </Layout>
  );
};

export default EditTodoScreen;

const styles = StyleSheet.create({
  title: {
    marginBottom: getUISize(3),
  },
});
