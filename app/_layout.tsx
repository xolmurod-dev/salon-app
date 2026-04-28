import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, router, useSegments, useRootNavigationState } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { AuthProvider, useAuth } from '@/context/AuthContext';

function InitialLayout() {
  const { role, isLoading, user } = useAuth();
  const segments = useSegments();
  const navigationState = useRootNavigationState();

  useEffect(() => {
    // Navigatsiya holati tayyor bo'lishini kutamiz
    if (!navigationState?.key || isLoading) return;

    const inAuthGroup = segments[0] === 'auth';

    // Navigatsiyani birinchi renderdan keyingi tickga o'tkazamiz (setTimeout 0)
    // Bu mount xatosining oldini oladi
    const timer = setTimeout(() => {
      if (!user && !inAuthGroup) {
        router.replace('/auth/login');
      } else if (user) {
        const currentGroup = segments[0];
        if (role === 'admin' && currentGroup !== 'admin') {
          router.replace('/admin');
        } else if (role === 'worker' && currentGroup !== 'worker') {
          router.replace('/worker');
        } else if (role === 'client' && currentGroup !== 'client') {
          router.replace('/client');
        }
      }
    }, 1);

    return () => clearTimeout(timer);
  }, [user, role, isLoading, segments, navigationState?.key]);

  return (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="auth/login" options={{ headerShown: false }} />
        <Stack.Screen name="admin/index" options={{ headerShown: false }} />
        <Stack.Screen name="worker/index" options={{ headerShown: false }} />
        <Stack.Screen name="client/index" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
      
      {(isLoading || !navigationState?.key) && (
        <View style={StyleSheet.absoluteFill}>
           <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#000' }}>
             <ActivityIndicator size="large" color="#B8860B" />
           </View>
        </View>
      )}
    </View>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <InitialLayout />
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  );
}
