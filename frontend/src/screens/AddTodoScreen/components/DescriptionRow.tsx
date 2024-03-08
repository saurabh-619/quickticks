import PaperIcon from "@assets/images/icons/paper.svg";
import { ScalableTouchView } from "@components";
import ErrorWrapper from "@components/atoms/form/ErrorWrapper";
import { MutateTodoScreen, RootStackParamList } from "@navigation";
import { RouteProp, useRoute } from "@react-navigation/native";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";

interface DescriptionRowProps {
  error?: string;
  onChange: (value: string) => void;
  handleAddDescriptionPress: () => void;
}

const DescriptionRow: React.FC<DescriptionRowProps> = ({
  error,
  onChange,
  handleAddDescriptionPress,
}) => {
  const route = useRoute<RouteProp<RootStackParamList, MutateTodoScreen>>();

  useEffect(() => {
    if (route?.params?.descriptionText)
      onChange(route?.params?.descriptionText);
  }, [route?.params?.descriptionText]);

  return (
    <ErrorWrapper error={error}>
      <View style={styles.row}>
        <View style={styles.left}>
          <PaperIcon style={styles.paper} />
          <Text style={styles.title}>details</Text>
        </View>
        <ScalableTouchView onPress={handleAddDescriptionPress}>
          <Text style={styles.createNewCTA}>jot it!</Text>
        </ScalableTouchView>
      </View>
    </ErrorWrapper>
  );
};

export default DescriptionRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: getUISize(1.5),
  },
  paper: {
    height: getUISize(2.5),
    width: getUISize(2.5),
    color: COLORS.white,
  },
  title: {
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.TITLE1,
    color: COLORS.white,
  },
  createNewCTA: {
    color: COLORS.brand,
    fontFamily: FONTFAMILY.SEMIBOLD,
    fontSize: FONTSIZES.CAPTION,
    textDecorationLine: "underline",
    textDecorationColor: COLORS.brand,
    paddingHorizontal: getUISize(1),
  },
});
