/* eslint-disable react-native/no-inline-styles */
import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Header from "../../../components/header/Header";

const carData = {
  active: [
    {
      name: "Dzire",
      number: "DF12354",
      date: "Sep 01, 2025",
      time: "11:12 AM",
      driver: "Driver Panel",
    },
    {
      name: "Swift",
      number: "MH12 XY 5678",
      date: "Sep 03, 2025",
      time: "09:30 AM",
      driver: "Rohit Sharma",
    },
    {
      name: "City",
      number: "DL09 AB 2468",
      date: "Sep 05, 2025",
      time: "02:15 PM",
      driver: "Virat Kohli",
    },
    {
      name: "Innova",
      number: "KA05 CD 1357",
      date: "Sep 07, 2025",
      time: "04:45 PM",
      driver: "MS Dhoni",
    },
    {
      name: "Altroz",
      number: "GJ27 EF 8642",
      date: "Sep 10, 2025",
      time: "10:00 AM",
      driver: "Jasprit Bumrah",
    },
  ],
  inactive: [
    {
      name: "Crysta",
      number: "DF45V1234",
      date: "Sep 18, 2025",
      time: "04:14 PM",
      driver: "Arwaz",
    },
    {
      name: "Dzire",
      number: "MH14 XY 6789",
      date: "Sep 20, 2025",
      time: "11:00 AM",
      driver: "Rohit Sharma",
    },
    {
      name: "Swift",
      number: "DL12 AB 3579",
      date: "Sep 22, 2025",
      time: "01:30 PM",
      driver: "Virat Kohli",
    },
    {
      name: "City",
      number: "KA08 CD 2468",
      date: "Sep 24, 2025",
      time: "03:45 PM",
      driver: "MS Dhoni",
    },
    {
      name: "Innova",
      number: "GJ29 EF 1357",
      date: "Sep 26, 2025",
      time: "09:20 AM",
      driver: "Jasprit Bumrah",
    },
  ],
};

export default function HomeScreen({ navigation }) {
  const [selectedTab, setSelectedTab] = useState("active");

  const renderCarItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.carTitle}>
        {item.name} [{item.number}]
      </Text>
      <View style={styles.row}>
        <View style={styles.rowItem}>
          <Icon name="calendar-outline" size={16} color="#007bff" style={{ marginRight: 4 }} />
          <Text style={styles.date}>{item.date}</Text>
        </View>
        <View style={styles.rowItem}>
          <Icon name="time-outline" size={16} color="#007bff" style={{ marginRight: 4 }} />
          <Text style={styles.time}>{item.time}</Text>
        </View>
      </View>
      <Text style={styles.driver}>{item.driver}</Text>
    </View>
  );

  return (
    <>
      <Header navigation={navigation} title="Home" />
      <View style={styles.container}>
        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              selectedTab === "active" && styles.selectedTab,
            ]}
            onPress={() => setSelectedTab("active")}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === "active" && styles.selectedTabText,
              ]}
            >
              Active Car
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tab,
              selectedTab === "inactive" && styles.selectedTab,
            ]}
            onPress={() => setSelectedTab("inactive")}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === "inactive" && styles.selectedTabText,
              ]}
            >
              InActive Car
            </Text>
          </TouchableOpacity>
        </View>

        {/* Car List */}
        <FlatList
          data={selectedTab === "active" ? carData.active : carData.inactive}
          renderItem={renderCarItem}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={{ paddingVertical: 10, paddingBottom: 50 }}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
  },
  tabContainer: {
    flexDirection: "row",
    borderRadius: 8,
    backgroundColor: "#e0e0e0",
    marginBottom: 16,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 8,
  },
  selectedTab: {
    backgroundColor: "#007bff",
  },
  tabText: {
    fontSize: 14,
    color: "#000",
  },
  selectedTabText: {
    color: "#fff",
    fontWeight: "bold",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
  },
  carTitle: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  rowItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  date: {
    fontSize: 14,
    color: "#555",
  },
  time: {
    fontSize: 14,
    color: "#555",
  },
  driver: {
    fontSize: 14,
    color: "#777",
  },
});
