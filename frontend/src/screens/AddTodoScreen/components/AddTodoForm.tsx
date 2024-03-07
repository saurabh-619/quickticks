import { AppInput, DeadlineInput } from "@components/atoms/form";
import { getUISize } from "@styles";
import { addTodoValidationSchema } from "@utils/validations";
import { Formik } from "formik";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { TodoFormUI } from "../types";
import AddSubTodo from "./AddSubTodo";
import DescriptionRow from "./DescriptionRow";
import NotificationRow from "./NotificationRow";
import PriorityPicker from "./PriorityPicker";

interface AddTodoFormProps {
  onSubmit: any;
}

const AddTodoForm = React.forwardRef<any, AddTodoFormProps>(
  ({ onSubmit }, ref) => {
    const initialValues = {
      title: "",
      subTodos: [],
      priority: "MEDIUM",
      deadline: null,
      sendNotification: false,
      description: "",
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
          validationSchema={addTodoValidationSchema}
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
                onChange={(value: boolean) =>
                  setFieldValue("sendNotification", value)
                }
              />
              <DescriptionRow
                title={values.title}
                value={values.description}
                error={errors.description}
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

export default AddTodoForm;

const styles = StyleSheet.create({
  wrapper: {
    gap: getUISize(4),
  },
  bottomMargin: {
    marginBottom: getUISize(2),
  },
});
