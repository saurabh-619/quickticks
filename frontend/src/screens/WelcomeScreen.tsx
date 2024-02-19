import { CTAButton, Content, FadeView, Layout } from "@components";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { WelcomeScreenProps } from "../navigation";

const circleImgSource = require("@assets/images/circle.png");

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const onCTAClick = () => {
    navigation.push("HOME");
  };

  return (
    <Layout>
      <Content>
        <FadeView>
          <Text style={styles.appName}>quickticks</Text>
          <View style={styles.wrapper}>
            <Text style={styles.title}>welcome to quicktick!</Text>
            <Text style={styles.body}>
              experience elegance and simplicity in task management. stay
              organized, stay productive. let quicktick be your daily companion
              for achieving tasks with grace and efficiency. ready to embark on
              your productivity journey? let's begin!
            </Text>
          </View>
        </FadeView>
        <Image source={circleImgSource} style={styles.circleRight} />
        <Image source={circleImgSource} style={styles.circleLeft} />
      </Content>
      <CTAButton text="get started" onClick={onCTAClick} />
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
