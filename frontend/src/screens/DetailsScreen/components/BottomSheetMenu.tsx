import { ScalableTouchView } from "@components";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React, {
  ForwardRefRenderFunction,
  forwardRef,
  useCallback,
  useMemo,
} from "react";
import { StyleSheet, Text } from "react-native";

import EditIcon from "@assets/images/icons/edit.svg";
import DeleteIcon from "@assets/images/icons/trash.svg";
import { useNavigation } from "@react-navigation/native";
import { StackNavigation } from "@navigation";
import { Todo } from "@utils/schema";
import { useDayContext } from "@hooks";

interface BottomSheetMenuProps {
  todo: Todo;
  children?: React.ReactNode;
}

const GetRow = ({
  icon,
  text,
  handlePress,
}: {
  icon: any;
  text: string;
  handlePress: any;
}) => (
  <ScalableTouchView style={styles.row} onPress={handlePress}>
    {icon}
    <Text style={styles.linkText}>{text}</Text>
  </ScalableTouchView>
);

const handlePress = () => {};

const BottomSheetMenu: ForwardRefRenderFunction<
  BottomSheetModal,
  BottomSheetMenuProps
> = ({ todo, children }, ref) => {
  const navigation = useNavigation<StackNavigation>();
  const { deleteATodo } = useDayContext();
  const snapPoints = useMemo(() => ["18%"], []);

  const dismiss = () => {
    // @ts-ignore
    ref.current?.dismiss();
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        onPress={dismiss}
        disappearsOnIndex={-2}
        appearsOnIndex={-1}
      />
    ),
    []
  );

  const handleEditOptionClicked = () => {
    navigation.navigate("EDIT_TODO", { todo });
    dismiss();
  };

  const handleDeleteOptionClicked = () => {
    navigation.goBack();
    setTimeout(() => deleteATodo?.(todo.id), 500);
  };

  return (
    <BottomSheetModalProvider>
      {children}
      <BottomSheetModal
        ref={ref}
        snapPoints={snapPoints}
        backdropComponent={renderBackdrop}
        backgroundStyle={styles.container}
        handleIndicatorStyle={styles.indicator}
      >
        <BottomSheetView style={styles.wrapper}>
          <GetRow
            icon={<EditIcon strokeWidth={2} style={styles.linkIcon} />}
            text="edit todo"
            handlePress={handleEditOptionClicked}
          />
          <GetRow
            icon={<DeleteIcon strokeWidth={2} style={styles.linkIcon} />}
            text="delete todo"
            handlePress={handleDeleteOptionClicked}
          />
        </BottomSheetView>
      </BottomSheetModal>
    </BottomSheetModalProvider>
  );
};

export default forwardRef(BottomSheetMenu);

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.neutral[800],
  },
  indicator: {
    backgroundColor: COLORS.neutral.default,
  },
  wrapper: {
    padding: getUISize(2),
    gap: getUISize(2.5),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: getUISize(2),
  },
  linkIcon: {
    height: getUISize(2.5),
    width: getUISize(2.5),
    color: COLORS.brand,
  },
  linkText: {
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.TITLE2,
    color: COLORS.white,
  },
});
