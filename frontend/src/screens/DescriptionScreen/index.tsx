import { CTAButton, Content, Layout, PageTitle } from "@components";
import { ErrorWrapper } from "@components/atoms/form";
import { useToastContext } from "@hooks/useToastContext";
import { DescriptionScreenProps } from "@navigation";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { descriptionValidationSchema } from "@utils/validations";
import { Formik } from "formik";
import React, { useRef } from "react";
import { StyleSheet } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const DescriptionScreen: React.FC<DescriptionScreenProps> = ({
  navigation,
  route: {
    params: { title, value, todo, callBackScreen },
  },
}) => {
  const { showToast } = useToastContext();
  const formRef = useRef<any>();

  const handleOnSave = (descriptionText: string) => {
    if (callBackScreen === "ADD_TODO") {
      navigation.navigate("ADD_TODO", { descriptionText });
    } else if (callBackScreen === "EDIT_TODO") {
      todo &&
        navigation.navigate("EDIT_TODO", {
          descriptionText,
          todo,
        });
    } else {
      console.error("invalid screen");
    }
  };

  const handleCTAClicked = () => {
    const { isValid, handleSubmit } = formRef.current;
    if (!isValid) {
      return showToast?.({
        type: "error",
        message: "please fill the form correctly",
      });
    }
    handleSubmit();
  };

  const initialValues = {
    description: value,
  };

  return (
    <Layout>
      <Content style={styles.content}>
        <PageTitle title={title || "todo description"} style={styles.title} />
        <Formik
          innerRef={formRef}
          initialValues={initialValues}
          validationSchema={descriptionValidationSchema}
          onSubmit={(values) => handleOnSave(values.description)}
        >
          {({ errors, handleChange, values }) => (
            <ErrorWrapper
              error={errors.description}
              style={styles.errorWrapper}
            >
              <TextInput
                value={values.description}
                multiline
                selectionColor={COLORS.brand}
                placeholder="jot down your task details..."
                placeholderTextColor={COLORS.neutral[400]}
                onChangeText={handleChange("description")}
                textAlignVertical="top"
                numberOfLines={100}
                style={styles.text}
              />
            </ErrorWrapper>
          )}
        </Formik>
      </Content>
      <CTAButton text="save" onClick={handleCTAClicked} />
    </Layout>
  );
};

export default DescriptionScreen;

const styles = StyleSheet.create({
  title: { marginBottom: getUISize(4.5) },
  errorWrapper: {
    flex: 1,
    backgroundColor: COLORS.neutral[800],
    borderRadius: 3,
  },
  text: {
    padding: getUISize(1.5),
    color: COLORS.white,
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.BODY,
  },
  content: { marginBottom: getUISize(5) },
});
