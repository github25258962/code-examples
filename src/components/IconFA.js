import React from "react";
import { Text } from "react-native";
import colors from "../constants/colors";
import fa_icons from "../constants/fa_icons";

const IconFA = (props) => {
  const icon = fa_icons[props.icon];

  let style = { color: colors.regular, ...props.style };
  let char = "[?]";

  if (icon) {
    const valid_mask = icon.mask;
    let mask = valid_mask;
    if (props.regular) {
      mask = 1;
    } else if (props.solid) {
      mask = 2;
    } else if (props.brands) {
      mask = 4;
    }

    if ((valid_mask & mask) > 0) {
      char = String.fromCodePoint(icon.code);
      if ((mask & 2) > 0) {
        style.fontFamily = "FontAwesome5Free-Solid";
      } else if ((mask & 1) > 0) {
        style.fontFamily = "FontAwesome5Free-Regular";
      } else if ((mask & 4) > 0) {
        style.fontFamily = "FontAwesome5Brands-Regular";
      }
    }
  }
  if (props.color) {
    style.color = props.color;
  }
  if (props.size) {
    style.fontSize = props.size;
  }

  return <Text style={style}>{char}</Text>;
};

export default IconFA;
