import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import CustomDrawer from "./CustomDrawer";
import BottomTabNavigator from "../bottomTab/BottomTabNavigator";
import NotificationScreen from "../../screens/notification/NotificationScreen";
import UpdatePasswordScreen from "../../screens/updatePassword/UpdatePassworScreen";
import PrivacyPolicyScreen from "../../screens/privacyPolicy/PrivacyPolicyScreen";
import OutstationPrivacyPolicyScreen from "../../screens/outstationPrivacyPolicy/OutstationPrivacyPolicy";
import TermsConditionScreen from "../../screens/termsCondition/TermsConditionScreen";
import FaqScreen from "../../screens/faq/FaqScreen";
import HelpSupportScreen from "../../screens/helpSupport/HelpSupportScreen";

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => <CustomDrawer {...props} />;

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="BottomTab"
      drawerContent={CustomDrawerContent}
      screenOptions={{
        headerShown: false,
        overlayColor: 'transparent',
        sceneContainerStyle: { backgroundColor: '#fff' },
      }}
    >
      <Drawer.Screen
        name="BottomTab"
        component={BottomTabNavigator}
      />

      <Drawer.Screen
        name="UpdatePassword"
        component={UpdatePasswordScreen}
      />

      <Drawer.Screen
        name="Notifications"
        component={NotificationScreen}
      />

      <Drawer.Screen
        name="PrivacyPolicy"
        component={PrivacyPolicyScreen}
      />

      <Drawer.Screen
        name="OutstationPrivacyPolicy"
        component={OutstationPrivacyPolicyScreen}
      />

      <Drawer.Screen
        name="TermsCondition"
        component={TermsConditionScreen}
      />

      <Drawer.Screen
        name="Faq"
        component={FaqScreen}
      />

      <Drawer.Screen
        name="HelpSupport"
        component={HelpSupportScreen}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
