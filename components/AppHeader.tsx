import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, useColorScheme, Platform } from 'react-native';
import { Search, Globe, Moon, Sun, UserPlus } from 'lucide-react-native';
import Constants from 'expo-constants';
import { Colors } from '@/constants/theme';

export default function AppHeader() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;
  const [lang, setLang] = useState('UZ');

  const toggleLanguage = () => {
    setLang(prev => (prev === 'UZ' ? 'RU' : 'UZ'));
  };

  return (
    <View style={[styles.header, { backgroundColor: theme.background, borderBottomColor: theme.icon + '33' }]}>
      <View style={styles.leftSection}>
        <Image
          source={require('@/assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={[styles.appName, { color: theme.text }]}>Erkaklar Salomi</Text>
      </View>

      <View style={styles.rightSection}>
        <TouchableOpacity style={styles.iconButton}>
          <Search size={22} color={theme.text} strokeWidth={2} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton} onPress={toggleLanguage}>
          <View style={styles.langWrapper}>
            <Globe size={20} color={theme.text} strokeWidth={2} />
            <Text style={[styles.langText, { color: theme.text }]}>{lang}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton}>
          {colorScheme === 'dark' ? (
            <Sun size={22} color={theme.text} strokeWidth={2} />
          ) : (
            <Moon size={22} color={theme.text} strokeWidth={2} />
          )}
        </TouchableOpacity>

        <TouchableOpacity style={[styles.signUpButton, { backgroundColor: '#B8860B' }]}>
          <UserPlus size={18} color="#fff" strokeWidth={2} />
          <Text style={styles.signUpText}>O'tish</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 0 : Constants.statusBarHeight + 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 35,
    height: 35,
    marginRight: 8,
  },
  appName: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 8,
    marginLeft: 4,
  },
  langWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  langText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2,
  },
  signUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginLeft: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  signUpText: {
    color: '#fff',
    marginLeft: 4,
    fontWeight: '700',
    fontSize: 13,
  },
});
