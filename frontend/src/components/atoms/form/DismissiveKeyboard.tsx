import React from "react";
import { Keyboard, StyleSheet } from "react-native";
import { TouchableWithoutFeedback } from "react-native-gesture-handler";

interface DismissiveKeyboardProps {
  children?: React.ReactNode;
}

const DismissiveKeyboard: React.FC<DismissiveKeyboardProps> = ({
  children,
}) => {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      {children}
    </TouchableWithoutFeedback>
  );
};

export default DismissiveKeyboard;

const styles = StyleSheet.create({});
