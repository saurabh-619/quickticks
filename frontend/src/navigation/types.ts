import { StackScreenProps } from "@react-navigation/stack";

export type RootStackParamList = {
  WELCOME: undefined;
  HOME: undefined;
};

export type WelcomeScreenProps = StackScreenProps<
  RootStackParamList,
  "WELCOME"
>;

export type HomeScreenProps = StackScreenProps<RootStackParamList, "HOME">;
