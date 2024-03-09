import { ScalableTouchView } from "@components";
import { AppInput } from "@components/atoms/form";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { SubTodoUI } from "@utils/schema";
import { addSubTodoValidationSchema } from "@utils/validations";
import { Formik } from "formik";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import ReactNativeModal from "react-native-modal";

interface AddSubTodoModalProps {
  visible: boolean;
  dismiss: any;
  oldData?: SubTodoUI;
  onSubmit: (subTodoTitle: string, id?: string) => void;
}

const AddSubTodoModal: React.FC<AddSubTodoModalProps> = ({
  visible,
  dismiss,
  onSubmit,
  oldData,
}) => {
  const handleDismiss = (resetForm?: Function) => () => {
    dismiss();
    resetForm?.();
  };

  const getActionText = () => (oldData ? "edit" : "add");

  const initialValues = {
    title: oldData?.title ?? "",
  };

  return (
    <ReactNativeModal
      animationIn="fadeInUp"
      animationOut="fadeOutDownBig"
      isVisible={visible}
      backdropOpacity={0.7}
      onBackdropPress={dismiss}
      onBackButtonPress={handleDismiss()}
      avoidKeyboard={true}
      useNativeDriver={true}
      useNativeDriverForBackdrop={true}
    >
      <View style={styles.container}>
        <Formik
          initialValues={initialValues}
          onSubmit={(values) => onSubmit(values.title, oldData?.id)}
          validationSchema={addSubTodoValidationSchema}
        >
          {({ values, handleChange, resetForm, handleSubmit, errors }) => (
            <View style={styles.modal}>
              <View>
                <Text style={styles.title}>subtodo</Text>
                <AppInput
                  placeholder="new smaller step? *"
                  value={values.title}
                  onChange={handleChange("title")}
                  error={errors.title}
                  style={styles.input}
                />
              </View>
              <View style={styles.ctasWrapper}>
                <ScalableTouchView onPress={handleDismiss(resetForm)}>
                  <Text style={styles.cancelCTA}>cancel</Text>
                </ScalableTouchView>
                <ScalableTouchView onPress={handleSubmit}>
                  <Text style={styles.createNewCTA}>{getActionText()}</Text>
                </ScalableTouchView>
              </View>
            </View>
          )}
        </Formik>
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
