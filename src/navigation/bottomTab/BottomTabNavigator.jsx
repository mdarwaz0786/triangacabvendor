/* eslint-disable react/no-unstable-nested-components */
import React from "react";
import { StyleSheet, Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import WalletScreen from "../../screens/wallet/WalletScreen";
import ProfileScreen from "../../screens/profile/ProfileScreen";
import MyBookingsScreen from "../../screens/myBookings/MyBookingsScreen";
import HomeStackNavigator from "../stack/HomeStackNavigator"

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      backBehavior="history"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: [
          styles.tabBar,
          Platform.OS === "android" ? { elevation: 10 } : { shadowOpacity: 0.1 },
        ],
        tabBarActiveTintColor: "#4A90E2",
        tabBarInactiveTintColor: "#555",
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          switch (route.name) {
            case "Home":
              iconName = focused ? "home" : "home-outline";
              break;
            case "MyBookings":
              iconName = focused ? "calendar" : "calendar-outline";
              break;
            case "Wallet":
              iconName = focused ? "wallet" : "wallet-outline";
              break;
            case "Profile":
              iconName = focused ? "person" : "person-outline";
              break;
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} options={{ tabBarLabel: "Home" }} />
      <Tab.Screen name="MyBookings" component={MyBookingsScreen} options={{ tabBarLabel: "My Bookings" }} />
      <Tab.Screen name="Wallet" component={WalletScreen} options={{ tabBarLabel: "Wallet" }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: "Profile" }} />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;

const styles = StyleSheet.create({
  tabBar: {
    height: 65,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: "absolute",
    overflow: "hidden",
    paddingBottom: 8,
    paddingTop: 5,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});
