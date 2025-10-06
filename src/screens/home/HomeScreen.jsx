/* eslint-disable eqeqeq */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { useAuth } from "../../context/auth.context";
import { APIS } from "../../apis/apis";
import Header from "../../components/header/Header";

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("new");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const driverId = user?.id || "51";

  console.log(driverId)

  useEffect(() => {
    fetchBookings();
  }, [activeTab]);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const endpoint =
        activeTab === "new"
          ? APIS.DRIVER_BOOKING.NEW_BOOKING
          : APIS.DRIVER_BOOKING.ACTIVE_BOOKING;

      const formData = new FormData();
      formData.append("driver_id", driverId);

      const res = await axios.post(endpoint, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("booking", res?.data?.data);

      if (res?.data?.status == 200) {
        setBookings(res?.data?.data || []);
      };
    } catch (error) {
      console.error("Error while fetching bookings:", error);
    } finally {
      setLoading(false);
    };
  };

  const handleAccept = async (id) => {
    try {
      const formData = new FormData();
      formData.append("driver_id", driverId);
      formData.append("booking_id", id);

      await axios.post(APIS.DRIVER_BOOKING.ACCEPT_BOOKING, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      fetchBookings();
    } catch (error) {
      console.error(error);
    };
  };

  const handleReject = async (id) => {
    try {
      const formData = new FormData();
      formData.append("driver_id", driverId);
      formData.append("booking_id", id);

      await axios.post(APIS.DRIVER_BOOKING.REJECT_BOOKING, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      fetchBookings();
    } catch (error) {
      console.error(error);
    };
  };

  const renderBookingCard = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.dateText}>{item.date_time}</Text>

      {/* Pickup */}
      <View style={styles.row}>
        <View style={[styles.dot, { backgroundColor: "green" }]} />
        <Text style={styles.address}>{item.pickup_location}</Text>
      </View>

      {/* Drop */}
      <View style={styles.row}>
        <View style={[styles.dot, { backgroundColor: "red" }]} />
        <Text style={styles.address}>{item.drop_location}</Text>
      </View>

      {/* Client Info */}
      <View style={{ marginTop: 6 }}>
        <Text style={styles.clientText}>Client Name: {item.client_name}</Text>
        <Text style={styles.clientText}>Client Mobile: {item.client_mobile}</Text>
        <Text style={styles.amount}>Amount: ₹ {item.amount}</Text>
      </View>

      {/* Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.acceptBtn}
          onPress={() => handleAccept(item.id)}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>Accept</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.rejectBtn}
          onPress={() => handleReject(item.id)}
        >
          <Text style={{ color: "red", fontWeight: "600" }}>Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <>
      <Header navigation={navigation} title="Home" />
      <View style={styles.container}>
        {/* Tabs */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === "new" && styles.activeTabButton]}
            onPress={() => setActiveTab("new")}
          >
            <Text
              style={[styles.tabText, activeTab === "new" && styles.activeTabText]}
            >
              New Booking
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabButton,
              activeTab === "active" && styles.activeTabButton,
            ]}
            onPress={() => setActiveTab("active")}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "active" && styles.activeTabText,
              ]}
            >
              Active Booking
            </Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#007bff" style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            data={bookings}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderBookingCard}
            contentContainerStyle={{ paddingBottom: 30 }}
            ListEmptyComponent={
              <Text style={{ textAlign: "center", marginTop: 40 }}>
                No bookings found.
              </Text>
            }
          />
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 10 },
  tabRow: { flexDirection: "row", justifyContent: "space-around", marginVertical: 10 },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#007bff",
    alignItems: "center",
    borderRadius: 8,
    marginHorizontal: 4,
  },
  activeTabButton: { backgroundColor: "#007bff" },
  tabText: { fontWeight: "600", color: "#007bff" },
  activeTabText: { color: "#fff" },
  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  dateText: {
    backgroundColor: "#000",
    color: "#fff",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 5,
    marginBottom: 6,
    fontWeight: "600",
  },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 6 },
  address: { flex: 1, color: "#333", fontSize: 13 },
  clientText: { fontSize: 13, color: "#444" },
  amount: { fontWeight: "bold", marginTop: 4, fontSize: 13 },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  acceptBtn: {
    flex: 1,
    backgroundColor: "#007bff",
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 5,
  },
  rejectBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "red",
    marginLeft: 5,
  },
});

export default HomeScreen;
