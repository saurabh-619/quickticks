import BellIcon from "@assets/images/icons/bell.svg";
import { ScalableTouchView } from "@components/atoms";
import { AppSwitch } from "@components/atoms/form";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import { NotificationChangeType } from "@utils/schema";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

interface NotificationRowProps {
  sendNotificationValue: boolean;
  notifyBeforeValue: number;
  getNextNotifyBeforeTime: () => number;
  onChange: (value: boolean | number, type: NotificationChangeType) => void;
}

const NotificationRow: React.FC<NotificationRowProps> = ({
  sendNotificationValue,
  notifyBeforeValue,
  getNextNotifyBeforeTime,
  onChange,
}) => {
  const handleTimePress = () => {
    const nextNotifyTime = getNextNotifyBeforeTime();
    onChange(nextNotifyTime, "notifyBefore");
  };

  const handleSendNotificationChange = (newValue: boolean) =>
    onChange(newValue, "sendNotification");

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <BellIcon style={styles.bell} />
        <Text style={styles.title}>reminder</Text>
        <ScalableTouchView onPress={handleTimePress} animatedScale={0.99}>
          <Text style={styles.time}>({notifyBeforeValue} min before)</Text>
        </ScalableTouchView>
      </View>
      <AppSwitch
        value={sendNotificationValue}
        onChange={handleSendNotificationChange}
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
    paddingTop: getUISize(0.25),
    marginLeft: getUISize(-0.5),
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.CAPTION,
    color: COLORS.neutral[600],
    textDecorationLine: "underline",
  },
});
