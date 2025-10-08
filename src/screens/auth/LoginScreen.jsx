/* eslint-disable eqeqeq */
/* eslint-disable react-native/no-inline-styles */
import { useState } from 'react';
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
import { useAuth } from '../../context/auth.context';

const LoginScreen = ({ navigation }) => {
  const { storeUser, deviceId } = useAuth();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(3);

  const handleLogin = async () => {
    if (!mobile || !password) {
      Toast.show({
        type: 'error',
        text1: 'Please enter mobile number and password',
      });
      return;
    };

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('mobile', mobile);
      formData.append('password', password);
      formData.append('selectedRole', selectedRole.toString());
      formData.append('device_id', deviceId);

      const response = await axios.post(APIS.AUTH.LOGIN, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (response?.data && response?.data?.status == 200) {
        Toast.show({
          type: 'success',
          text1: response?.data?.message,
        });

        const userData = response?.data?.data;
        await storeUser(userData);
        navigation.replace('BottomTab');
      } else {
        Toast.show({
          type: 'error',
          text1: response?.data?.message || 'Invalid credentials',
        });
      };
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Something went wrong. Please try again.',
      });
    } finally {
      setLoading(false);
    };
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#fff' }}
      behavior={Platform.OS === 'ios' ? 'padding' : null}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.container}>
          <Image
            source={require('../../assets/logo.png')}
            style={styles.logo}
          />
          <Text style={styles.title}>Your Ride Our Pride</Text>

          {/* Role Selection */}
          <View style={styles.radioGroup}>
            <TouchableOpacity
              style={styles.radioOption}
              onPress={() => setSelectedRole(2)}
            >
              <Icon
                name={selectedRole === 2 ? 'radio-button-on' : 'radio-button-off'}
                size={20}
                color={selectedRole === 2 ? '#4A90E2' : '#666'}
              />
              <Text style={styles.radioLabel}>Login as Vendor</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.radioOption}
              onPress={() => setSelectedRole(3)}
            >
              <Icon
                name={selectedRole === 3 ? 'radio-button-on' : 'radio-button-off'}
                size={20}
                color={selectedRole === 3 ? '#4A90E2' : '#666'}
              />
              <Text style={styles.radioLabel}>Login as Driver</Text>
            </TouchableOpacity>
          </View>

          {/* Mobile Number */}
          <View style={styles.inputContainer}>
            <Icon name="call-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Mobile Number"
              keyboardType="phone-pad"
              value={mobile}
              onChangeText={setMobile}
            />
          </View>

          {/* Password */}
          <View style={styles.inputContainer}>
            <Icon name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              style={{ paddingHorizontal: 10 }}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Icon
                name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                size={20}
                color="#666"
              />
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.loginText}>Login</Text>
            )}
          </TouchableOpacity>

          <View style={styles.linksContainer}>
            <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.linkText}>
                Forgot Password?{' '}
                <Text style={{ fontWeight: '700', color: '#4A90E2' }}>
                  Click here
                </Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
              <Text style={styles.linkText}>
                Don't have an account?{' '}
                <Text style={{ fontWeight: '700', color: '#4A90E2' }}>
                  Sign Up
                </Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <Toast />
    </KeyboardAvoidingView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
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
    marginBottom: 25,
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 25,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioLabel: {
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    marginBottom: 15,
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
  loginBtn: {
    backgroundColor: '#4A90E2',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  linksContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#333',
    fontSize: 14,
    marginTop: 10,
  },
});
