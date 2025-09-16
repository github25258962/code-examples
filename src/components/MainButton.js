import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import React from "react";
import fonts from "../constants/fonts";
import colors from "../constants/colors";

const SCREEN_HEIGHT = Dimensions.get("window").height;

const MainButton = ({
  text,
  onPress,
  style,
  buttonStyle,
  textStyle,
  disabled,
}) => {
  let touchableStyle = { ...styles.button, ...buttonStyle };
  if (disabled) {
    touchableStyle.backgroundColor = colors.off;
  }
  return (
    <View style={{ ...styles.main, ...style }}>
      <TouchableOpacity
        disabled={disabled}
        style={touchableStyle}
        onPress={onPress}
      >
        <Text style={{ ...styles.buttonEnterText, ...textStyle }}>{text}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default MainButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.regular,
    width: "90%",
    height: Math.sqrt(SCREEN_HEIGHT) * 1.7,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    fontFamily: fonts.regular,
    color: "white",
  },
  buttonEnterText: {
    color: "white",
    fontSize: SCREEN_HEIGHT * 0.02,
    fontFamily: fonts.regular,
  },
  main: {
    alignItems: "center",
  },
});
