import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import Header from "../../components/header/Header";

const faqs = [
  {
    question: "What is your refund policy?",
    answer: "We offer a full refund if cancellation is made at least 24 hours before the trip.",
  },
  {
    question: "Can I change my booking date?",
    answer: "Yes, you can reschedule your trip at least 12 hours before departure.",
  },
  {
    question: "Are pets allowed in the cab?",
    answer: "Yes, pets are allowed but a surcharge of ₹840 applies.",
  },
  {
    question: "Do you provide luggage space?",
    answer: "Yes, you can add luggage space as an add-on for ₹525.",
  },
];

const FaqScreen = ({ navigation }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="FAQ's" />
      <ScrollView contentContainerStyle={styles.content}>
        {faqs.map((item, index) => (
          <View key={index} style={styles.faqItem}>
            <TouchableOpacity
              style={styles.questionContainer}
              onPress={() => toggleFAQ(index)}
            >
              <Text style={styles.question}>{item.question}</Text>
              <Text style={styles.icon}>{activeIndex === index ? "-" : "+"}</Text>
            </TouchableOpacity>
            {activeIndex === index && (
              <View style={styles.answerContainer}>
                <Text style={styles.answer}>{item.answer}</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default FaqScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f8fa",
  },
  content: {
    padding: 20,
  },
  faqItem: {
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
    overflow: "hidden",
  },
  questionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
  },
  question: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
  },
  icon: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4A90E2",
    marginLeft: 10,
  },
  answerContainer: {
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  answer: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
  },
});
