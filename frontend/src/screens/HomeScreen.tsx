import { Layout, PageTitle } from "@components";
import React from "react";
import { StyleSheet } from "react-native";
import { HomeScreenProps } from "../navigation";

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <Layout>
      <PageTitle title="monday" />
    </Layout>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  text: {
    fontSize: 48,
    color: "#000000",
  },
});
