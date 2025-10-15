/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import { useEffect, useRef, useState } from "react";
import { socket } from "../socket/socket";
import { Modal, View, Text, TouchableOpacity } from "react-native";
import Sound from "react-native-sound";
import Toast from "react-native-toast-message";
import axios from "axios";
import { APIS } from "../apis/apis";

export const useDriverSocket = (user) => {
  const bookingQueue = useRef([]);
  const ringRef = useRef(null);
  const [incomingBooking, setIncomingBooking] = useState(null);
  const [visible, setVisible] = useState(false);

  const driverId = user?.id;

  useEffect(() => {
    if (!driverId) return;

    socket.on("registrationConfirmed", (data) => {
      if (data) {
        Toast.show({
          type: "success",
          text1: data.message || "Socket Connected",
        });
      };
    });

    socket.on("incomingBooking", (data) => {
      if (visible) {
        bookingQueue.current.push(data);
      } else {
        showBooking(data);
      }
    });

    return () => {
      socket.off("incomingBooking");
      socket.off("registrationConfirmed");
      stopRing();
    };
  }, [visible, driverId]);

  const playRing = () => {
    stopRing();
    const sound = new Sound("ringtone.mp3", Sound.MAIN_BUNDLE, (error) => {
      if (!error) sound.play();
    });
    ringRef.current = sound;
  };

  const stopRing = () => {
    ringRef.current?.stop();
    ringRef.current = null;
  };

  const showBooking = (data) => {
    setIncomingBooking(data);
    setVisible(true);
    playRing();
  };

  const handleNextBooking = () => {
    stopRing();
    setVisible(false);
    if (bookingQueue.current.length > 0) {
      const next = bookingQueue.current.shift();
      setTimeout(() => showBooking(next), 500);
    };
  };

  const acceptBooking = async () => {
    stopRing();
    setVisible(false);

    try {
      const formData = new FormData();
      formData.append("driver_id", driverId);
      formData.append("booking_id", incomingBooking?.confirmBookingResponseData?.booking_id);
      const res = await axios.post(APIS.DRIVER_BOOKING.ACCEPT_BOOKING, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res?.data?.status?.toLowerCase() == "success" || res?.data?.status == "200") {
        socket.emit("driverAccepted", {
          booking_id: incomingBooking?.confirmBookingResponseData?.booking_id,
          user_id: incomingBooking?.confirmBookingPayloadData?.user_id,
          driverDetails: user,
          carDetails: incomingBooking?.carDetails,
        });
        Toast.show({ type: "success", text1: res?.data?.message || "Booking Accepted" });
      } else {
        Toast.show({ type: "info", text1: res?.data?.message || "Booking Failed" });
      };
    } catch (error) {
      Toast.show({ type: "error", text1: "Something went wrong" });
    };

    handleNextBooking();
  };

  const rejectBooking = () => {
    stopRing();
    setVisible(false);
    socket.emit("driverRejected", {
      booking_id: incomingBooking?.confirmBookingResponseData?.booking_id,
      user_id: incomingBooking?.confirmBookingPayloadData?.user_id,
      driverDetails: user,
      carDetails: incomingBooking?.carDetails,
    });

    handleNextBooking();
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
            <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 10, textAlign: "center" }}>New Booking Request</Text>
            <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Pickup Location: </Text>{incomingBooking?.confirmBookingResponseData?.from_location}</Text>
            <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Drop Location: </Text>{incomingBooking?.confirmBookingResponseData?.to_location}</Text>
            <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Pickup Date/Time: </Text>{incomingBooking?.confirmBookingResponseData?.pickup_date_time}</Text>
            <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Drop Date/Time: </Text>{incomingBooking?.confirmBookingResponseData?.return_date_time}</Text>
            <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Amount: </Text>{incomingBooking?.confirmBookingResponseData?.amount}</Text>
            <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Customer Name: </Text>{incomingBooking?.userDetails?.name}</Text>
            <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Customer Mobile: </Text>{incomingBooking?.userDetails?.mobile}</Text>
            {
              (incomingBooking?.carDetails) && (
                <>
                  {(incomingBooking?.carDetails?.name) && <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Car Name: </Text>{incomingBooking?.carDetails?.name}</Text>}
                  {(incomingBooking?.carDetails?.car_number) && <Text style={{ marginBottom: 5 }}><Text style={{ fontWeight: "500", fontSize: 15 }}>Car Number: </Text>{incomingBooking?.carDetails?.car_number}</Text>}
                </>
              )
            }
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10 }}>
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
