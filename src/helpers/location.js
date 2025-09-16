import { Alert, Platform, PermissionsAndroid } from "react-native";
import Geolocation from "@react-native-community/geolocation";
import { useCallback } from "react";

export const useLocation = (onPermissionChanged, onLocationChanged) => {
  const requestPermissionAndGetLocation = useCallback(async () => {
    try {
      let permissionStatus = "";

      if (Platform.OS === "ios") {
        Geolocation.requestAuthorization();
        Geolocation.getCurrentPosition(
          (position) => {
            onLocationChanged(position);
          },
          (error) => {
            console.error("Location fetch error (iOS):", error);
            onLocationChanged(null);
          }
        );
        permissionStatus = "authorizedWhenInUse";
      } else if (Platform.OS === "android") {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: "Location Permission",
            message: "This app needs access to your location.",
            buttonNeutral: "Ask Me Later",
            buttonNegative: "Cancel",
            buttonPositive: "OK",
          }
        );

        permissionStatus =
          granted === PermissionsAndroid.RESULTS.GRANTED
            ? "authorized"
            : "denied";
        console.log("Permission status (Android):", permissionStatus);

        if (permissionStatus === "authorized") {
          Geolocation.getCurrentPosition(
            (position) => {
              console.log("Location fetched:", position);
              onLocationChanged(position);
            },
            (error) => {
              console.error("Location fetch error (Android):", error);
              onLocationChanged(null);
            }
          );
        } else {
          Alert.alert(
            "Permission Required",
            "Location access is needed for this feature."
          );
          onLocationChanged(null);
        }
      }

      onPermissionChanged(permissionStatus.startsWith("authorized"));
    } catch (error) {
      console.error("Permission request error:", error);
      onLocationChanged(null);
      onPermissionChanged(false);
    }
  }, [onPermissionChanged, onLocationChanged]);

  return { getLocation: requestPermissionAndGetLocation };
};
