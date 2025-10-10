import { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import DeviceInfo from 'react-native-device-info';
import { socket } from "../socket/socket";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthResolved, setIsAuthResolved] = useState(false);
  const [deviceId, setDeviceId] = useState("");

  const isLoggedIn = useMemo(() => !!user, [user]);

  const fetchDeviceId = async () => {
    try {
      const id = await DeviceInfo.getUniqueId();
      setDeviceId(id);
    } catch (error) {
      console.log('Error while fetching device ID:', error);
    };
  };

  const storeUser = async (userData) => {
    try {
      setUser(userData);
      await AsyncStorage.setItem("user", JSON.stringify(userData));

      // connect socket after successful login
      socket.connect();
      socket.emit("registerDriver", userData?.id);
      console.log("Socket connected after login:", socket.id);
    } catch (error) {
      console.error("Failed to store user data:", error);
    };
  };

  const logOutUser = async () => {
    try {
      // disconnect socket on logout
      if (socket.connected) {
        socket.disconnect();
        console.log("Socket disconnected on logout");
      };

      setUser(null);
      await AsyncStorage.removeItem("user");
      Toast.show({ type: "success", text1: "Logout successful." });
    } catch (error) {
      console.error("Failed to remove user data:", error);
    };
  };

  const loadUserFromStorage = async () => {
    setIsAuthResolved(false);
    try {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);

        // connect socket
        socket.connect();
        socket.emit("registerDriver", parsedUser?.id);
        console.log("Socket reconnected for stored user:", parsedUser?.id);
      };
    } catch (error) {
      console.error("Error loading user from storage:", error);
    } finally {
      setIsAuthResolved(true);
    };
  };

  useEffect(() => {
    fetchDeviceId();
    loadUserFromStorage();
  }, []);

  const value = {
    user,
    isLoggedIn,
    isAuthResolved,
    deviceId,
    storeUser,
    logOutUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
