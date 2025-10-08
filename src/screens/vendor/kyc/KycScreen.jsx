import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import Header from "../../../components/header/Header";

const KycScreen = ({ navigation }) => {
  const [form, setForm] = useState({
    accountNumber: "",
    holderName: "",
    ifsc: "",
    gpay: "",
    phonepe: "",
    paytm: "",
  });

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = () => {
    console.log("Form Data:", form);
  };

  return (
    <>
      <Header navigation={navigation} title="KYC Detail" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Enter Your Account Details</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter Your Account Number"
            placeholderTextColor="#9ca3af"
            value={form.accountNumber}
            onChangeText={(val) => handleChange("accountNumber", val)}
          />
          <TextInput
            style={styles.input}
            placeholder="Enter Account Holder Name"
            placeholderTextColor="#9ca3af"
            value={form.holderName}
            onChangeText={(val) => handleChange("holderName", val)}
          />
          <TextInput
            style={styles.input}
            placeholder="Enter IFSC Code"
            placeholderTextColor="#9ca3af"
            value={form.ifsc}
            onChangeText={(val) => handleChange("ifsc", val)}
          />

          <Text style={styles.sectionTitle}>Please Enter Google Pay Details</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your Google Pay no"
            placeholderTextColor="#9ca3af"
            value={form.gpay}
            onChangeText={(val) => handleChange("gpay", val)}
          />

          <Text style={styles.sectionTitle}>Please Enter PhonePe Details</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your PhonePe no"
            placeholderTextColor="#9ca3af"
            value={form.phonepe}
            onChangeText={(val) => handleChange("phonepe", val)}
          />

          <Text style={styles.sectionTitle}>Please Enter PayTm Details</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Your PayTm no"
            placeholderTextColor="#9ca3af"
            value={form.paytm}
            onChangeText={(val) => handleChange("paytm", val)}
          />

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
};

export default KycScreen;

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    padding: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: "#111827",
    marginBottom: 15,
    backgroundColor: "#f9fafb",
  },
  button: {
    backgroundColor: "#2563eb",
    borderRadius: 8,
    paddingVertical: 12,
    marginTop: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
