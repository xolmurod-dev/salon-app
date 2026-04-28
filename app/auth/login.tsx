import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Image } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from 'react-native';

export default function LoginScreen() {
  const { login, isLoading } = useAuth();
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [isClientMode, setIsClientMode] = useState(true);
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleLogin = async () => {
    try {
      if (isClientMode) {
        if (!name || !phone) {
          Alert.alert('Xato', 'Ism va telefon raqamini kiriting');
          return;
        }
        await login({ name, phone });
      } else {
        if (!loginId || !password) {
          Alert.alert('Xato', 'Login va parolni kiriting');
          return;
        }
        await login({ login: loginId, password });
      }
    } catch (error) {
      Alert.alert('Xato', 'Kirishda xatolik yuz berdi');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={[styles.title, { color: theme.text }]}>Erkaklar Salomi</Text>
      
      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, isClientMode && styles.activeTab]} 
          onPress={() => setIsClientMode(true)}
        >
          <Text style={[styles.tabText, isClientMode && styles.activeTabText]}>Mijoz</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, !isClientMode && styles.activeTab]} 
          onPress={() => setIsClientMode(false)}
        >
          <Text style={[styles.tabText, !isClientMode && styles.activeTabText]}>Admin/Ishchi</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        {isClientMode ? (
          <>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
              placeholder="Ismingiz"
              placeholderTextColor={theme.icon}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
              placeholder="Telefon raqamingiz"
              placeholderTextColor={theme.icon}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </>
        ) : (
          <>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
              placeholder="Login"
              placeholderTextColor={theme.icon}
              autoCapitalize="none"
              value={loginId}
              onChangeText={setLoginId}
            />
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
              placeholder="Parol"
              placeholderTextColor={theme.icon}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </>
        )}

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: '#B8860B' }]} 
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Kirish</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(150, 150, 150, 0.1)',
    padding: 5,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#B8860B',
  },
  tabText: {
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#fff',
  },
  form: {
    width: '100%',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  button: {
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
