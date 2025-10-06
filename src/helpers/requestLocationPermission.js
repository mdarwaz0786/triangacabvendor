import { PermissionsAndroid, Alert, Linking, Platform } from "react-native";
import { check, request, PERMISSIONS, RESULTS, openSettings } from "react-native-permissions";

const requestLocationPermission = async () => {
  try {
    if (Platform.OS === "android") {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "Location Permission",
          message: "This app needs access to your location to provide location-based features.",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Cancel",
          buttonPositive: "OK",
        },
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        return true;
      } else if (granted === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN) {
        Alert.alert(
          "Permission Required",
          "Location permission is required. Please enable it in app settings.",
          [{ text: "Open Settings", onPress: () => Linking.openSettings() }, { text: "Cancel" }]
        );
        return false;
      } else {
        Alert.alert("Permission Denied", "Location permission is required to use this feature.");
        return false;
      };
    } else if (Platform.OS === "ios") {
      const status = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);

      if (status === RESULTS.GRANTED) {
        return true;
      };

      if (status === RESULTS.DENIED) {
        const reqStatus = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
        return reqStatus === RESULTS.GRANTED;
      };

      if (status === RESULTS.BLOCKED) {
        Alert.alert(
          "Permission Blocked",
          "Location permission is blocked. Please enable it in Settings.",
          [{ text: "Open Settings", onPress: () => openSettings() }, { text: "Cancel" }]
        );
        return false;
      };

      return false;
    };
  } catch (error) {
    return false;
  };
};

export default requestLocationPermission;
