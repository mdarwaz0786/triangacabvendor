/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  Modal,
  Alert,
} from "react-native";
import axios from "axios";
import { useAuth } from "../../context/auth.context";
import { APIS } from "../../apis/apis";
import Header from "../../components/header/Header";
import Toast from "react-native-toast-message";
import { socket } from "../../socket/socket";

const HomeScreen = ({ navigation }) => {
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState("new");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [processing, setProcessing] = useState(false);

  const [confirmAcceptVisible, setConfirmAcceptVisible] = useState(false);
  const [confirmRejectVisible, setConfirmRejectVisible] = useState(false);
  const [verifyModalVisible, setVerifyModalVisible] = useState(false);
  const [cancelModalVisible, setCancelModalVisible] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [otp, setOtp] = useState("");
  const [reason, setReason] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const driverId = user?.id;

  useEffect(() => {
    fetchBookings(activeTab);
  }, [activeTab]);

  const handleTabChange = (tab) => {
    if (processing) return;
    if (activeTab !== tab) {
      setActiveTab(tab);
      fetchBookings(tab);
    };
  };

  // Fetch Bookings
  const fetchBookings = async (tab = activeTab) => {
    if (!driverId) return;

    try {
      setLoading(true);

      const endpoint =
        tab === "new"
          ? APIS.DRIVER_BOOKING.NEW_BOOKING
          : APIS.DRIVER_BOOKING.ACTIVE_BOOKING;

      const formData = new FormData();
      formData.append("driver_id", driverId);

      console.log(driverId)

      const res = await axios.post(endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("bookings", res?.data?.data)

      if (res?.data?.status == "200" || res?.data?.status?.toLowerCase() == "success") {
        const bookingList =
          res?.data?.data?.flatMap((item) => item?.booking_data) || [];
        setBookings(bookingList);
      } else {
        setBookings([]);
      };
    } catch (error) {
      setBookings([]);
    } finally {
      setLoading(false);
    };
  };

  // New Booking / Active Booking
  const handleAcceptOrVerify = async (id) => {
    setSelectedBookingId(id);
    if (activeTab === "new") {
      setConfirmAcceptVisible(true);
    } else {
      setOtp("");
      setOtpSent(false);
      setVerifyModalVisible(true);
    };
  };

  // New Booking / Active Booking
  const handleRejectOrCancel = async (id) => {
    setSelectedBookingId(id);
    if (activeTab === "new") {
      setConfirmRejectVisible(true);
    } else {
      setReason("");
      setOtp("");
      setOtpSent(false);
      setCancelModalVisible(true);
    };
  };

  // New Booking --> Accept
  const handleAccept = async (id) => {
    if (processing) return;
    setProcessing(true);

    try {
      const formData = new FormData();
      formData.append("driver_id", driverId);
      formData.append("booking_id", id);

      const res = await axios.post(APIS.DRIVER_BOOKING.ACCEPT_BOOKING, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const payload = new FormData();
      payload.append("booking_id", id);

      const response = await axios.post(APIS.BOOKING.BOOKING_DETAIL, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res?.data?.status?.toLowerCase() == "success" || res?.data?.status == "200") {
        setConfirmAcceptVisible(false);
        setProcessing(false);
        socket?.emit("driverAccepted", {
          user_id: response?.data?.data?.user_id,
          booking_id: id,
          driverDetails: user,
        });
        setTimeout(() => {
          fetchBookings();
        }, 300);
        setTimeout(() => {
          Toast.show({
            type: "success",
            text1: res?.data?.message || "Booking Accepted",
          });
        }, 400);
        setTimeout(() => setProcessing(false), 600);
      } else {
        Toast.show({ type: "info", text1: res?.data?.message || "Something went wrong" });
        setProcessing(false);
      };
    } catch (error) {
      Toast.show({ type: "error", text1: "Something went wrong" });
      setProcessing(false);
    };
  };

  // New Booking --> Reject
  const handleReject = async (id) => {
    try {
      const formData = new FormData();
      formData.append("driver_id", driverId);
      formData.append("booking_id", id);

      const res = await axios.post(APIS.DRIVER_BOOKING.REJECT_BOOKING, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const payload = new FormData();
      payload.append("booking_id", id);

      const response = await axios.post(APIS.BOOKING.BOOKING_DETAIL, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res?.data?.status?.toLowerCase() == "success" || res?.data?.status == "200") {
        Toast.show({
          type: "success",
          text1: res?.data?.message || "Booking Rejected Successfully",
          onHide: async () => {
            await fetchBookings();
            setConfirmRejectVisible(false);
            setProcessing(false);
          },
        });
        socket?.emit("driverRejected", {
          user_id: response?.data?.data?.user_id,
          booking_id: id,
          driverDetails: user,
        });
      } else {
        Toast.show({ type: "info", text1: res?.data?.message || "Something went wrong" });
      };
    } catch (error) {
      Toast.show({ type: "error", text1: "Something went wrong" });
    };
  };

  // Active Booking --> Verify Booking --> Send OTP
  const sendOtpVerify = async () => {
    try {
      const formData = new FormData();
      formData.append("booking_id", selectedBookingId);

      const res = await axios.post(APIS.DRIVER_BOOKING.VERIFY_BOOKING_SEND_OTP, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res?.data?.status?.toLowerCase() == "success" || res?.data?.status == "200") {
        setOtpSent(true);
        if (res?.data?.otp) {
          Alert.alert(`Your OTP is: ${res?.data?.otp}`);
        };
      } else {
        Toast.show({ type: "error", text1: res?.data?.message || "Something went wrong" });
      };
    } catch (error) {
      Toast.show({ type: "error", text1: "Failed to send OTP" });
    };
  };

  // Active Booking --> Verify Booking --> Verify OTP
  const verifyOtp = async () => {
    try {
      const formData = new FormData();
      formData.append("booking_id", selectedBookingId);
      formData.append("driver_id", driverId);
      formData.append("otp", otp);

      const res = await axios.post(APIS.DRIVER_BOOKING.VERIFY_BOOKING_VERIFY_OTP, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res?.data?.status?.toLowerCase() == "success" || res?.data?.status == "200") {
        Toast.show({
          type: "success",
          text1: "Booking verified successfully",
          onHide: async () => {
            await fetchBookings();
            setVerifyModalVisible(false);
            setProcessing(false);
          },
        });
      } else {
        Toast.show({ type: "error", text1: res?.data?.message || "Invalid OTP" });
      };
    } catch (error) {
      Toast.show({ type: "error", text1: "Failed to verify OTP" });
    };
  };

  const resendOtpVerify = () => sendOtpVerify();

  // Active Booking --> Cancel Booking --> Send OTP
  const sendOtpCancel = async () => {
    if (!reason.trim()) {
      Toast.show({ type: "info", text1: "Please enter a reason" });
      return;
    };

    try {
      const formData = new FormData();
      formData.append("booking_id", selectedBookingId);
      formData.append("driver_id", driverId);
      formData.append("reason", reason);

      const res = await axios.post(APIS.DRIVER_BOOKING.CANCEL_BOOKING_SEND_OTP, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res?.data?.status?.toLowerCase() == "success" || res?.data?.status == "200") {
        setOtpSent(true);
        if (res?.data?.otp) {
          Alert.alert(`Your OTP is: ${res?.data?.otp}`);
        };
      } else {
        Toast.show({ type: "error", text1: res?.data?.message || "Something went wrong" });
      };
    } catch (error) {
      Toast.show({ type: "error", text1: "Failed to send OTP" });
    };
  };

  // Active Booking --> Cancel Booking --> Verify OTP
  const verifyCancelBooking = async () => {
    if (!otp.trim()) {
      Toast.show({ type: "info", text1: "Please enter OTP" });
      return;
    };

    try {
      const formData = new FormData();
      formData.append("booking_id", selectedBookingId);
      formData.append("driver_id", driverId);
      formData.append("otp", otp);

      const res = await axios.post(APIS.DRIVER_BOOKING.CANCEL_BOOKING_VERIFY_OTP, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res?.data?.status?.toLowerCase() == "success" || res?.data?.status == "200") {
        Toast.show({
          type: "success",
          text1: "Booking cancelled successfully",
          onHide: async () => {
            await fetchBookings();
            setCancelModalVisible(false);
            setProcessing(false);
          },
        });
      } else {
        Toast.show({ type: "error", text1: res?.data?.message || "Invalid OTP" });
      };
    } catch (error) {
      Toast.show({ type: "error", text1: "Failed to cancel booking" });
    };
  };

  const renderBookingCard = ({ item }) => {
    const isVerified = item?.status == 3;

    return (
      <View style={styles.card}>
        <Text style={styles.dateText}>{item?.pickup_date_time}</Text>

        <View style={styles.row}>
          <View style={[styles.dot, { backgroundColor: "green" }]} />
          <Text style={styles.address}>{item?.from_location}</Text>
        </View>

        <View style={styles.row}>
          <View style={[styles.dot, { backgroundColor: "red" }]} />
          <Text style={styles.address}>{item?.drop_location}</Text>
        </View>

        <View style={{ marginTop: 6 }}>
          <Text style={styles.clientText}>Client Name: {item?.username}</Text>
          <Text style={styles.clientText}>Client Mobile: {item?.user_mobile}</Text>
          <Text style={styles.amount}>Amount: ₹ {item?.amount}</Text>
        </View>

        {
          isVerified ? (
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() =>
                  navigation.navigate("Payment", {
                    user_id: item?.user_id,
                    booking_id: item?.id,
                    from_location: item?.from_location,
                    drop_location: item?.drop_location,
                    amount: item?.amount,
                  })
                }
              >
                <Text style={{ color: "#fff", fontWeight: "600" }}>Complete Booking</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.rejectBtn}
                onPress={() => handleRejectOrCancel(item?.id)}
              >
                <Text style={{ color: "red", fontWeight: "600" }}>
                  Cancel Booking
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() => handleAcceptOrVerify(item?.id)}
              >
                <Text style={{ color: "#fff", fontWeight: "600" }}>
                  {activeTab === "new" ? "Accept" : "Verify Booking"}
                </Text>
              </TouchableOpacity>

              {
                (activeTab !== "new") && (
                  <TouchableOpacity
                    style={styles.rejectBtn}
                    onPress={() => handleRejectOrCancel(item?.id)}
                  >
                    <Text style={{ color: "red", fontWeight: "600" }}>
                      Cancel Booking
                    </Text>
                  </TouchableOpacity>
                )
              }
            </View>
          )
        }
      </View>
    );
  };

  return (
    <>
      <Header navigation={navigation} title="Home" />
      <View style={styles.container}>
        <View style={[styles.tabRow, { zIndex: 999, backgroundColor: "#fff" }]}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === "new" && styles.activeTabButton, processing && { opacity: 0.6 }]}
            onPress={() => handleTabChange("new")}
            disabled={processing}
          >
            <Text style={[styles.tabText, activeTab === "new" && styles.activeTabText]}>
              New Booking
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabButton, activeTab === "active" && styles.activeTabButton, processing && { opacity: 0.6 }]}
            onPress={() => handleTabChange("active")}
            disabled={processing}
          >
            <Text style={[styles.tabText, activeTab === "active" && styles.activeTabText]}>
              Active Booking
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1 }}>
          {loading ? (
            <ActivityIndicator size="large" color="#007bff" style={{ marginTop: 40 }} />
          ) : (
            <FlatList
              data={bookings}
              keyExtractor={(_, index) => index.toString()}
              renderItem={renderBookingCard}
              contentContainerStyle={{ paddingBottom: 60 }}
              ListEmptyComponent={
                <Text style={{ textAlign: "center", marginTop: 40 }}>No bookings found.</Text>
              }
            />
          )}
        </View>
      </View>

      {/* Active Booking --> Verify Booking Modal */}
      <Modal visible={verifyModalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={{ fontWeight: "600", fontSize: 16, marginBottom: 10 }}>Verify Booking</Text>

            {otpSent && (
              <TextInput
                placeholder="Enter OTP"
                value={otp}
                onChangeText={setOtp}
                keyboardType="numeric"
                style={styles.input}
              />
            )}

            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
              <TouchableOpacity
                style={styles.modalBtn}
                onPress={() => setVerifyModalVisible(false)}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>

              {!otpSent ? (
                <TouchableOpacity style={styles.modalBtn} onPress={sendOtpVerify}>
                  <Text>Send OTP</Text>
                </TouchableOpacity>
              ) : (
                <>
                  <TouchableOpacity style={styles.modalBtn} onPress={verifyOtp}>
                    <Text>Verify</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.modalBtn} onPress={resendOtpVerify}>
                    <Text>Resend OTP</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        </View>
      </Modal>

      {/* Active Booking --> Cancel Booking Modal */}
      <Modal visible={cancelModalVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={{ fontWeight: "600", fontSize: 16, marginBottom: 10 }}>Cancel Booking</Text>

            {!otpSent && (
              <TextInput
                placeholder="Reason for cancellation"
                value={reason}
                onChangeText={setReason}
                style={styles.input}
              />
            )}

            {otpSent && (
              <TextInput
                placeholder="Enter OTP"
                value={otp}
                onChangeText={setOtp}
                keyboardType="numeric"
                style={styles.input}
              />
            )}

            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
              <TouchableOpacity
                style={styles.modalBtn}
                onPress={() => setCancelModalVisible(false)}
              >
                <Text>Close</Text>
              </TouchableOpacity>

              {!otpSent ? (
                <TouchableOpacity style={styles.modalBtn} onPress={sendOtpCancel}>
                  <Text>Send OTP</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.modalBtn} onPress={verifyCancelBooking}>
                  <Text>Verify & Cancel</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </Modal>

      {/* New Booking --> Accept --> Confirmation Modal */}
      <Modal visible={confirmAcceptVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={{ fontWeight: "600", fontSize: 16, marginBottom: 10 }}>
              Confirm Accept Booking
            </Text>
            <Text style={{ marginBottom: 15 }}>Are you sure you want to accept this booking?</Text>

            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <TouchableOpacity
                style={[styles.modalBtn, { borderColor: "gray" }]}
                onPress={() => setConfirmAcceptVisible(false)}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalBtn, { borderColor: "#007bff" }]}
                onPress={async () => {
                  await handleAccept(selectedBookingId);
                }}
                disabled={processing}
              >
                <Text>Yes, Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* New Booking --> Reject --> Confirmation Modal */}
      <Modal visible={confirmRejectVisible} transparent animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={{ fontWeight: "600", fontSize: 16, marginBottom: 10 }}>
              Confirm Reject Booking
            </Text>
            <Text style={{ marginBottom: 15 }}>Are you sure you want to reject this booking?</Text>

            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <TouchableOpacity
                style={[styles.modalBtn, { borderColor: "gray" }]}
                onPress={() => setConfirmRejectVisible(false)}
              >
                <Text>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalBtn, { borderColor: "red" }]}
                onPress={async () => {
                  await handleReject(selectedBookingId);
                }}
                disabled={processing}
              >
                <Text style={{ color: "red" }}>Yes, Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10
  },
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#007bff",
    alignItems: "center",
    borderRadius: 8,
    marginHorizontal: 4
  },
  activeTabButton: {
    backgroundColor: "#007bff"
  },
  tabText: {
    fontWeight: "600",
    color: "#007bff"
  },
  activeTabText: {
    color: "#fff"
  },
  card: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 10,
    marginBottom: 12
  },
  dateText: {
    backgroundColor: "#000",
    color: "#fff",
    alignSelf: "center",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 5,
    marginBottom: 6,
    fontWeight: "600"
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6
  },
  address: {
    flex: 1,
    color: "#333",
    fontSize: 13
  },
  clientText: {
    fontSize: 13,
    color: "#444"
  },
  amount: {
    fontWeight: "bold",
    marginTop: 4,
    fontSize: 13
  },
  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10
  },
  acceptBtn: {
    flex: 1,
    backgroundColor: "#007bff",
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 5
  },
  rejectBtn: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "red",
    marginLeft: 5
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.1)",
    justifyContent: "center",
    alignItems: "center"
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "90%"
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginVertical: 6
  },
  modalBtn: {
    padding: 10,
    borderWidth: 1,
    borderRadius: 6,
    borderColor: "#007bff",
    marginHorizontal: 4
  }
});

export default HomeScreen;
