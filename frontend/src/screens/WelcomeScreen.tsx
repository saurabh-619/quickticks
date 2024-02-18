import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { WelcomeScreenProps } from "../navigation";

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const onPress = () => {
    navigation.replace("HOME");
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text>Press Here</Text>
      </TouchableOpacity>
    </View>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  button: {
    alignItems: "center",
    backgroundColor: "#DDDDDD",
    padding: 10,
  },
  countContainer: {
    alignItems: "center",
    padding: 10,
  },
});
