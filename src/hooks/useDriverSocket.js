/* eslint-disable react-native/no-inline-styles */
import { useEffect, useState } from "react";
import { socket } from "../socket/socket";
import { Modal, View, Text, TouchableOpacity } from "react-native";
import Sound from "react-native-sound";
import Toast from "react-native-toast-message";
import axios from "axios";
import { APIS } from "../apis/apis";

export const useDriverSocket = (user) => {
  const [incomingBooking, setIncomingBooking] = useState(null);
  const [visible, setVisible] = useState(false);
  const [ring, setRing] = useState(null);

  const driverId = user?.id;

  useEffect(() => {
    console.log("driverId", driverId);
    if (!driverId) return;

    socket.emit("registerDriver", driverId);

    socket.on("registrationConfirmed", (data) => {
      console.log("Driver Socket Registered:", data);
      Toast.show({
        type: "success",
        text1: data.message,
      });
    });

    socket.on("incomingBooking", (data) => {
      console.log("Incoming Booking:", data);
      setIncomingBooking(data);
      setVisible(true);

      const sound = new Sound("ringtone.mp3", Sound.MAIN_BUNDLE, (error) => {
        if (!error) sound.play();
      });
      setRing(sound);
    });

    return () => {
      socket.off("incomingBooking");
      socket.off("registrationConfirmed");
    };
  }, [driverId]);

  const acceptBooking = async () => {
    ring?.stop();
    setVisible(false);

    const formData = new FormData();
    formData.append("driver_id", driverId);
    formData.append("booking_id", incomingBooking?.confirmBookingResponseData?.booking_id);
    const response = await axios.post(APIS.DRIVER_BOOKING.ACCEPT_BOOKING, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    const payload = new FormData();
    payload.append("booking_id", incomingBooking?.confirmBookingResponseData?.booking_id);

    const res = await axios.post(APIS.BOOKING.BOOKING_DETAIL, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    socket.emit("driverAccepted", {
      booking_id: incomingBooking?.confirmBookingResponseData?.booking_id,
      user_id: res?.data?.user_id,
      driverDetails: user,
    });

    console.log("bookingAcceptedResponse", response?.data)

    Toast.show({ type: "success", text1: "Booking Accepted" });
  };

  const rejectBooking = () => {
    ring?.stop();
    setVisible(false);
    socket.emit("driverRejected", {
      booking_id: incomingBooking?.confirmBookingResponseData?.booking_id,
      user_id: incomingBooking?.userDetails?.id,
      driverDetails: user,
    });
  };

  const BookingPopup = () =>
    visible && (
      <Modal transparent animationType="fade" visible={visible}>
        <View style={{
          flex: 1, backgroundColor: "rgba(0,0,0,0.5)",
          justifyContent: "center", alignItems: "center"
        }}>
          <View style={{
            backgroundColor: "#fff", padding: 20, borderRadius: 10, width: "90%"
          }}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>New Booking Request</Text>
            <Text>Pickup Location: {incomingBooking?.confirmBookingResponseData?.from_location}</Text>
            <Text>Drop Location: {incomingBooking?.confirmBookingResponseData?.to_location}</Text>
            <Text>Pickup Date/Time: {incomingBooking?.confirmBookingResponseData?.pickup_date_time}</Text>
            <Text>Drop Date/Time: {incomingBooking?.confirmBookingResponseData?.return_date_time}</Text>
            <Text>Amount: {incomingBooking?.confirmBookingResponseData?.amount}</Text>
            <Text>Customer Name: {incomingBooking?.userDetails?.name}</Text>
            <Text>Customer Mobile: {incomingBooking?.userDetails?.mobile}</Text>
            <Text>Customer Email: {incomingBooking?.userDetails?.email}</Text>

            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 20 }}>
              <TouchableOpacity onPress={acceptBooking}>
                <Text style={{ color: "green", fontWeight: "bold" }}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={rejectBooking}>
                <Text style={{ color: "red", fontWeight: "bold" }}>Reject</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );

  return { BookingPopup };
};
