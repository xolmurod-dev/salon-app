import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { MapPin, Star, Clock, LogOut } from 'lucide-react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from 'react-native';
import AppHeader from '@/components/AppHeader';

export default function ClientPanel() {
  const { logout, user } = useAuth();
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [barbers, setBarbers] = useState([
    { id: '1', name: 'Ali Master', bio: 'Top barber, 10 yil tajriba', rating: 4.9 },
    { id: '2', name: 'Vali Barber', bio: 'Modda uslublari ustasi', rating: 4.7 },
    { id: '3', name: 'Jasur Stilist', bio: 'Soqol va soch san\'atkori', rating: 4.8 },
  ]);

  const renderBarber = ({ item }: { item: any }) => (
    <TouchableOpacity style={[styles.barberCard, { backgroundColor: 'rgba(150, 150, 150, 0.1)' }]}>
      <Image
        source={require('@/assets/barber.png')}
        style={styles.barberImg}
      />
      <View style={styles.barberInfo}>
        <Text style={[styles.barberName, { color: theme.text }]}>{item.name}</Text>
        <Text style={{ color: theme.icon, fontSize: 12 }}>{item.bio}</Text>
        <View style={styles.ratingRow}>
          <Star size={14} color="#FFD700" fill="#FFD700" />
          <Text style={{ color: theme.text, marginLeft: 5, fontSize: 12 }}>{item.rating}</Text>
          <Clock size={14} color={theme.icon} style={{ marginLeft: 10 }} />
          <Text style={{ color: theme.icon, marginLeft: 5, fontSize: 12 }}>09:00 - 20:00</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.viewBtn}>
        <Text style={styles.viewBtnText}>Profil</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <AppHeader />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcome, { color: theme.text }]}>Xush kelibsiz, {user?.name}!</Text>
          <TouchableOpacity onPress={logout}>
            <LogOut size={20} color={theme.icon} />
          </TouchableOpacity>
        </View>

        <View style={styles.locationBanner}>
          <MapPin size={20} color="#B8860B" />
          <Text style={{ color: theme.text, marginLeft: 10 }}>Toshkent, Chilonzor 5-mavze</Text>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>Sartaroshlarimiz</Text>

        <FlatList
          data={barbers}
          renderItem={renderBarber}
          keyExtractor={item => item.id}
          scrollEnabled={false}
        />

        <View style={styles.promoContainer}>
          <Text style={styles.promoTitle}>Maxsus taklif!</Text>
          <Text style={styles.promoText}>Birinchi tashrif uchun 20% chegirma oling.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  welcomeSection: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  welcome: { fontSize: 24, fontWeight: 'bold' },
  locationBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(184, 134, 11, 0.1)', padding: 15, borderRadius: 12, marginBottom: 25 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  barberCard: { flexDirection: 'row', alignItems: 'center', padding: 15, borderRadius: 15, marginBottom: 15 },
  barberImg: { width: 60, height: 60, borderRadius: 30 },
  barberInfo: { flex: 1, marginLeft: 15 },
  barberName: { fontSize: 16, fontWeight: 'bold', marginBottom: 3 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  viewBtn: { backgroundColor: '#B8860B', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8 },
  viewBtnText: { color: '#fff', fontSize: 12, fontWeight: 'bold' },
  promoContainer: { backgroundColor: '#444', padding: 20, borderRadius: 15, marginTop: 20, alignItems: 'center' },
  promoTitle: { color: '#B8860B', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  promoText: { color: '#fff', opacity: 0.8, textAlign: 'center' }
});
