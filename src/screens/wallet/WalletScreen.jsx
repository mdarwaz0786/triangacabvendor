/* eslint-disable react-native/no-inline-styles */
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from "react-native";
import Header from "../../components/header/Header";

const amounts = [50, 100, 200, 500, 1000];

const walletHistoryData = [
  { id: "1", date: "18 June 2025", amount: 500, status: "success" },
  { id: "2", date: "17 June 2025", amount: 1000, status: "pending" },
  { id: "3", date: "15 June 2025", amount: 200, status: "failed" },
];

const WalletScreen = ({ navigation }) => {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("50");

  const handleAmountPress = (amt) => {
    setSelectedAmount(amt);
    setCustomAmount(String(amt));
  };

  const renderHistoryItem = ({ item, index }) => {
    let statusStyle = {};
    switch (item.status) {
      case "success":
        statusStyle = styles.statusSuccess;
        break;
      case "pending":
        statusStyle = styles.statusPending;
        break;
      case "failed":
        statusStyle = styles.statusFailed;
        break;
    };
    return (
      <View style={styles.historyRow}>
        <Text style={styles.historyCellData}>{index + 1}</Text>
        <Text style={styles.historyCellData}>{item.date}</Text>
        <Text style={styles.historyCellData}>₹{item.amount}</Text>
        <Text style={[styles.status, statusStyle, { paddingVertical: 10 }]}>{item.status}</Text>
      </View>
    );
  };

  return (
    <>
      <Header navigation={navigation} title="Wallet" />
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.label}>Enter Amount</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={customAmount}
            onChangeText={(text) => setCustomAmount(text)}
          />

          <View style={styles.amountRow}>
            {amounts.map((amt) => (
              <TouchableOpacity
                key={amt}
                style={[
                  styles.amountBlock,
                  selectedAmount === amt && styles.amountBlockSelected,
                ]}
                onPress={() => handleAmountPress(amt)}
              >
                <Text
                  style={[
                    styles.amountText,
                    selectedAmount === amt && { color: "#fff" },
                  ]}
                >
                  {amt}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>Add Amount</Text>
          </TouchableOpacity>

          <View style={styles.historyContainer}>
            <Text style={styles.historyTitle}>Wallet History</Text>
            <View style={styles.historyHeader}>
              <Text style={styles.historyCell}>S.no</Text>
              <Text style={styles.historyCell}>Date</Text>
              <Text style={styles.historyCell}>Amount</Text>
              <Text style={styles.historyCell}>Status</Text>
            </View>
            <FlatList
              data={walletHistoryData}
              renderItem={renderHistoryItem}
              keyExtractor={(item) => item.id}
            />
          </View>
        </View>
      </ScrollView>
    </>
  );
};

export default WalletScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  content: {
    padding: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 8,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    marginBottom: 12,
    backgroundColor: "#fff",
  },
  amountRow: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  amountBlock: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    margin: 5,
    borderRadius: 8,
    backgroundColor: "#0057B7",
    minWidth: 50,
    alignItems: "center",
  },
  amountBlockSelected: {
    backgroundColor: "#000",
  },
  amountText: {
    fontWeight: "600",
    color: "#fff",
    fontSize: 14,
  },
  addButton: {
    backgroundColor: "#4D90FE",
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  addButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
    fontSize: 16,
  },
  historyContainer: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 0 },
    elevation: 1,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
    textAlign: "center",
    marginBottom: 12,
  },
  historyHeader: {
    flexDirection: "row",
    backgroundColor: "#0057B7",
    paddingVertical: 8,
    borderRadius: 5,
  },
  historyRow: {
    flexDirection: "row",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  historyCell: {
    flex: 1,
    textAlign: "center",
    color: "#fff",
  },
  historyCellData: {
    flex: 1,
    textAlign: "center",
    color: "#000",
  },
  status: {
    paddingVertical: 0,
    paddingHorizontal: 12,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: "500",
    textTransform: "capitalize",
  },
  statusSuccess: {
    backgroundColor: "#d4edda",
    color: "#155724",
  },
  statusPending: {
    backgroundColor: "#fff3cd",
    color: "#856404",
  },
  statusFailed: {
    backgroundColor: "#f8d7da",
    color: "#721c24",
  },
});
