import React from "react";
import { Text, StyleSheet } from "react-native";
import colors from "../constants/colors";

const icons = {
  star: 0xe920,
  "star-fill": 0xe921,
  marker: 0xe900,
  "marker-fill": 0xe901,
  tiles: 0xe902,
  "tiles-fill": 0xe903,
  heart: 0xe904,
  "heart-fill": 0xe905,
  profile: 0xe906,
  "profile-fill": 0xe907,
  info: 0xe908,
  "info-fill": 0xe909,
  bolt: 0xe90a,
  "bolt-fill": 0xe90b,
  check: 0xe90c,
  "check-fill": 0xe90d,
  unknown: 0xe90e,
  "ok-fill": 0xe90f,
  air: 0xe910,
  water: 0xe911,
  mountains: 0xe912,
  smile: 0xe913,
  sport: 0xe914,
  trees: 0xe915,
  speed: 0xe916,
  camera: 0xe917,
  globe: 0xe918,
  logo: 0xe919,
  ok: 0xe91a,
  ruble: 0xe91b,
  search: 0xe91c,
  share: 0xe91d,
  target: 0xe91e,
  trash: 0xe91f,
};

const IconFR = (props) => {
  let style = { ...styles.main, ...props.style };
  let char = "[?]";

  const code = icons[props.icon];
  if (code) {
    char = String.fromCodePoint(code);
  }
  if (props.color) {
    style.color = props.color;
  }
  if (props.size) {
    style.fontSize = props.size;
  }

  return <Text style={style}>{char}</Text>;
};

const styles = StyleSheet.create({
  main: {
    fontFamily: "Icons",
    color: colors.regular,
  },
});

export default IconFR;
