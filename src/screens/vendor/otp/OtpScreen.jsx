/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ScrollView,
} from "react-native";
import Header from "../../../components/header/Header";

const OtpScreen = ({ navigation }) => {
  const data = [
    {
      dateTime: "2025-10-07 09:30 AM",
      carNumber: "MH12 AB 1234",
      driverName: "Rohit Sharma",
      otp: "452189",
      status: "Completed",
    },
    {
      dateTime: "2025-10-07 10:15 AM",
      carNumber: "DL10 CD 9876",
      driverName: "Virat Kohli",
      otp: "786543",
      status: "Pending",
    },
    {
      dateTime: "2025-10-07 11:05 AM",
      carNumber: "KA05 EF 2468",
      driverName: "Hardik Pandya",
      otp: "369852",
      status: "Completed",
    },
    {
      dateTime: "2025-10-07 12:45 PM",
      carNumber: "TN01 GH 1357",
      driverName: "MS Dhoni",
      otp: "159753",
      status: "Pending",
    },
    {
      dateTime: "2025-10-07 02:00 PM",
      carNumber: "GJ27 IJ 8642",
      driverName: "Jasprit Bumrah",
      otp: "951357",
      status: "Completed",
    },
  ];

  const renderHeader = () => (
    <View style={styles.headerRow}>
      <Text style={[styles.cell, styles.headerText, { flex: 0.5 }]}>SL</Text>
      <Text style={[styles.cell, styles.headerText, { minWidth: 120 }]}>
        Date/Time
      </Text>
      <Text style={[styles.cell, styles.headerText, { minWidth: 120 }]}>
        Car Number
      </Text>
      <Text style={[styles.cell, styles.headerText, { minWidth: 150 }]}>
        Driver Name
      </Text>
      <Text style={[styles.cell, styles.headerText, { minWidth: 80 }]}>OTP</Text>
      <Text style={[styles.cell, styles.headerText, { minWidth: 100 }]}>
        Status
      </Text>
    </View>
  );

  const renderItem = ({ item, index }) => (
    <View style={[styles.dataRow, index % 2 === 0 && styles.altRow]}>
      <Text style={[styles.cell, { flex: 0.5 }]}>{index + 1}</Text>
      <Text style={[styles.cell, { minWidth: 120 }]}>{item.dateTime}</Text>
      <Text style={[styles.cell, { minWidth: 120 }]}>{item.carNumber}</Text>
      <Text style={[styles.cell, { minWidth: 150 }]}>{item.driverName}</Text>
      <Text style={[styles.cell, { minWidth: 80 }]}>{item.otp}</Text>
      <Text
        style={[
          styles.cell,
          { minWidth: 100, color: item.status === "Completed" ? "green" : "red" },
        ]}
      >
        {item.status}
      </Text>
    </View>
  );

  return (
    <>
      <Header navigation={navigation} title="OTP" />
      <View style={styles.container}>
        <ScrollView horizontal showsHorizontalScrollIndicator={true}>
          <View>
            {renderHeader()}
            <FlatList
              data={data}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderItem}
            />
          </View>
        </ScrollView>
      </View>
    </>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 3,
    overflow: "hidden",
  },
  headerRow: {
    flexDirection: "row",
    backgroundColor: "#007AFF",
    paddingVertical: 10,
  },
  dataRow: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderColor: "#ccc",
  },
  altRow: {
    backgroundColor: "#f9f9f9",
  },
  cell: {
    textAlign: "center",
    fontSize: 14,
    paddingHorizontal: 10,
  },
  headerText: {
    color: "#fff",
    fontWeight: "600",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
