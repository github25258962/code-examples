import React from "react";
import { View, Text, StyleSheet } from "react-native";
import colors from "../constants/colors";
import fonts from "../constants/fonts";
import IconFR from "./IconFR";

const PlaceBadge = (props) => {
  return (
    <View style={{ ...styles.root, ...props.style }}>
      {props.type === 0 && (
        <Text style={{ color: "white", fontSize: 7, fontFamily: fonts.black }}>
          NEW
        </Text>
      )}
      {props.type === 1 && <IconFR icon="logo" color="white" size={16} />}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    width: 25,
    height: 25,
    borderRadius: 40,
    backgroundColor: colors.fail,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default PlaceBadge;
