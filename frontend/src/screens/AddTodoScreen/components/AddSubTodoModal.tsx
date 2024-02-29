import { ScalableTouchView } from "@components";
import { AppInput } from "@components/atoms/form";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES, metrics } from "@theme";
import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ReactNativeModal from "react-native-modal";

interface AddSubTodoModalProps {
  visible: boolean;
  dismiss: any;
  onSubmit: (subTodoTitle: string) => void;
}

const AddSubTodoModal: React.FC<AddSubTodoModalProps> = ({
  visible,
  dismiss,
  onSubmit,
}) => {
  const [value, setValue] = useState("");

  const handleOnChange = (text: string) => setValue(text);

  const handleDismiss = () => {
    dismiss();
    setValue("");
  };

  const handleAddNewSubTodoPress = () => {
    value && value.trim().length > 0 && onSubmit(value);
    setValue("");
  };

  return (
    <ReactNativeModal
      animationIn="fadeInUp"
      animationOut="fadeOutDownBig"
      isVisible={visible}
      backdropOpacity={0.7}
      onBackdropPress={dismiss}
      onBackButtonPress={handleDismiss}
      avoidKeyboard={true}
      useNativeDriver={true}
      useNativeDriverForBackdrop={true}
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
          <View style={styles.ctasWrapper}>
            <ScalableTouchView onPress={handleDismiss}>
              <Text style={styles.cancelCTA}>cancel</Text>
            </ScalableTouchView>
            <ScalableTouchView onPress={handleAddNewSubTodoPress}>
              <Text style={styles.createNewCTA}>add</Text>
            </ScalableTouchView>
          </View>
        </View>
      </View>
    </ReactNativeModal>
  );
};

export default AddSubTodoModal;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    height: 175,
    width: "90%",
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
  ctasWrapper: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingVertical: getUISize(1),
    gap: getUISize(2),
  },
  cancelCTA: {
    color: COLORS.neutral[400],
    fontFamily: FONTFAMILY.SEMIBOLD,
    fontSize: FONTSIZES.TITLE2,
  },
  createNewCTA: {
    color: COLORS.brand,
    fontFamily: FONTFAMILY.SEMIBOLD,
    fontSize: FONTSIZES.TITLE2,
  },
});
