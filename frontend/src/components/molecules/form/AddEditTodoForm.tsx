import { AppInput, DeadlineInput } from "@components/atoms/form";
import { MutateTodoScreen, StackNavigation } from "@navigation";
import { useNavigation } from "@react-navigation/native";
import { getUISize } from "@styles";
import { Todo, TodoFormUI } from "@utils/schema";
import { todoValidationSchema } from "@utils/validations";
import { Formik } from "formik";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import AddSubTodo from "./AddSubTodo";
import DescriptionRow from "./DescriptionRow";
import NotificationRow from "./NotificationRow";
import PriorityPicker from "./PriorityPicker";
import { useToastContext } from "@hooks/useToastContext";

interface AddTodoFormProps {
  todo?: Todo;
  formType: MutateTodoScreen;
  onSubmit: any;
}

const AddEditTodoForm = React.forwardRef<any, AddTodoFormProps>(
  ({ todo, onSubmit, formType }, ref) => {
    const { showToast } = useToastContext();
    const navigation = useNavigation<StackNavigation>();

    const initialValues = {
      title: todo?.title ?? "",
      subTodos: todo?.subTodos ?? [],
      priority: todo?.priority ?? "MEDIUM",
      deadline: todo?.deadline ?? null,
      sendNotification: todo?.sendNotification ?? false,
      description: todo?.description ?? "",
    } as TodoFormUI;

    return (
      <ScrollView
        keyboardShouldPersistTaps="always"
        showsVerticalScrollIndicator={false}
        overScrollMode="never"
        style={styles.bottomMargin}
      >
        <Formik
          innerRef={ref}
          initialValues={initialValues}
          onSubmit={onSubmit}
          validationSchema={todoValidationSchema}
        >
          {({ handleBlur, handleChange, values, setFieldValue, errors }) => (
            <View style={styles.wrapper}>
              <AppInput
                value={values.title}
                placeholder="what's your next mission? *"
                onChange={handleChange("title")}
                onBlur={handleBlur("title")}
                error={errors.title}
              />
              <AddSubTodo
                subTodos={values.subTodos}
                onChange={(newSubTodos) =>
                  setFieldValue("subTodos", newSubTodos)
                }
                error={errors.subTodos as string}
              />
              <PriorityPicker
                value={values.priority}
                error={errors.priority}
                onValueChange={(itemValue) => {
                  setFieldValue("priority", itemValue);
                }}
              />
              <DeadlineInput
                value={values.deadline}
                error={errors.deadline}
                onSubmit={(newDeadline: string) =>
                  setFieldValue("deadline", newDeadline)
                }
              />
              <NotificationRow
                value={values.sendNotification}
                onChange={(value: boolean) => {
                  if (values.deadline === null) {
                    return showToast?.({
                      message: "please set the deadline first",
                      type: "error",
                    });
                  }
                  setFieldValue("sendNotification", value);
                }}
              />
              <DescriptionRow
                error={errors.description}
                handleAddDescriptionPress={() =>
                  navigation.navigate("DESCRIPTION", {
                    title: values.title,
                    value: values.description,
                    todo,
                    callBackScreen: formType,
                  })
                }
                onChange={(value: string) =>
                  setFieldValue("description", value)
                }
              />
            </View>
          )}
        </Formik>
        <View style={styles.bottomMargin} />
      </ScrollView>
    );
  }
);

export default AddEditTodoForm;

const styles = StyleSheet.create({
  wrapper: {
    gap: getUISize(4),
  },
  bottomMargin: {
    marginBottom: getUISize(2),
  },
});
