/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { useAuth } from "../../context/auth.context";

const getActiveRouteName = (state) => {
  if (!state || !state.routes || state.index === undefined) return null;
  const route = state.routes[state.index];
  if (route.state) {
    return getActiveRouteName(route.state);
  };
  return route.name;
};

const CustomDrawer = ({ navigation }) => {
  const { logOutUser, user } = useAuth();

  const bottomTabRoutes = ["Home", "Profile", "MyBookings", "Wallet", "OTP", "CarAssign"];

  const allDrawerItems = useMemo(() => [
    { label: "Home", icon: "home-outline", route: "Home", roles: [2, 3] },
    { label: "Wallet", icon: "wallet-outline", route: "Wallet", roles: [2] },
    { label: "KYC", icon: "id-card-outline", route: "KYC", roles: [2, 3] },
    { label: "My Car", icon: "car-sport-outline", route: "MyCar", roles: [2] },
    { label: "OTP", icon: "key-outline", route: "OTP", roles: [2] },
    { label: "Refund Policy", icon: "document-text-outline", route: "RefundPolicy", roles: [2] },
    { label: "Bookings", icon: "calendar-outline", route: "MyBookings", roles: [2, 3] },
    { label: "Profile", icon: "person-outline", route: "Profile", roles: [2, 3] },
    { label: "Car Assign", icon: "car-outline", route: "CarAssign", roles: [3] },
    { label: "Terms & Conditions", icon: "file-tray-outline", route: "TermsCondition", roles: [2, 3] },
    { label: "Help & Support", icon: "help-outline", route: "HelpSupport", roles: [2, 3] },
  ], [user?.role]);

  const drawerItems = allDrawerItems.filter((item) => item.roles.includes(Number(user?.role)));

  const currentRoute = useMemo(() => getActiveRouteName(navigation.getState()), [navigation.getState()]);

  const handleNavigation = (route) => {
    if (bottomTabRoutes.includes(route)) {
      navigation.navigate("BottomTab", { screen: route });
    } else {
      navigation.navigate(route);
    };
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          style={styles.avatar}
          source={
            user?.profile_image
              ? {
                uri: `https://tirangacab.com/media/uploads/users/${user?.profile_image}`,
                cache: 'force-cache',
              }
              : require("../../assets/avatar.png")
          }
          defaultSource={require("../../assets/avatar.png")}
          resizeMode="cover"
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{user?.name}</Text>
          <Text style={styles.userDetails}>{user?.mobile}</Text>
          <Text style={styles.userDetails}>{user?.email}</Text>
        </View>
      </View>

      {/* NAVIGATION ITEMS */}
      <ScrollView
        style={styles.navContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {drawerItems.map((item, index) => {
          const isActive = currentRoute === item.route;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.navItem, isActive && styles.activeNavItem]}
              onPress={() => handleNavigation(item.route)}
            >
              <Icon name={item.icon} size={22} color={isActive ? "#4A90E2" : "#555"} />
              <Text style={[styles.navLabel, { color: isActive ? "#4A90E2" : "#555" }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={logOutUser}>
          <Icon name="log-out-outline" size={22} color="#fff" />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default React.memo(CustomDrawer);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    backgroundColor: "#4A90E2",
    padding: 20,
    alignItems: "center",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  userInfo: {
    flexDirection: "column",
  },
  userName: {
    fontSize: 18,
    fontWeight: "500",
    color: "#fff",
  },
  userDetails: {
    fontSize: 14,
    color: "#fff",
  },
  navContainer: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 10,
  },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  navLabel: {
    marginLeft: 15,
    fontSize: 16,
    color: "#333",
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FF4500",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: "center",
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 10,
  },
});
