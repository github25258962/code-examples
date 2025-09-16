import { Platform, Dimensions } from "react-native";

export const IS_ANDROID = Platform.OS === "android";
export const DEVICE_WIDTH = Dimensions.get("window").width;
