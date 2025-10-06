import Geolocation from "react-native-geolocation-service";
import requestLocationPermission from "./requestLocationPermission.js";
import { Alert } from "react-native";

const getCurrentLocation = async () => {
  const hasPermission = await requestLocationPermission();

  if (!hasPermission) {
    Alert.alert("Permission Denied", "Cannot get current location without permission.");
    return null;
  };

  return new Promise((resolve) => {
    Geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        if (error.code === 2) {
          Alert.alert(
            "Location Disabled",
            "Please turn on location services (GPS) to continue."
          );
        } else if (error.code === 1) {
          Alert.alert(
            "Permission Denied",
            "Location permission is required to get current location."
          );
        } else {
          Alert.alert("Error", `Failed to get current location. ${error.message}`);
        };
        resolve(null);
      },
      {
        enableHighAccuracy: true,
        timeout: 25000,
        maximumAge: 10000,
        forceRequestLocation: true,
        showLocationDialog: true,
      },
    );
  });
};

export default getCurrentLocation;



