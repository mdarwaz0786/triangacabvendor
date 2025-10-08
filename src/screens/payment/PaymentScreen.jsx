/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { APIS } from "../../apis/apis";
import Toast from "react-native-toast-message";
import Header from "../../components/header/Header";
import Icon from "react-native-vector-icons/Ionicons";

const PaymentScreen = ({ navigation, route }) => {
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [loading, setLoading] = useState(false);

  const bookingId = route?.params?.booking_id;
  const userId = route?.params?.user_id;
  const fromLocation = route?.params?.from_location;
  const dropLocation = route?.params?.drop_location;
  const amount = route?.params?.amount;

  console.log(route?.params);

  const handleCompleteRide = async () => {
    if (!selectedMethod) {
      Toast.show({ type: "info", text1: "Please select a payment method" });
      return;
    };

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("user_id", Number(userId));
      formData.append("booking_id", Number(bookingId));
      formData.append("payment_type", selectedMethod === "Cash" ? 1 : selectedMethod === "Wallet" ? 2 : 3);

      console.log(userId, bookingId, selectedMethod === "Cash" ? 1 : selectedMethod === "Wallet" ? 2 : 3);

      const res = await axios.post(APIS.DRIVER_BOOKING.BOOKING_PAYMENT, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Complete ride response:", res?.data);

      if (res?.data?.status == 200 || res?.data?.status == "success") {
        Toast.show({ type: "success", text1: res?.data?.message || "Ride completed successfully!" });
        navigation.navigate("BookingSuccess");
      } else {
        Toast.show({ type: "error", text1: res?.data?.message || "Failed to complete ride" });
      };
    } catch (error) {
      Toast.show({ type: "error", text1: "Something went wrong" });
    } finally {
      setLoading(false);
    };
  };

  return (
    <>
      <Header title="Payment" navigation={navigation} />
      <ScrollView style={styles.container}>
        <Text style={styles.sectionTitle}>Trip Details</Text>
        <View style={styles.tripCard}>
          <Text style={styles.label}>
            <Text style={styles.bold}>From: </Text>{fromLocation || "N/A"}
          </Text>
          <Text style={[styles.label, { marginTop: 6 }]}>
            <Text style={styles.bold}>To: </Text>{dropLocation || "N/A"}
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Select Payment Method</Text>

        {["Cash", "Wallet", "Pay Online"].map((method, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.paymentOption,
              selectedMethod === method && styles.activePayment,
            ]}
            onPress={() => setSelectedMethod(method)}
          >
            <Icon
              name={
                method === "Cash"
                  ? "cash-outline"
                  : method === "Wallet"
                    ? "wallet-outline"
                    : "card-outline"
              }
              size={20}
              color={selectedMethod === method ? "#007bff" : "#333"}
              style={{ marginRight: 10 }}
            />
            <Text
              style={[
                styles.paymentText,
                selectedMethod === method && { color: "#007bff" },
              ]}
            >
              {method}
            </Text>
          </TouchableOpacity>
        ))}

        <View style={styles.bottomBar}>
          <Text style={styles.amountText}>₹ {amount || "0.00"}</Text>

          <TouchableOpacity
            style={styles.completeBtn}
            onPress={handleCompleteRide}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.completeText}>Complete Ride</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 15,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 8,
    color: "#333",
  },
  tripCard: {
    backgroundColor: "#f3e8ff",
    borderRadius: 10,
    padding: 12,
  },
  label: {
    fontSize: 13,
    color: "#333",
    lineHeight: 18,
  },
  bold: {
    fontWeight: "700",
    color: "red",
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginVertical: 6,
  },
  activePayment: {
    borderColor: "#007bff",
    backgroundColor: "#eaf2ff",
  },
  paymentText: {
    fontSize: 14,
    color: "#333",
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  amountText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#007bff",
  },
  completeBtn: {
    backgroundColor: "#007bff",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  completeText: {
    color: "#fff",
    fontWeight: "600",
  },
});

export default PaymentScreen;
