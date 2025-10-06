import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import Header from "../../components/header/Header";

const notificationsData = [
  {
    id: "1",
    title: "Booking Confirmed",
    message: "Your booking #BG78945 from NYC to Boston has been confirmed.",
    time: "2 hours ago",
  },
  {
    id: "2",
    title: "New Offer Available",
    message:
      "Weekend Special: 20% off on all weekend trips. Valid until Apr 30.",
    time: "5 hours ago",
  },
  {
    id: "3",
    title: "Booking Confirmed",
    message: "Your booking #BG78945 from NYC to Boston has been confirmed.",
    time: "1 day ago",
  },
  {
    id: "4",
    title: "New Offer Available",
    message:
      "Get 15% discount on your next booking! Limited period only.",
    time: "2 days ago",
  },
];

const NotificationScreen = ({ navigation }) => {
  const [data] = useState(notificationsData);

  const renderItem = ({ item }) => (
    <View style={styles.notificationItem}>
      <View style={styles.notificationContent}>
        <Text style={styles.notificationTitle}>{item.title}</Text>
        <Text style={styles.notificationMessage}>{item.message}</Text>
        <Text style={styles.notificationTime}>{item.time}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="Notifications" />
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListFooterComponent={
          <TouchableOpacity style={styles.loadMoreButton}>
            <Text style={styles.loadMoreText}>Load More</Text>
          </TouchableOpacity>
        }
      />
    </View>
  );
};

export default NotificationScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  listContainer: {
    padding: 15,
  },
  notificationItem: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 8,
    marginBottom: 12,
    elevation: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  notificationContent: {
    flexDirection: "column",
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },
  notificationTime: {
    fontSize: 12,
    color: "#999",
  },
  loadMoreButton: {
    backgroundColor: "#4A90E2",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  loadMoreText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
