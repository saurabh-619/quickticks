import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import { COLORS, FONTFAMILY, FONTSIZES, metrics } from "@theme";
import { getUISize } from "@styles";
import { AppInput } from "@components/atoms/form";
import { ScalableTouchView } from "@components";

interface AddSubTodoModalProps {
  visible: boolean;
  dismiss: any;
  transparent?: boolean;
  onSubmit: (subTodoTitle: string) => void;
}

const AddSubTodoModal: React.FC<AddSubTodoModalProps> = ({
  visible,
  dismiss,
  transparent = true,
  onSubmit,
}) => {
  const [value, setValue] = useState("");

  const handleOnChange = (text: string) => setValue(text);

  const handleAddNewSubTodoPress = () => {
    value && value.trim().length > 0 && onSubmit(value);
    setValue("");
    dismiss();
  };

  return (
    <Modal
      animationType="slide"
      visible={visible}
      onRequestClose={dismiss}
      transparent={transparent}
    >
      <View style={styles.container}>
        <View style={styles.modal}>
          <View>
            <Text style={styles.title}>subtodo</Text>
            <AppInput
              placeholder="new smaller step? *"
              value={value}
              onChange={handleOnChange}
              style={styles.input}
            />
          </View>
          <ScalableTouchView>
            <Pressable onPress={handleAddNewSubTodoPress}>
              <Text style={styles.createNewCTA}>add</Text>
            </Pressable>
          </ScalableTouchView>
        </View>
      </View>
    </Modal>
  );
};

export default AddSubTodoModal;

const styles = StyleSheet.create({
  container: {
    height: metrics.screenHeight,
    width: metrics.screenWidth,
    backgroundColor: "transparent",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    height: 175,
    width: "80%",
    backgroundColor: COLORS.neutral[700],
    elevation: 5,
    paddingVertical: getUISize(2),
    paddingHorizontal: getUISize(2),
    justifyContent: "space-between",
  },
  title: {
    fontFamily: FONTFAMILY.MEDIUM,
    fontSize: FONTSIZES.TITLE2,
    color: COLORS.neutral[100],
  },
  input: {
    marginTop: getUISize(2),
  },
  createNewCTA: {
    color: COLORS.brand,
    fontFamily: FONTFAMILY.SEMIBOLD,
    fontSize: FONTSIZES.TITLE2,
    textAlign: "right",
  },
});
