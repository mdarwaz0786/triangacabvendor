/* eslint-disable react-native/no-inline-styles */
import { View, Text, TouchableOpacity, Modal } from "react-native";
import { useSocket } from "../../context/socket.context";

const BookingPopup = () => {
  const { incomingBooking, acceptBooking } = useSocket();

  return (
    <Modal visible={!!incomingBooking} transparent animationType="slide">
      <View style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#00000050",
      }}>
        <View style={{
          backgroundColor: "#fff",
          padding: 20,
          borderRadius: 10,
          width: "90%",
        }}>
          <Text style={{ fontWeight: "700", fontSize: 18 }}>New Booking!</Text>
          <Text>Pickup: {incomingBooking?.pickup_location}</Text>
          <Text>Drop: {incomingBooking?.drop_location}</Text>
          <Text>Amount: ₹{incomingBooking?.amount}</Text>

          <TouchableOpacity
            onPress={acceptBooking}
            style={{
              marginTop: 10,
              backgroundColor: "green",
              padding: 10,
              borderRadius: 8,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#fff", fontWeight: "700" }}>Accept</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default BookingPopup;
