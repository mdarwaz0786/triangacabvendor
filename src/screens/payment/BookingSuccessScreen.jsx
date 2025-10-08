/* eslint-disable react-native/no-inline-styles */
import { View, Text, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import Header from "../../components/header/Header";

const BookingSuccessScreen = ({ navigation }) => {
  return (
    <>
      <Header title="Booking Success" navigation={navigation} />
      <View style={styles.container}>
        <Ionicons name="checkmark-circle" size={100} color="#28a745" style={{ marginBottom: 20 }} />
        <Text style={styles.title}>Booking Completed!</Text>
        <Text style={styles.subtitle}>
          Your booking has been successfully completed.
        </Text>
      </View>
    </>
  );
};

export default BookingSuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
  },
});
