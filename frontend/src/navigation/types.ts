import { NavigationProp } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import { Todo } from "@utils/schema";

export type RootStackParamList = {
  WELCOME: undefined;
  HOME: undefined;
  ADD_TODO: { descriptionText?: string };
  DESCRIPTION: {
    value: string;
    title: string;
  };
  DETAILS_SCREEN: { todo: Todo };
};

export type StackNavigation = NavigationProp<RootStackParamList>;

export type WelcomeScreenProps = StackScreenProps<
  RootStackParamList,
  "WELCOME"
>;

export type HomeScreenProps = StackScreenProps<RootStackParamList, "HOME">;

export type AddTodoScreenProps = StackScreenProps<
  RootStackParamList,
  "ADD_TODO"
>;

export type DescriptionScreenProps = StackScreenProps<
  RootStackParamList,
  "DESCRIPTION"
>;

export type DetailsScreenProps = StackScreenProps<
  RootStackParamList,
  "DETAILS_SCREEN"
>;
