import { CTAButton, Content, Layout } from "@components";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useDayContext } from "@hooks";
import { DetailsScreenProps } from "@navigation";
import React, { useRef } from "react";
import { StyleSheet } from "react-native";
import { BottomSheetMenu, DetailsHeader, TodoContent } from "./components";

const DetailsScreen: React.FC<DetailsScreenProps> = ({
  navigation,
  route: {
    params: { todo },
  },
}) => {
  const { markATodoCompleted, markATodoUncompleted } = useDayContext();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handleClose = () => navigation.goBack();
  const openMenu = () => {
    //   @ts-ignore
    bottomSheetModalRef.current?.present();
  };

  const handleMarkAsComplete = () => {
    if (todo.completedAt) {
      markATodoUncompleted?.(todo.id);
    } else {
      markATodoCompleted?.(todo.id);
    }
    navigation.goBack();
  };

  const getCTAText = () => `mark as ${todo.completedAt ? "un" : ""}completed`;

  return (
    <BottomSheetMenu ref={bottomSheetModalRef} todo={todo}>
      <Layout>
        <Content>
          <DetailsHeader handleClose={handleClose} openMenu={openMenu} />
          <TodoContent todo={todo} />
        </Content>
        <CTAButton text={getCTAText()} onClick={handleMarkAsComplete} />
      </Layout>
    </BottomSheetMenu>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({});
