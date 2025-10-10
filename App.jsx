import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import AppContent from "./AppContent";
import DrawerNavigator from "./src/navigation/drawer/DrawerNavigator";
import AuthStackNavigator from "./src/navigation/stack/AuthStackNavigator";
import SplashScreen from "./src/screens/splash/SplashScreen";
import { useAuth } from "./src/context/auth.context";
import { useDriverSocket } from "./src/hooks/useDriverSocket"

const App = () => {
  const { isLoggedIn, user } = useAuth();
  const { BookingPopup } = useDriverSocket(user);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  };

  return (
    <>
      <NavigationContainer>
        <AppContent>
          {isLoggedIn ? <DrawerNavigator /> : <AuthStackNavigator />}
        </AppContent>
      </NavigationContainer>
      <BookingPopup />
    </>
  );
};

export default App;
