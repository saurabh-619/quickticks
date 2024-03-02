import BellIcon from "@assets/images/icons/bell.svg";
import AppSwitch from "@components/atoms/form/AppSwitch";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface NotificationRowProps {
  value: boolean;
  onChange: (value: boolean) => void;
}

const NotificationRow: React.FC<NotificationRowProps> = ({
  value,
  onChange,
}) => {
  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <BellIcon style={styles.bell} />
        <Text style={styles.title}>reminder</Text>
        <Text style={styles.time}>(15 min before)</Text>
      </View>
      <AppSwitch
        value={value}
        onChange={onChange}
        inActiveTrackColor={COLORS.neutral[800]}
        activeTrackColor={COLORS.brand}
        thumbColor={COLORS.white}
      />
    </View>
  );
};

export default NotificationRow;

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
  bell: {
    height: getUISize(2.5),
    width: getUISize(2.5),
    color: COLORS.white,
  },
  title: {
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.TITLE1,
    color: COLORS.white,
  },
  time: {
    paddingTop: getUISize(0.5),
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.CAPTION,
    color: COLORS.neutral[600],
  },
});
