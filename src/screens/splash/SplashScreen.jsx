import React from "react";
import { StyleSheet, View } from "react-native";
import FastImage from "react-native-fast-image";

const SplashScreen = () => {
  return (
    <View style={styles.container}>
      <FastImage
        source={require("../../assets/splash.gif")}
        style={styles.image}
        resizeMode={FastImage.resizeMode.cover}
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  image: {
    flex: 1,
    width: "100%",
    height: "100%"
  },
});
