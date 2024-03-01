import { AppInput, DeadlineInput } from "@components/atoms/form";
import { Picker } from "@react-native-picker/picker";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { allPriorities } from "@utils";
import { Formik } from "formik";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import AddSubTodo from "./AddSubTodo";
import DescriptionRow from "./DescriptionRow";
import NotificationRow from "./NotificationRow";

interface AddTodoFormProps {
  onSubmit: any;
}

const AddTodoForm = React.forwardRef<any, AddTodoFormProps>(
  ({ onSubmit }, ref) => {
    const initialValues = {
      title: "",
      subTodos: [],
      priority: "",
      deadline: null,
      sendNotification: false,
      description: "",
    };

    return (
      <ScrollView
        keyboardShouldPersistTaps="always"
        showsVerticalScrollIndicator={false}
        overScrollMode="never"
      >
        <Formik
          innerRef={ref}
          initialValues={initialValues}
          onSubmit={onSubmit}
        >
          {({ handleBlur, handleChange, values, setFieldValue }) => (
            <View style={styles.wrapper}>
              <AppInput
                value={values.title}
                placeholder="what's your next mission? *"
                onChange={handleChange("title")}
                onBlur={handleBlur("title")}
              />
              <AddSubTodo
                subTodos={values.subTodos}
                onChange={(newSubTodos: string[]) =>
                  setFieldValue("subTodos", newSubTodos)
                }
              />
              <Picker
                placeholder="adventure level..."
                selectedValue={values.priority}
                onValueChange={(itemValue) => {
                  setFieldValue("priority", itemValue);
                }}
                dropdownIconColor={COLORS.neutral[400]}
                dropdownIconRippleColor={COLORS.neutral[400]}
                mode="dropdown"
                style={styles.picker}
              >
                {allPriorities.map((priority) => (
                  <Picker.Item
                    key={priority}
                    label={priority.toLowerCase()}
                    value={priority}
                    style={styles.pickerItem}
                  />
                ))}
              </Picker>
              <DeadlineInput
                value={values.deadline}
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
                onChange={(value: string) =>
                  setFieldValue("description", value)
                }
              />
            </View>
          )}
        </Formik>
      </ScrollView>
    );
  }
);

export default AddTodoForm;

const styles = StyleSheet.create({
  wrapper: {
    gap: getUISize(4),
  },
  picker: {
    color: COLORS.neutral[400],
    backgroundColor: COLORS.neutral[800],
  },
  pickerItem: {
    color: COLORS.neutral[400],
    fontSize: FONTSIZES.BODY,
    fontFamily: FONTFAMILY.MEDIUM,
    backgroundColor: COLORS.neutral[800],
  },
});
