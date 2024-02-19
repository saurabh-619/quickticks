import { CTAButton, Content, Layout, PageTitle } from "@components";
import React from "react";
import { StyleSheet } from "react-native";
import { HomeScreenProps } from "../navigation";

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const handleAddTodo = (e: any) => {};

  return (
    <Layout>
      <Content>
        <PageTitle title="monday" />
      </Content>
      <CTAButton text="add a new todo" onClick={handleAddTodo} />
    </Layout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
