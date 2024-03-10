import { Blank, CTAButton, Content, Layout } from "@components";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useDayContext } from "@hooks";
import { DetailsScreenProps } from "@navigation";
import { Todo } from "@utils/schema";
import React, { useMemo, useRef } from "react";
import { BottomSheetMenu, DetailsHeader, TodoContent } from "./components";

const DetailsScreen: React.FC<DetailsScreenProps> = ({
  navigation,
  route: {
    params: { todoId },
  },
}) => {
  const { dayData, markATodoCompleted, markATodoUncompleted } = useDayContext();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const todo = useMemo(
    () => dayData?.todos.find((t) => t.id === todoId) || {},
    [dayData?.todos]
  ) as Todo;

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

  if (Object.keys(todo).length === 0) {
    return <Blank />;
  }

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
