import { CTAButton, Content, Layout, PageTitle } from "@components";
import { DescriptionScreenProps } from "@navigation";
import { getUISize } from "@styles";
import { COLORS, FONTFAMILY, FONTSIZES } from "@theme";
import React, { useState } from "react";
import { StyleSheet } from "react-native";
import { TextInput } from "react-native-gesture-handler";

const DescriptionScreen: React.FC<DescriptionScreenProps> = ({
  navigation,
  route: {
    params: { title, value, todo, callBackScreen },
  },
}) => {
  const [text, setText] = useState(value);

  const handleOnSave = () => {
    if (callBackScreen === "ADD_TODO") {
      navigation.navigate("ADD_TODO", { descriptionText: text });
    } else if (callBackScreen === "EDIT_TODO") {
      todo && navigation.navigate("EDIT_TODO", { descriptionText: text, todo });
    } else {
      console.error("invalid screen");
    }
  };

  return (
    <Layout>
      <Content style={styles.content}>
        <PageTitle title={title || "todo description"} style={styles.title} />
        <TextInput
          value={text}
          multiline
          selectionColor={COLORS.brand}
          placeholder="jot down your task details..."
          placeholderTextColor={COLORS.neutral[400]}
          onChangeText={setText}
          style={styles.text}
          textAlignVertical="top"
          numberOfLines={100}
        />
      </Content>
      <CTAButton text="save" onClick={handleOnSave} />
    </Layout>
  );
};

export default DescriptionScreen;

const styles = StyleSheet.create({
  title: { marginBottom: getUISize(4.5) },
  text: {
    flex: 1,
    padding: getUISize(1.5),
    color: COLORS.white,
    backgroundColor: COLORS.neutral[800],
    fontFamily: FONTFAMILY.REGULAR,
    fontSize: FONTSIZES.BODY,
    borderRadius: 3,
  },
  content: { marginBottom: getUISize(5) },
});
