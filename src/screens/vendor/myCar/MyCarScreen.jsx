/* eslint-disable react-native/no-inline-styles */
import { View, Text, Image, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Header from "../../../components/header/Header";

const MyCarScreen = ({ navigation }) => {
  const cars = [
    {
      id: "1",
      image: "https://i.imgur.com/8Km9tLL.jpeg",
      status: "Approved",
      number: "DF12354",
      model: "Dzire",
      rate: "₹10 / KM",
    },
    {
      id: "2",
      image: "https://i.imgur.com/OZC2X5h.png",
      status: "Approved",
      number: "DF45V1234",
      model: "Crysta",
      rate: "₹12 / KM",
    },
    {
      id: "3",
      image: "https://i.imgur.com/MVtqG1K.jpeg",
      status: "Pending",
      number: "MH12 XY 5678",
      model: "Swift",
      rate: "₹9 / KM",
    },
    {
      id: "4",
      image: "https://i.imgur.com/9cZ2fXQ.jpeg",
      status: "Approved",
      number: "DL09 AB 2468",
      model: "City",
      rate: "₹11 / KM",
    },
    {
      id: "5",
      image: "https://i.imgur.com/7f7FJzL.jpeg",
      status: "Pending",
      number: "KA05 CD 1357",
      model: "Innova",
      rate: "₹15 / KM",
    },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/* Image */}
      <Image source={{ uri: item.image }} style={styles.image} />

      {/* Status Badge */}
      <View style={styles.statusBadge}>
        <Text style={styles.statusText}>{item.status}</Text>
      </View>

      {/* Car Details */}
      <View style={styles.infoContainer}>
        <Text style={styles.carNumber}>{item.number}</Text>
        <Text style={styles.carModel}>{item.model}</Text>
        <Text style={styles.rate}>{item.rate}</Text>
      </View>
    </View>
  );

  return (
    <>
      <Header navigation={navigation} title="My Car" />
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.addCarButton}
          onPress={() => navigation.navigate("AddCar")}
        >
          <Icon name="add-circle-outline" size={20} color="#fff" style={{ marginRight: 6 }} />
          <Text style={styles.addCarText}>Add Car</Text>
        </TouchableOpacity>

        <FlatList
          data={cars}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </>
  );
};

export default MyCarScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    padding: 12,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: 150,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  statusBadge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#dcfce7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  statusText: {
    color: "#047857",
    fontWeight: "600",
    fontSize: 13,
  },
  infoContainer: {
    padding: 12,
  },
  carNumber: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
  },
  carModel: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 2,
  },
  rate: {
    fontSize: 14,
    color: "#2563eb",
    fontWeight: "600",
    marginTop: 6,
  },
  addCarButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
  addCarText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
