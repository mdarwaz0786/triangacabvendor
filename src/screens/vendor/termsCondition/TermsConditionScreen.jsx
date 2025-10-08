import { View, Text, StyleSheet } from "react-native";
import Header from "../../../components/header/Header";

const TermsConditionScreen = ({ navigation }) => {
  return (
    <>
      <Header navigation={navigation} title="Terms & Condition" />
      <View style={styles.container}>
        <Text style={styles.text}>Work in progress.</Text>
      </View>
    </>
  );
};

export default TermsConditionScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  text: {
    fontSize: 16,
    color: "#555",
    fontWeight: "500",
  },
});
