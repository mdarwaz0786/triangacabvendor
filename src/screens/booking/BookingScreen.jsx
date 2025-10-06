/* eslint-disable eqeqeq */
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import Header from "../../components/header/Header";
import { APIS } from "../../apis/apis";
import { useEffect, useState } from "react";
import axios from "axios";
import getCurrentLocation from "../../helpers/currentLocation";
import Toast from "react-native-toast-message";

const BookingScreen = ({ route, navigation }) => {
  const [latitude, setLatitude] = useState();
  const [longitude, setLongitude] = useState();
  const { bookingData } = route.params || {};
  const [cars, setCars] = useState([]);

  const fetchCars = async () => {
    try {
      const response = await axios.get(APIS.BOOKING.GETCAR);

      if (response.data?.status == "200") {
        setCars(response?.data?.data);
      } else {
        setCars([]);
      };
    } catch (error) {
      console.error("Error while fetching cars:", error.message);
    };
  };

  useEffect(() => {
    fetchCars();
  }, []);

  useEffect(() => {
    const fetchGPS = async () => {
      try {
        const position = await getCurrentLocation();
        if (position) {
          setLatitude(position.latitude);
          setLongitude(position.longitude);
        };
      } catch (err) {
        console.warn("GPS not available");
      };
    };

    fetchGPS();
  }, []);

  const ConfirmBooking = async (amount, carId) => {
    const payload = {
      user_id: bookingData?.user_id,
      latitude,
      longitude,
      trip_type: bookingData?.trip_type,
      car_type_master: carId,
      amount: amount,
      request_id: bookingData?.request_id,
    };

    console.log(bookingData?.user_id)

    const formData = new FormData();
    for (const key in payload) {
      formData.append(key, payload[key]);
    };

    try {
      const response = await axios.post(APIS.BOOKING.CONFIRM_BOOKING, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log(response?.data);

      if (response?.data?.status == 200) {
        Toast.show({ type: 'success', text1: 'Booking Successful' });
      } else {
        Toast.show({ type: 'error', text1: 'Booking Failed' });
      };
    } catch (error) {
      Toast.show({ type: 'error', text1: error?.response?.data?.message || "Something went wrong." });
    };
  };

  return (
    <>
      <Header navigation={navigation} title="Booking" />
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerText}>{bookingData?.trip_type === 1 ? "Local" : "Outstation"} {bookingData?.sub_trip === 2 ? "Round" : "One Way"} Trip</Text>
        </View>

        <View style={styles.detailsCard}>
          {
            (bookingData?.from_location) && (
              <>
                <Text style={styles.label}>From</Text>
                <Text style={styles.value}>{bookingData?.from_location}</Text>
              </>
            )
          }

          {
            (bookingData?.drop_location) && (
              <>
                <Text style={styles.label}>To</Text>
                <Text style={styles.value}>{bookingData?.drop_location}</Text>
              </>
            )
          }

          {
            (bookingData?.pickup_date_time) && (
              <>
                <Text style={styles.label}>Pickup Date/Time</Text>
                <Text style={styles.value}>{bookingData?.pickup_date_time}</Text>
              </>
            )
          }

          {
            (bookingData?.return_date_time) && (
              <>
                <Text style={styles.label}>Return Date/Time</Text>
                <Text style={styles.value}>{bookingData?.return_date_time}</Text>
              </>
            )
          }
        </View>

        {cars?.map((car) => (
          <TouchableOpacity key={car?.id} style={styles.carCard} onPress={() => ConfirmBooking((parseFloat(bookingData?.total_distance) * parseFloat(car?.per_km_charge)).toFixed(2), car?.id)}>
            <Image source={{ uri: car?.image }} style={styles.carImage} resizeMode="contain" />
            <View style={styles.carInfo}>
              <Text style={styles.carName}>{car?.name}</Text>
              <Text style={styles.carDescription}>{car?.description}</Text>
              <Text style={styles.carPrice}>₹ {(parseFloat(bookingData?.total_distance) * parseFloat(car?.per_km_charge)).toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
  },
  header: {
    backgroundColor: "#4169E1",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 12,
  },
  headerText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  detailsCard: {
    backgroundColor: "#EDE7F6",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  label: {
    color: "red",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 6,
  },
  value: {
    fontSize: 13,
    fontWeight: "500",
    color: "#000",
    marginTop: 2,
  },
  carCard: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  carImage: {
    width: 100,
    height: 60,
    marginRight: 10,
  },
  carInfo: {
    flex: 1,
  },
  carName: {
    fontWeight: "700",
    fontSize: 14,
    color: "#000",
  },
  carDescription: {
    fontSize: 12,
    color: "#555",
    marginVertical: 2,
  },
  carPrice: {
    fontWeight: "700",
    fontSize: 14,
    color: "#000",
  },
});

export default BookingScreen;
