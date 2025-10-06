import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import Header from "../../components/header/Header";

const contactOptions = [
  {
    title: "Email Support",
    subtitle: "Response in 24h",
    icon: "mail-outline",
    color: "#6c757d",
    action: () => Linking.openURL("mailto:support@example.com"),
  },
  {
    title: "Call Us",
    subtitle: "9AM - 6PM EST",
    icon: "call-outline",
    color: "#28a745",
    action: () => Linking.openURL("tel:+1234567890"),
  },
  {
    title: "Twitter",
    subtitle: "@triangacab",
    icon: "logo-twitter",
    color: "#000000",
    action: () => Linking.openURL("https://twitter.com/triangacab"),
  },
  {
    title: "Instagram",
    subtitle: "tirangacab",
    icon: "logo-instagram",
    color: "#e1306c",
    action: () => Linking.openURL("https://instagram.com/tirangacab"),
  },
  {
    title: "Facebook",
    subtitle: "Tirangacab",
    icon: "logo-facebook",
    color: "#3b5998",
    action: () => Linking.openURL("https://facebook.com/Tirangacab"),
  },
];

const HelpSupportScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="Help & Support" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionHeader}>Contact Support</Text>
        <View style={styles.card}>
          {contactOptions.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.optionContainer}
              onPress={item.action}
            >
              <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <Icon name={item.icon} size={28} color="#fff" />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default HelpSupportScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f8fa",
  },
  content: {
    padding: 20,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  optionContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  subtitle: {
    fontSize: 13,
    color: "#777",
  },
});
