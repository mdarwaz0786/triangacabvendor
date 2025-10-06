/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  ScrollView,
} from "react-native";
import Header from "../../components/header/Header";
import { useAuth } from "../../context/auth.context";
import axios from "axios";
import { APIS } from "../../apis/apis";
import Toast from "react-native-toast-message";
import { launchImageLibrary } from "react-native-image-picker";

const ProfileScreen = ({ navigation }) => {
  const { user, storeUser } = useAuth();
  const [modalVisible, setModalVisible] = useState(false);
  const [form, setForm] = useState(user);
  const [imageUri, setImageUri] = useState(user?.profile_image ? `https://tirangacab.com/media/uploads/users/${user?.profile_image}` : null);
  const [imageFile, setImageFile] = useState(null);

  const pickImage = async () => {
    launchImageLibrary(
      { mediaType: "photo", quality: 0.7 },
      async (response) => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Toast.show({ type: "error", text1: "Image Picker Error", text2: response.errorMessage });
          return;
        }
        if (response.assets && response.assets.length > 0) {
          setImageUri(response.assets[0].uri);
          setImageFile(response.assets[0]);
          await handleChangeProfile();
        };
      },
    );
  };

  const handleChangeProfile = async () => {
    try {
      const formData = new FormData();
      formData.append("user_id", user?.id);
      formData.append("image", imageFile);

      const response = await axios.post(APIS.AUTH.UPDATE_PROFILE_IMAGE, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response?.data?.status == 200) {
        Toast.show({
          type: 'success',
          text1: "Profile image updated successfully"
        });
        const updatedUser = { ...user, ...response?.data?.data };
        await storeUser(updatedUser);
      };

      if (response?.data?.status == 400) {
        Toast.show({
          type: 'error',
          text1: response?.data?.message || "Something Went Wrong"
        });
      };
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: "Something went wrong"
      });
    };
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("user_id", user?.id);
      formData.append("name", form?.name);
      formData.append("email", form?.email);
      formData.append("mobile", form?.mobile);
      formData.append("dob", form?.dob);
      formData.append("address", form?.address);

      const response = await axios.post(APIS.AUTH.UPDATE_PROFILE, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response?.data?.status == 200) {
        setModalVisible(false);
        Toast.show({
          type: 'success',
          text1: "Profile updated successfully"
        });
        const updatedUser = { ...user, ...response?.data?.data };
        await storeUser(updatedUser);
      };

      if (response?.data?.status == 400) {
        Toast.show({
          type: 'error',
          text1: response?.data?.message || "Something Went Wrong"
        });
      };
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: "Something went wrong"
      });
    };
  };

  return (
    <View style={styles.container}>
      <Header navigation={navigation} title="Profile" />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Image + Name */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image
              source={imageUri ? { uri: imageUri } : require("../../assets/avatar.png")}
              style={styles.avatar}
            />
            <TouchableOpacity style={styles.editIcon} onPress={pickImage}>
              <Text style={{ fontSize: 14 }}>✏️</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.profileName}>{user?.name}</Text>
          <Text style={styles.profileMobile}>{user?.mobile}</Text>
        </View>

        {/* Personal Information */}
        <Text style={styles.sectionHeader}>Personal Information</Text>
        <View style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardTitle}>Personal Details</Text>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => {
                setForm(user);
                setModalVisible(true);
              }}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.rowBetween}>
            <Text style={styles.label}>Full Name</Text>
            <Text style={styles.value}>{user?.name}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{user?.email}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Phone</Text>
            <Text style={styles.value}>{user?.mobile}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Date of Birth</Text>
            <Text style={styles.value}>{user?.dob}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={styles.label}>Address</Text>
            <Text style={[styles.value, { flex: 1, textAlign: "right" }]}>
              {user?.address}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Modal for Edit */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Personal Details</Text>

            <ScrollView>
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={form.name}
                onChangeText={(text) => setForm({ ...form, name: text })}
              />
              <TextInput
                style={styles.input}
                placeholder="Email"
                value={form.email}
                keyboardType="email-address"
                onChangeText={(text) => setForm({ ...form, email: text })}
              />
              <TextInput
                style={styles.input}
                placeholder="Phone"
                value={form.mobile}
                keyboardType="phone-pad"
                onChangeText={(text) => setForm({ ...form, mobile: text })}
              />
              <TextInput
                style={styles.input}
                placeholder="Date of Birth"
                value={form.dob}
                onChangeText={(text) => setForm({ ...form, dob: text })}
              />
              <TextInput
                style={[styles.input, { height: 80 }]}
                placeholder="Address"
                multiline
                value={form.address}
                onChangeText={(text) => setForm({ ...form, address: text })}
              />
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#ccc" }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#4A90E2" }]}
                onPress={handleSave}
              >
                <Text style={[styles.modalButtonText, { color: "#fff" }]}>
                  Save Changes
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    padding: 16,
  },
  profileHeader: {
    alignItems: "center",
    marginBottom: 24,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: "#ddd",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 5,
    borderWidth: 1,
    borderColor: "#4A90E2",
  },
  profileName: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 8,
  },
  profileMobile: {
    fontSize: 14,
    color: "#777",
  },
  sectionHeader: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eee",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  cardTitle: {
    fontWeight: "600",
    fontSize: 14,
  },
  label: {
    fontSize: 13,
    color: "#888",
  },
  value: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },
  editButton: {
    backgroundColor: "#EAF2FF",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  editButtonText: {
    color: "#4A90E2",
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    maxHeight: "80%",
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  modalButtonText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
