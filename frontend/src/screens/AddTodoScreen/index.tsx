import { CTAButton, Content, Layout, PageTitle } from "@components";
import { AddTodoScreenProps } from "@navigation";
import { getUISize } from "@styles";
import React, { useRef } from "react";
import { StyleSheet } from "react-native";
import { AddTodoForm } from "./components";

const AddTodoScreen: React.FC<AddTodoScreenProps> = () => {
  const formRef = useRef(null);

  const handleSaveTodo = () => {
    // @ts-ignore
    formRef.current.handleSubmit();
  };

  const handleOnSubmit = (values: any) => {
    console.log(JSON.stringify(values));
  };

  return (
    <Layout>
      <Content>
        <PageTitle title="add a todo" style={styles.title} />
        <AddTodoForm ref={formRef} onSubmit={handleOnSubmit} />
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
