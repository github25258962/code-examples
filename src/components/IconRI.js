import React from "react";
import { Text } from "react-native";
import ri_icons from "../constants/ri_icons";

const IconRI = (props) => {
  let style = { ...props.style };
  let char = "[?]";

  const code = ri_icons[props.icon];
  if (code) {
    char = String.fromCodePoint(code);
    style.fontFamily = "ri-regular";
  }

  return <Text style={style}>{char}</Text>;
};

export default IconRI;
