import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React, { useEffect } from "react";
import { NativeModules, StyleSheet, Text, TextStyle, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
const { StatusBarManager } = NativeModules;

import CloseIcon from "@assets/images/icons/close.svg";
import ErrorIcon from "@assets/images/icons/error.svg";
import SuccessIcon from "@assets/images/icons/success.svg";
import WarningIcon from "@assets/images/icons/warning.svg";
import { ScalableTouchView } from "@components/atoms";
import { useToastContext } from "@hooks/useToastContext";
import { getEllipsedText } from "@utils";

const OFFSET = StatusBarManager.HEIGHT + getUISize(4);

const Toast = () => {
  const { toast, hideToast } = useToastContext();
  const toastTranslateY = useSharedValue(-OFFSET);

  useEffect(() => {
    if (toast?.visible) {
      toastTranslateY.value = withTiming(OFFSET, {
        duration: 300,
      });
    } else {
      toastTranslateY.value = withTiming(-OFFSET, {
        duration: 450,
      });
    }
  }, [toast]);

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateY: toastTranslateY.value }],
  }));

  const getIcon = () => {
    switch (toast?.type) {
      case "success":
        return (
          <SuccessIcon style={[styles.icon, styles.success as TextStyle]} />
        );
      case "error":
        return <ErrorIcon style={[styles.icon, styles.error as TextStyle]} />;
      case "warning":
        return (
          <WarningIcon style={[styles.icon, styles.warning as TextStyle]} />
        );
    }

    return <WarningIcon style={[styles.icon, styles.warning as TextStyle]} />;
  };

  const getTitle = () => {
    switch (toast?.type) {
      case "success":
        return (
          <Text style={[styles.title, styles.success as TextStyle]}>
            {toast.title ?? "success"}
          </Text>
        );
      case "error":
        return (
          <Text style={[styles.title, styles.error as TextStyle]}>
            {toast.title ?? "error"}
          </Text>
        );
      case "warning":
        return (
          <Text style={[styles.title, styles.warning as TextStyle]}>
            {toast.title ?? "warning"}
          </Text>
        );
    }
  };

  const handleToastClose = () => toast?.id && hideToast?.(toast.id);

  if (toast === null) return null;

  return (
    <Animated.View style={[styles.wrapper, animatedStyles]}>
      <View style={styles.content}>
        <View style={styles.row}>
          <View style={styles.center}>
            {getIcon()}
            <View style={styles.mainContent}>
              {getTitle()}
              {toast.message && (
                <Text numberOfLines={2} style={styles.text}>
                  {getEllipsedText(toast.message, 120)}
                </Text>
              )}
            </View>
          </View>
          <ScalableTouchView
            onPress={handleToastClose}
            style={styles.closeIconBg}
          >
            <CloseIcon style={styles.closeIcon} />
          </ScalableTouchView>
        </View>
      </View>
    </Animated.View>
  );
};

export default Toast;

const styles = StyleSheet.create({
  wrapper: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    paddingHorizontal: getUISize(2),
  },
  content: {
    minHeight: getUISize(4),
    backgroundColor: COLORS.neutral[800],
    borderRadius: 3,
    paddingHorizontal: getUISize(1),
    paddingVertical: getUISize(2),
    elevation: 10,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  icon: {
    height: getUISize(2.5),
    width: getUISize(2.5),
  },
  success: {
    color: COLORS.brand,
  },
  error: {
    color: COLORS.status.error.default,
  },
  warning: {
    color: COLORS.status.warning,
  },
  center: { flexDirection: "row" },
  mainContent: {
    width: "82%",
    marginLeft: getUISize(1),
  },
  title: {
    fontSize: FONTSIZES.BODY,
    fontFamily: FONTFAMILY.SEMIBOLD,
  },
  text: {
    color: COLORS.neutral[50],
    fontSize: FONTSIZES.CAPTION,
    fontFamily: FONTFAMILY.REGULAR,
  },
  closeIconBg: {
    padding: getUISize(0.5),
  },
  closeIcon: {
    height: getUISize(2.5),
    width: getUISize(2.5),
    color: COLORS.neutral[600],
  },
});
