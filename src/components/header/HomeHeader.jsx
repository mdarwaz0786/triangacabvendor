import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const HomeHeader = ({ navigation, mainTab, setMainTab }) => {
  const toggleTab = () => {
    setMainTab(mainTab === "local" ? "outstation" : "local");
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity
        onPress={() => navigation.openDrawer()}
        style={styles.left}
      >
        <Icon name="menu-outline" size={28} color="#fff" />
      </TouchableOpacity>
      <TouchableOpacity onPress={toggleTab} style={styles.toggleBtn}>
        <Text style={styles.toggleText}>
          {mainTab === "local" ? "Switch to Outstation" : "Switch to Local"}
        </Text>
      </TouchableOpacity>
      <View style={styles.logoContainer}>
        <Icon name="car-sport-outline" size={24} color="#fff" />
        <Text style={styles.logoText}>TirangaCab</Text>
      </View>
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  header: {
    height: 60,
    backgroundColor: "#4A90E2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 6,
  },
  toggleBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  toggleText: {
    color: "#4A90E2",
    fontWeight: "500",
  },
});
