import ChevronDownIcon from "@assets/images/icons/chevron-down.svg";
import OptionsIcon from "@assets/images/icons/options.svg";
import { IconButton, ScalableTouchView } from "@components";
import { getUISize } from "@styles";
import { COLORS, metrics } from "@theme";
import React from "react";
import { StyleSheet, View } from "react-native";

interface DetailsHeaderProps {
  handleClose: () => void;
  openMenu: () => void;
}

const DetailsHeader: React.FC<DetailsHeaderProps> = ({
  handleClose,
  openMenu,
}) => {
  return (
    <View style={styles.wrapper}>
      <IconButton onPress={handleClose}>
        <ChevronDownIcon
          style={styles.icon}
          strokeWidth={3}
          color={COLORS.white}
        />
      </IconButton>
      <ScalableTouchView onPress={openMenu}>
        <OptionsIcon style={styles.icon} strokeWidth={3} color={COLORS.brand} />
      </ScalableTouchView>
    </View>
  );
};

export default DetailsHeader;

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: getUISize(3.5),
  },
  icon: {
    height: getUISize(2.5),
    width: getUISize(2.5),
  },
  container: {
    height: metrics.screenHeight / 3,
    backgroundColor: "red",
  },
  text: {
    color: COLORS.white,
  },
});
