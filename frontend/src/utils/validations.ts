import * as Yup from "yup";
import { allPriorities } from "./helpers";

export const todoValidationSchema = Yup.object().shape({
  title: Yup.string()
    .required("title is required")
    .trim()
    .min(5, "too short!")
    .max(60, "too long!"),
  subTodos: Yup.array().test(
    "subTodos",
    "Subtodos validation failed",
    (subTodos, ctx) => {
      if (!Array.isArray(subTodos)) {
        return ctx.createError({ message: "subtodos should be an array" });
      }

      const doesHaveIds = subTodos.every((subTodo) => Boolean(subTodo.id));
      if (!doesHaveIds) {
        return ctx.createError({ message: "subtodos should have ids" });
      }

      const doesHaveTitles = subTodos.every((subTodo) =>
        Boolean(subTodo.title)
      );
      if (!doesHaveTitles) {
        return ctx.createError({ message: "subtodos should have titles" });
      }
      return true;
    }
  ),
  priority: Yup.mixed().oneOf(allPriorities),
  deadline: Yup.date()
    .nullable()
    .min(new Date(), "deadline must be in the future"),
  sendNotification: Yup.boolean().notRequired().default(false),
  notifyBefore: Yup.number().default(15),
  description: Yup.string()
    .notRequired()
    .trim()
    .min(10, "too short!")
    .max(1500, "too long!"),
});

export const subTodoValidationSchema = Yup.object().shape({
  title: Yup.string()
    .required("subtodo title is required")
    .trim()
    .min(5, "too short!")
    .max(40, "too long!"),
});

export const descriptionValidationSchema = Yup.object().shape({
  description: Yup.string().trim().min(10, "too short!").max(1500, "too long!"),
});
