/* eslint-disable eqeqeq */
import React from "react";
import { useAuth } from "../../context/auth.context";
import { createDrawerNavigator } from "@react-navigation/drawer";
import CustomDrawer from "./CustomDrawer";
import BottomTabNavigator from "../bottomTab/BottomTabNavigator";
import TermsConditionScreen from "../../screens/termsCondition/TermsConditionScreen";
import VendorTermsConditionScreen from "../../screens/vendor/termsCondition/TermsConditionScreen";
import HelpSupportScreen from "../../screens/helpSupport/HelpSupportScreen";
import VendorHelpSupportScreen from "../../screens/vendor/helpSupport/HelpSupportScreen";
import PaymentScreen from "../../screens/payment/PaymentScreen";
import BookingSuccessScreen from "../../screens/payment/BookingSuccessScreen";
import KycScreen from "../../screens/kyc/KycScreen";
import VendorKycScreen from "../../screens/vendor/kyc/KycScreen";
import MyCarScreen from "../../screens/vendor/myCar/MyCarScreen";
import AddCarScreen from "../../screens/vendor/myCar/AddCarScreen";
import RefundPolicyScreen from "../../screens/vendor/refundPolicy/RefundPolicyScreen";

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props) => <CustomDrawer {...props} />;

const DrawerNavigator = () => {
  const { user } = useAuth();
  const role = user?.role;

  return (
    <Drawer.Navigator
      initialRouteName="BottomTab"
      backBehavior="history"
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

      {
        role == "2" ? (
          <Drawer.Screen
            name="KYC"
            component={VendorKycScreen}
          />
        ) : (
          <Drawer.Screen
            name="KYC"
            component={KycScreen}
          />
        )
      }

      <Drawer.Screen
        name="MyCar"
        component={MyCarScreen}
      />

      <Drawer.Screen
        name="AddCar"
        component={AddCarScreen}
      />

      {
        role == "2" ? (
          <Drawer.Screen
            name="TermsCondition"
            component={VendorTermsConditionScreen}
          />
        ) : (
          <Drawer.Screen
            name="TermsCondition"
            component={TermsConditionScreen}
          />
        )
      }

      {
        role == "2" ? (
          <Drawer.Screen
            name="HelpSupport"
            component={VendorHelpSupportScreen}
          />
        ) : (
          <Drawer.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
          />
        )
      }

      <Drawer.Screen
        name="RefundPolicy"
        component={RefundPolicyScreen}
      />

      <Drawer.Screen
        name="Payment"
        component={PaymentScreen}
      />

      <Drawer.Screen
        name="BookingSuccess"
        component={BookingSuccessScreen}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
