/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Animated,
  ActivityIndicator,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import DateTimePicker from "@react-native-community/datetimepicker";
import Header from "../../components/header/Header";
import { useAuth } from "../../context/auth.context";
import axios from "axios";
import { APIS } from "../../apis/apis";

const statusText = (status) => {
  switch (status) {
    case "0":
      return "Search";
    case "1":
      return "Confirmed";
    case "2":
      return "Driver Assign";
    default:
      return "Unknown";
  };
};

const MyBookingsScreen = ({ navigation }) => {
  const { user } = useAuth();
  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const blinkAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnim, { toValue: 1, duration: 500, useNativeDriver: false }),
        Animated.timing(blinkAnim, { toValue: 0, duration: 500, useNativeDriver: false }),
      ])
    ).start();
  }, []);

  const fetchBookings = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("user_id", user?.id);

      const response = await axios.post(APIS.BOOKING.USER_BOOKING, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response?.data?.status == 200) {
        setBookings(response?.data?.data);
      };
    } catch (error) {
      console.log(error.message);
    } finally {
      setLoading(false);
    };
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const refreshBookings = () => fetchBookings();

  const renderBookingItem = ({ item }) => {

    const otpBackground = blinkAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ["red", "transparent"],
    });

    return (
      <View style={styles.listItem}>
        <View style={styles.statusRow}>
          <Text style={styles.statusBadge}>{statusText(item?.status)}</Text>
          {item.status === "2" && (
            <Animated.Text style={[styles.blinkOtp, { backgroundColor: otpBackground }]}>
              {item?.start_ride_otp}
            </Animated.Text>
          )}
        </View>

        <View style={styles.locationsRow}>
          <Text style={styles.locationText}>{item?.from_location}</Text>
          <Icon name="arrow-forward-outline" size={20} color="#555" />
          <Text style={styles.locationText}>{item?.drop_location}</Text>
        </View>

        <View style={styles.detailsRow}>
          <Text style={styles.detailText}>{item?.created_at}</Text>
          <Text style={styles.detailText}>₹{item?.amount}</Text>
        </View>

        <View style={styles.bottomRow}>
          <Text style={styles.bookingId}>Booking #{item?.request_id}</Text>
          <TouchableOpacity style={styles.viewButton}>
            <Text style={styles.viewButtonText}>View Ticket</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="My Bookings" />

      {/* Filter Section */}
      <View style={styles.filterContainer}>
        <View style={styles.dateContainer}>
          <View style={{ width: 155 }}>
            <Text style={styles.label}>From Date</Text>
            <TouchableOpacity style={styles.dateInput} onPress={() => setShowFromPicker(true)}>
              <Text>{fromDate && fromDate.toISOString().split("T")[0]}</Text>
            </TouchableOpacity>
            {showFromPicker && (
              <DateTimePicker
                value={fromDate}
                mode="date"
                display="default"
                onChange={(e, selectedDate) => {
                  setShowFromPicker(false);
                  if (selectedDate) setFromDate(selectedDate);
                }}
              />
            )}
          </View>

          <View style={{ width: 155 }}>
            <Text style={styles.label}>To Date</Text>
            <TouchableOpacity style={styles.dateInput} onPress={() => setShowToPicker(true)}>
              <Text>{toDate && toDate.toISOString().split("T")[0]}</Text>
            </TouchableOpacity>
            {showToPicker && (
              <DateTimePicker
                value={toDate}
                mode="date"
                display="default"
                onChange={(e, selectedDate) => {
                  setShowToPicker(false);
                  if (selectedDate) setToDate(selectedDate);
                }}
              />
            )}
          </View>
        </View>

        <TouchableOpacity style={styles.submitBtn}>
          <Text style={styles.submitBtnText}>Submit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.refreshBtn} onPress={refreshBookings}>
          <Text style={styles.refreshBtnText}>Refresh</Text>
        </TouchableOpacity>
      </View>

      {/* Booking List */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#4A90E2" />
          <Text style={{ marginTop: 10, color: "#555" }}>Loading your bookings...</Text>
        </View>
      ) : bookings.length === 0 ? (
        <View style={styles.centerContainer}>
          <Icon name="calendar-outline" size={50} color="#bbb" />
          <Text style={{ fontSize: 16, color: "#999", marginTop: 8 }}>No bookings found</Text>
        </View>
      ) : (
        <FlatList
          data={bookings}
          renderItem={renderBookingItem}
          keyExtractor={(item) => item?.id?.toString()}
          contentContainerStyle={{ padding: 16, paddingTop: 0, paddingBottom: 65 }}
          style={{ flex: 1 }}
        />
      )}
    </View>
  );
};

export default MyBookingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2"
  },
  filterContainer: {
    padding: 16,
    paddingTop: 5,
    paddingBottom: 12,
  },
  dateContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginVertical: 8,
  },
  dateInput: {
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  submitBtn: {
    marginTop: 12,
    backgroundColor: "#4A90E2",
    padding: 12,
    borderRadius: 8,
    marginBottom: 5,
  },
  submitBtnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "500"
  },
  refreshBtn: {
    marginTop: 8,
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 8,
  },
  refreshBtnText: {
    color: "#000",
    textAlign: "center",
    fontWeight: "500"
  },
  listItem: {
    backgroundColor: "#fff",
    borderRadius: 9,
    marginBottom: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: "#eee",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 1,
    shadowOffset: { width: 0, height: 2 },
  },
  statusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6
  },
  statusBadge: {
    backgroundColor: "#28a745",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 5,
    color: "#fff",
    fontSize: 12,
    fontWeight: "500",
  },
  blinkOtp: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    color: "#fff",
    fontWeight: "400",
    borderRadius: 5,
  },
  locationsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginBottom: 6
  },
  locationText: {
    fontWeight: "500",
    width: 130,
    color: "#0057B7"
  },
  detailsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6
  },
  detailText: {
    color: "#555",
    fontSize: 13
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  bookingId: {
    fontWeight: "500",
    color: "#333",
  },
  viewButton: {
    backgroundColor: "#0057B7",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  viewButtonText: {
    color: "#fff",
    fontSize: 13,
    paddingHorizontal: 3,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
