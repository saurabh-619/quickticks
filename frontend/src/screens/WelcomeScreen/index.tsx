import { CTAButton, Content, FadeView, Layout } from "@components";
import { useAppSettings } from "@hooks";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { WelcomeScreenProps } from "../../navigation";

const circleImgSource = require("@assets/images/circle.png");

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const { setAppDBSettings } = useAppSettings();

  const onCTAClick = () => {
    navigation.push("HOME");
    setAppDBSettings({ welcomeScreenViewed: true });
  };

  return (
    <Layout>
      <Content>
        <FadeView style={styles.circleLeft}>
          <Image source={circleImgSource} />
        </FadeView>
        <FadeView style={styles.circleRight}>
          <Image source={circleImgSource} />
        </FadeView>
        <FadeView>
          <Text style={styles.appName}>quickticks</Text>
        </FadeView>
        <View style={styles.wrapper}>
          <FadeView delay={500}>
            <Text style={styles.title}>welcome to quickticks!</Text>
          </FadeView>
          <FadeView delay={800}>
            <Text style={styles.body}>
              experience elegance and simplicity in task management. stay
              organized, stay productive. let quickticks be your daily companion
              for achieving tasks with grace and efficiency. ready to embark on
              your productivity journey? let's begin!
            </Text>
          </FadeView>
        </View>
      </Content>
      <FadeView delay={1500}>
        <CTAButton text="get started" onClick={onCTAClick} />
      </FadeView>
    </Layout>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  appName: {
    marginTop: 300,
    textAlign: "center",
    color: COLORS.white,
    fontSize: FONTSIZES.H3,
    fontFamily: FONTFAMILY.SEMIBOLD,
  },
  wrapper: {
    marginTop: getUISize(7),
  },
  title: {
    textAlign: "center",
    color: COLORS.neutral[300],
    fontSize: FONTSIZES.TITLE1,
    fontFamily: FONTFAMILY.REGULAR,
  },
  body: {
    marginTop: getUISize(1),
    textAlign: "center",
    color: COLORS.neutral[500],
    fontSize: FONTSIZES.BODY,
    fontFamily: FONTFAMILY.REGULAR,
  },
  circleRight: {
    position: "absolute",
    top: -50,
    right: -110,
  },
  circleLeft: {
    position: "absolute",
    height: 185,
    width: 185,
    bottom: 270,
    left: "-35%",
    zIndex: -1,
  },
});
