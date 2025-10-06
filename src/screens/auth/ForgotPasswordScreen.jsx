/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import axios from 'axios';
import Toast from 'react-native-toast-message';
import { APIS } from '../../apis/apis';

const ForgotPasswordScreen = ({ navigation }) => {
  const [step, setStep] = useState(1);
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // STEP 1: Send OTP
  const handleSendOtp = async () => {
    if (!mobile) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Please enter your mobile number' });
      return;
    };

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('mobile', mobile);
      formData.append('selectedRole', '1');

      const response = await axios.post(APIS.AUTH.SEND_OTP, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response?.data?.status == 200) {
        Toast.show({ type: 'success', text1: 'OTP sent to your mobile number' });
        setStep(2);
      } else {
        Toast.show({
          type: 'error',
          text1: response?.data?.message || 'Failed to send OTP',
        });
      };
    } catch (error) {
      console.log('SEND OTP ERROR:', error);
      Toast.show({ type: 'error', text1: 'Something went wrong' });
    } finally {
      setLoading(false);
    };
  };

  // STEP 2: Verify OTP
  const handleVerifyOtp = async () => {
    if (!otp) {
      Toast.show({ type: 'error', text1: 'Error', text2: 'Please enter the OTP' });
      return;
    };

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('mobile', mobile);
      formData.append('otp', otp);
      formData.append('selectedRole', '1');

      const response = await axios.post(APIS.AUTH.VERIFY_OTP, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response?.data?.status == 200) {
        Toast.show({ type: 'success', text1: 'OTP verified successfully' });
        setStep(3);
      } else {
        Toast.show({
          type: 'error',
          text1: response?.data?.message || 'Invalid OTP',
        });
      };
    } catch (error) {
      console.log('VERIFY OTP ERROR:', error);
      Toast.show({ type: 'error', text1: 'Something went wrong while verifying OTP' });
    } finally {
      setLoading(false);
    };
  };

  // STEP 3: Update Password
  const handleUpdatePassword = async () => {
    if (!newPassword || !confirmPassword) {
      Toast.show({ type: 'error', text2: 'All fields are required' });
      return;
    };

    if (newPassword !== confirmPassword) {
      Toast.show({ type: 'error', text1: 'Passwords do not match' });
      return;
    };

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('mobile', mobile);
      formData.append('password', newPassword);

      const response = await axios.post(APIS.AUTH.FORGOT_PASSWORD, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response?.data?.status == 200) {
        Toast.show({
          type: 'success',
          text1: 'Password changed successfully',
          text2: 'Please log in to continue',
        });
        setTimeout(() => {
          navigation.navigate('Login');
        }, 1500);
      } else {
        Toast.show({
          type: 'error',
          text1: response?.data?.message || 'Failed to update password',
        });
      };
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Something went wrong' });
    } finally {
      setLoading(false);
    };
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#fff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : null}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 30,
        }}>
        <Image
          source={require('../../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Forgot Password</Text>

        {/* STEP 1: Send OTP */}
        {step === 1 && (
          <>
            <View style={styles.inputContainer}>
              <Icon name="call-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter your mobile number"
                keyboardType="decimal-pad"
                value={mobile}
                onChangeText={setMobile}
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleSendOtp} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Send OTP</Text>}
            </TouchableOpacity>
          </>
        )}

        {/* STEP 2: Verify OTP */}
        {step === 2 && (
          <>
            <View style={styles.inputContainer}>
              <Icon name="key-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Enter OTP"
                keyboardType="decimal-pad"
                value={otp}
                onChangeText={setOtp}
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleVerifyOtp} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Verify OTP</Text>}
            </TouchableOpacity>
          </>
        )}

        {/* STEP 3: Update Password */}
        {step === 3 && (
          <>
            <View style={styles.inputContainer}>
              <Icon name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="New Password"
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
              />
            </View>

            <View style={styles.inputContainer}>
              <Icon name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Confirm Password"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>

            <TouchableOpacity style={styles.button} onPress={handleUpdatePassword} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Update Password</Text>}
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
      <Toast />
    </KeyboardAvoidingView>
  );
};

export default ForgotPasswordScreen;

const styles = StyleSheet.create({
  logo: {
    width: 180,
    height: 150,
    marginBottom: 20,
    resizeMode: 'contain',
    backgroundColor: 'black',
    borderRadius: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: '500',
    color: '#333',
    marginBottom: 40,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    marginBottom: 20,
    paddingHorizontal: 10,
    height: 50,
  },
  inputIcon: {
    marginRight: 5,
    marginLeft: 5,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#4A90E2',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});
