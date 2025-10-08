/* eslint-disable eqeqeq */
/* eslint-disable react/no-unstable-nested-components */
import React from "react";
import { StyleSheet, Platform } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import ProfileScreen from "../../screens/profile/ProfileScreen";
import MyBookingsScreen from "../../screens/myBookings/MyBookingsScreen";
import VendorMyBookingsScreen from "../../screens/vendor/myBooking/MyBookingScreen";
import CarAssignScreen from "../../screens/carAssign/CarAssignScreen";
import HomeStackNavigator from "../stack/HomeStackNavigator"
import { useAuth } from "../../context/auth.context";
import HomeScreen from "../../screens/vendor/home/HomeScreen";
import OtpScreen from "../../screens/vendor/otp/OtpScreen";
import WalletScreen from "../../screens/vendor/wallet/WalletScreen";

const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  const { user } = useAuth();
  const role = user?.role;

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
            case "CarAssign":
              iconName = focused ? "car" : "car-outline";
              break;
            case "Profile":
              iconName = focused ? "person" : "person-outline";
              break;
            case "Wallet":
              iconName = focused ? "wallet" : "wallet-outline";
              break;
            case "OTP":
              iconName = focused ? "key" : "key-outline";
              break;
            default:
              iconName = "ellipse";
              break;
          };
          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >
      {
        role == "2" ? (
          <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: "Home" }} />
        ) : (
          <Tab.Screen name="Home" component={HomeStackNavigator} options={{ tabBarLabel: "Home" }} />
        )
      }
      {role == "2" && <Tab.Screen name="OTP" component={OtpScreen} options={{ tabBarLabel: "OTP" }} />}

      {
        role == "2" ? (
          <Tab.Screen name="MyBookings" component={VendorMyBookingsScreen} options={{ tabBarLabel: "Bookings" }} />
        ) : (
          <Tab.Screen name="MyBookings" component={MyBookingsScreen} options={{ tabBarLabel: "Bookings" }} />
        )
      }

      {role == "3" && <Tab.Screen name="CarAssign" component={CarAssignScreen} options={{ tabBarLabel: "Car Assign" }} />}
      {role == "2" && <Tab.Screen name="Wallet" component={WalletScreen} options={{ tabBarLabel: "Wallet" }} />}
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
