import { AppInput, DeadlineInput } from "@components/atoms/form";
import { useToastContext } from "@hooks/useToastContext";
import { MutateTodoScreen, StackNavigation } from "@navigation";
import { useNavigation } from "@react-navigation/native";
import { getUISize } from "@styles";
import { allowedNotifyBefore } from "@utils/constants";
import { NotificationChangeType, Todo, TodoFormUI } from "@utils/schema";
import { todoValidationSchema } from "@utils/validations";
import { Formik } from "formik";
import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import AddSubTodo from "./AddSubTodo";
import DescriptionRow from "./DescriptionRow";
import NotificationRow from "./NotificationRow";
import PriorityPicker from "./PriorityPicker";

interface AddTodoFormProps {
  todo?: Todo;
  formType: MutateTodoScreen;
  onSubmit: any;
}

const AddEditTodoForm = React.forwardRef<any, AddTodoFormProps>(
  ({ todo, onSubmit, formType }, ref) => {
    const { showToast } = useToastContext();
    const navigation = useNavigation<StackNavigation>();

    const getNextNotifyBeforeTime = () => {
      const currentTime = new Date().getTime();

      // @ts-ignore
      if (!ref?.current) {
        console.log("no current");
        return 0;
      }

      // @ts-ignore
      let { deadline, notifyBefore } = ref.current.values;

      if (!deadline) {
        console.log("no deadline");
        return 0;
      }

      deadline = new Date(deadline).getTime();

      const notifyTimes = allowedNotifyBefore.filter(
        (notifyTime) => deadline - notifyTime * 60 * 1000 > currentTime
      );
      const currentIndex = notifyTimes.indexOf(notifyBefore);
      const nextTime = notifyTimes[(currentIndex + 1) % notifyTimes.length];

      return nextTime ?? 0;
    };

    const initialValues = {
      title: todo?.title ?? "",
      subTodos: todo?.subTodos ?? [],
      priority: todo?.priority ?? "MEDIUM",
      deadline: todo?.deadline ?? null,
      sendNotification: todo?.sendNotification ?? false,
      notifyBefore: todo?.notifyBefore ?? getNextNotifyBeforeTime(),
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
                onSubmit={(newDeadline: string | null) => {
                  if (newDeadline === null) {
                    setFieldValue("sendNotification", false);
                  }
                  setFieldValue("deadline", newDeadline);
                }}
              />
              <NotificationRow
                sendNotificationValue={values.sendNotification}
                notifyBeforeValue={values.notifyBefore}
                getNextNotifyBeforeTime={getNextNotifyBeforeTime}
                onChange={(
                  value: boolean | number,
                  type: NotificationChangeType
                ) => {
                  if (type === "sendNotification" && values.deadline === null) {
                    return showToast?.({
                      message: "please set the deadline first",
                      type: "error",
                    });
                  }
                  setFieldValue(type, value);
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
