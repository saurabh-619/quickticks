import { StackScreenProps } from "@react-navigation/stack";

export type RootStackParamList = {
  WELCOME: undefined;
  HOME: undefined;
  ADD_TODO: undefined;
};

export type WelcomeScreenProps = StackScreenProps<
  RootStackParamList,
  "WELCOME"
>;

export type HomeScreenProps = StackScreenProps<RootStackParamList, "HOME">;
export type AddTodoScreenProps = StackScreenProps<RootStackParamList, "ADD_TODO">;
