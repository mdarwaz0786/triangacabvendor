import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Header from "../../components/header/Header";

const OutstationPrivacyPolicyScreen = ({ navigation }) => {
  const privacyPolicy = [
    "Free cancellation until 24 hours before departure.",
    "50% refund between 24 and 12 hours before departure.",
    "No refund within 12 hours of departure.",
  ];

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="Outstation Privacy & Policy" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Our Outstation Privacy & Policy</Text>
        <View style={styles.policyContainer}>
          {privacyPolicy.map((item, index) => (
            <View key={index} style={styles.policyItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.policyText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default OutstationPrivacyPolicyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f8fa",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 15,
    color: "#333",
  },
  policyContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 1,
  },
  policyItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  bullet: {
    fontSize: 30,
    lineHeight: 22,
    marginRight: 8,
    color: "#4A90E2",
  },
  policyText: {
    flex: 1,
    fontSize: 14,
    color: "#555",
    lineHeight: 22,
  },
});
