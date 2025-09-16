import { StyleSheet, Text, TouchableOpacity } from "react-native";
import React from "react";
import IconFA from "../components/IconFA";
import fonts from "../constants/fonts";
import colors from "../constants/colors";

const NavigateButton = ({
  text,
  leftArrow,
  rightArrow,
  navigation,
  isBack,
  screen,
  onPress,
  color = colors.regular,
  style,
}) => {
  if (isBack) {
    onPress = () => navigation.goBack();
  }

  if (screen) {
    onPress = () => {
      console.info(screen);
      navigation.navigate(screen);
    };
  }

  return (
    <TouchableOpacity style={{ ...styles.main, ...style }} onPress={onPress}>
      {leftArrow && (
        <IconFA
          icon="chevron-left"
          style={{ fontSize: 12, color: { color } }}
        />
      )}

      <Text style={{ ...styles.text, color }}>{text}</Text>

      {rightArrow && (
        <IconFA
          icon="chevron-right"
          style={{ fontSize: 12, color: { color } }}
        />
      )}
    </TouchableOpacity>
  );
};

export default NavigateButton;

const styles = StyleSheet.create({
  main: {
    flexDirection: "row",
    alignItems: "center",
    padding: 5,
  },
  text: {
    paddingHorizontal: 13,
    fontSize: 16,
    fontFamily: fonts.regular,
  },
});
