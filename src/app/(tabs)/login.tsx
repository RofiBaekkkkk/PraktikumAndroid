import { FontAwesome5 } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { Login } from '../../../api/Login';
import { setToken } from '../../../api/Token';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@kampus.ac.id');
  const [password, setPassword] = useState('password123');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Kosong', 'Isi email dan password');
      return;
    }

    try {
      setIsLoading(true);

      const result = await Login({
        email: email.trim().toLowerCase(),
        password,
      });

      console.log('Respons login:', result.data);

      if (result.data.status && result.data.token) {
        setToken(result.data.token);
        router.replace('/menu');
      } else {
        Alert.alert('Login gagal', 'Email atau password salah');
      }
    } catch (error: any) {
      console.log('Error login:', error);

      if (
        error.response?.status === 401 ||
        error.response?.status === 422
      ) {
        Alert.alert('Login gagal', 'Email atau password salah');
      } else {
        Alert.alert(
          'Login gagal',
          'Terjadi masalah saat menghubungi server'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.logo}>
            <FontAwesome5
              name="graduation-cap"
              size={34}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.welcome}>Selamat Datang</Text>
          <Text style={styles.subtitle}>
            Silakan login untuk melanjutkan
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.formTitle}>Login Akun</Text>
          <Text style={styles.formSubtitle}>
            Masukkan email dan password akun Anda.
          </Text>

          <Text style={styles.label}>Email</Text>

          <View style={styles.inputContainer}>
            <FontAwesome5
              name="envelope"
              size={17}
              color="#168C91"
            />

            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Masukkan email"
              placeholderTextColor="#9AA8B5"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              editable={!isLoading}
            />
          </View>

          <Text style={styles.label}>Password</Text>

          <View style={styles.inputContainer}>
            <FontAwesome5
              name="lock"
              size={19}
              color="#168C91"
            />

            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Masukkan password"
              placeholderTextColor="#9AA8B5"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              editable={!isLoading}
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              disabled={isLoading}
              hitSlop={10}
            >
              <FontAwesome5
                name={showPassword ? 'eye-slash' : 'eye'}
                size={17}
                color="#8998A6"
              />
            </Pressable>
          </View>

          <Pressable
            style={[
              styles.button,
              isLoading && styles.buttonDisabled,
            ]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.buttonText}>Login</Text>
                <FontAwesome5
                  name="arrow-right"
                  size={16}
                  color="#FFFFFF"
                />
              </>
            )}
          </Pressable>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Aplikasi Praktikum React Native
          </Text>
          <Text style={styles.footerSubtext}>
            Terhubung dengan REST API Laravel
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F7FA',
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 35,
  },

  header: {
    alignItems: 'center',
    marginBottom: 30,
  },

  logo: {
    width: 76,
    height: 76,
    borderRadius: 23,
    backgroundColor: '#153B5B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
    elevation: 4,
  },

  welcome: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#153B5B',
    marginBottom: 7,
  },

  subtitle: {
    fontSize: 14,
    color: '#718096',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    elevation: 3,
    shadowColor: '#153B5B',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },

  formTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#153B5B',
    marginBottom: 6,
  },

  formSubtitle: {
    fontSize: 13,
    color: '#8492A0',
    marginBottom: 25,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495E',
    marginBottom: 9,
  },

  inputContainer: {
    height: 54,
    borderWidth: 1,
    borderColor: '#DCE5EC',
    borderRadius: 12,
    backgroundColor: '#F9FBFC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 20,
  },

  input: {
    flex: 1,
    fontSize: 15,
    color: '#263746',
    marginLeft: 12,
    paddingVertical: 8,
  },

  button: {
    height: 54,
    backgroundColor: '#153B5B',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    gap: 12,
    elevation: 3,
  },

  buttonDisabled: {
    opacity: 0.7,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  footer: {
    alignItems: 'center',
    marginTop: 30,
  },

  footerText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#526779',
  },

  footerSubtext: {
    fontSize: 11,
    color: '#9AA8B5',
    marginTop: 5,
  },
});
