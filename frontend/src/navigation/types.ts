import { NavigationProp } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";

export type RootStackParamList = {
  WELCOME: undefined;
  HOME: undefined;
  ADD_TODO: { descriptionText?: string };
  DESCRIPTION: {
    value: string;
    title: string;
  };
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
