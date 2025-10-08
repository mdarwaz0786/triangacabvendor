/* eslint-disable react-native/no-inline-styles */
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ScrollView,
} from "react-native";
import { launchImageLibrary } from "react-native-image-picker";
import Toast from "react-native-toast-message";
import axios from "axios";
import { APIS } from "../../apis/apis";
import Header from "../../../components/header/Header";

const AddCarScreen = ({ navigation }) => {
  const [carName, setCarName] = useState("");
  const [carNumber, setCarNumber] = useState("");
  const [carMfgYear, setCarMfgYear] = useState("");

  // image states
  const [rcImage, setRcImage] = useState(null);
  const [fitnessImage, setFitnessImage] = useState(null);
  const [insuranceImage, setInsuranceImage] = useState(null);
  const [pollutionImage, setPollutionImage] = useState(null);
  const [permitLocal, setPermitLocal] = useState(null);
  const [permitNational, setPermitNational] = useState(null);
  const [vehiclePics, setVehiclePics] = useState([]);

  // image picker
  const pickImage = async (setImageState, multiple = false) => {
    const options = {
      mediaType: "photo",
      selectionLimit: multiple ? 4 : 1,
      quality: 0.7,
    };

    launchImageLibrary(options, (response) => {
      if (response.didCancel) return;

      if (response.errorCode) {
        Toast.show({
          type: "error",
          text1: "Image picker error",
          text2: response.errorMessage,
        });
        return;
      };

      if (multiple && response.assets) {
        const uris = response.assets.map((a) => a.uri);
        setVehiclePics([...vehiclePics, ...uris]);
      } else if (response.assets?.length) {
        setImageState(response.assets[0].uri);
      };
    });
  };

  // Submit
  const handleSubmit = async () => {
    if (!carNumber || !carMfgYear) {
      Toast.show({ type: "error", text1: "All fields are required" });
      return;
    };

    const formData = new FormData();
    formData.append("car_number", carNumber);
    formData.append("mfg_year", carMfgYear);

    const appendImage = (key, uri) => {
      if (uri) {
        formData.append(key, {
          uri,
          name: `${key}.jpg`,
          type: "image/jpeg",
        });
      };
    };

    appendImage("rc_image", rcImage);
    appendImage("fitness_image", fitnessImage);
    appendImage("insurance_image", insuranceImage);
    appendImage("pollution_image", pollutionImage);
    appendImage("permit_local", permitLocal);
    appendImage("permit_national", permitNational);

    vehiclePics.forEach((uri, index) => {
      formData.append("vehicle_pics[]", {
        uri,
        name: `vehicle_pic_${index + 1}.jpg`,
        type: "image/jpeg",
      });
    });

    try {
      const response = await axios.post(APIS.CAR.ADD, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response?.data?.status === 200) {
        Toast.show({
          type: "success",
          text1: "Car added successfully!",
        });
        navigation.goBack();
      } else {
        Toast.show({
          type: "error",
          text1: response?.data?.message || "Failed to add car",
        });
      };
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Something went wrong",
      });
    };
  };

  // Single image
  const renderImagePicker = (label, image, setImage) => (
    <View style={styles.imageSection}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity
        style={styles.imagePicker}
        onPress={() => pickImage(setImage)}
      >
        {image ? (
          <Image source={{ uri: image }} style={styles.imagePreview} />
        ) : (
          <Text style={{ color: "#777" }}>Upload Image</Text>
        )}
      </TouchableOpacity>
    </View>
  );

  return (
    <>
      <Header navigation={navigation} title="Add Car" />
      <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.title}>Add New Car</Text>

        {/* Car Name */}
        <Text style={styles.label}>Car Name</Text>
        <TextInput
          placeholder="Enter Car Name"
          style={styles.input}
          value={carName}
          onChangeText={setCarName}
        />

        {/* Car Number */}
        <Text style={styles.label}>Car Number</Text>
        <TextInput
          placeholder="Enter Car Number"
          style={styles.input}
          value={carNumber}
          onChangeText={setCarNumber}
        />

        {/* Manufacturing Year */}
        <Text style={styles.label}>Car Manufacturing Year</Text>
        <TextInput
          placeholder="Enter Car Manufacturing Year"
          style={styles.input}
          value={carMfgYear}
          onChangeText={setCarMfgYear}
          keyboardType="numeric"
        />

        {/* Image Upload Fields */}
        {renderImagePicker("Registration Certificate", rcImage, setRcImage)}
        {renderImagePicker("Fitness Certificate", fitnessImage, setFitnessImage)}
        {renderImagePicker("Insurance", insuranceImage, setInsuranceImage)}
        {renderImagePicker("Pollution", pollutionImage, setPollutionImage)}
        {renderImagePicker("Permit Local", permitLocal, setPermitLocal)}
        {renderImagePicker("Permit National", permitNational, setPermitNational)}

        {/* Vehicle Pics */}
        <View style={styles.imageSection}>
          <Text style={styles.label}>Vehicle Photos (max 4)</Text>
          <TouchableOpacity
            style={styles.imagePicker}
            onPress={() => pickImage(null, true)}
          >
            <Text style={{ color: "#777" }}>Upload Vehicle Images</Text>
          </TouchableOpacity>

          <View style={styles.previewContainer}>
            {vehiclePics.map((uri, index) => (
              <Image key={index} source={{ uri }} style={styles.vehiclePic} />
            ))}
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );
};

export default AddCarScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 10,
    color: "#333",
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
    color: "#333",
  },
  imageSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 5,
    color: "#333",
  },
  imagePicker: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    height: 120,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f9f9f9",
  },
  imagePreview: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  previewContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  vehiclePic: {
    width: 80,
    height: 80,
    marginRight: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  submitBtn: {
    backgroundColor: "#4A90E2",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
});
