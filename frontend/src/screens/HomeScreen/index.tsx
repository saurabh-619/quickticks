import { CTAButton, Content, Layout } from "@components";
import { HomeScreenProps } from "@navigation";
import React from "react";
import { StyleSheet } from "react-native";
import { Header } from "./components";
import { EmptyTodoList } from "./components/atoms";

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const tasks = [];
  const handleAddTodo = (e: any) => {};

  return (
    <Layout>
      <Content>
        <Header />
        {tasks.length ? null : <EmptyTodoList />}
      </Content>
      {!!tasks.length && (
        <CTAButton text="add a new todo" onClick={handleAddTodo} />
      )}
    </Layout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
