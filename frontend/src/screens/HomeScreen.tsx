import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { HomeScreenProps } from "../navigation";
import React from "react";

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  return (
    <View>
      <Text style={styles.text}>HomeScreen</Text>
      <TouchableOpacity onPress={() => navigation.replace("WELCOME")}>
        <Text style={{ color: "red" }}>Go to welcome</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  text: {
    fontSize: 48,
    color: "#000000",
  },
});
