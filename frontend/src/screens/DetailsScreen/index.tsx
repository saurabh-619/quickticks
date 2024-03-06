import { Content, Layout } from "@components";
import { DetailsScreenProps } from "@navigation";
import React, { useRef } from "react";
import { StyleSheet } from "react-native";
import { BottomSheetMenu, DetailsHeader } from "./components";
import { BottomSheetModal } from "@gorhom/bottom-sheet";

const DetailsScreen: React.FC<DetailsScreenProps> = ({
  navigation,
  route: {
    params: { todo },
  },
}) => {
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handleClose = () => navigation.goBack();
  const openMenu = () => {
    //   @ts-ignore
    bottomSheetModalRef.current?.present();
  };

  return (
    <BottomSheetMenu ref={bottomSheetModalRef}>
      <Layout>
        <Content>
          <DetailsHeader handleClose={handleClose} openMenu={openMenu} />
        </Content>
      </Layout>
    </BottomSheetMenu>
  );
};

export default DetailsScreen;

const styles = StyleSheet.create({});
