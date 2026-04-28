import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, TextInput, Alert, Modal } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { Camera, Video, Edit2, Check, X, MessageSquare, LogOut } from 'lucide-react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from 'react-native';

export default function WorkerPanel() {
  const { user, logout } = useAuth();
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || 'Sartarosh Ismi');
  const [bio, setBio] = useState('Professional sartarosh, 5 yillik tajriba');
  const [viewMode, setViewMode] = useState<'video' | 'photo'>('photo');

  // Booking modal state (simulation for the "Joy bron qilish" requirement)
  const [showBooking, setShowBooking] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const services = [
    { id: '1', name: 'Soch kesish', price: '50,000' },
    { id: '2', name: 'Soqol tartiblash', price: '30,000' },
    { id: '3', name: 'Toliq xizmat', price: '70,000' },
  ];

  const handleBooking = () => {
    if (!customerName || !customerPhone || !selectedService || !selectedTime) {
      Alert.alert('Xato', "Barcha maydonlarni to'ldiring");
      return;
    }
    Alert.alert('Tasdiqlandi', "Bron so'rovi yuborildi. Chatni tekshiring.");
    setShowBooking(false);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={logout}>
            <LogOut size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Ishchi Profili</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={require('@/assets/barber.png')}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            {isEditing ? (
              <TextInput
                style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                value={name} onChangeText={setName}
              />
            ) : (
              <Text style={[styles.name, { color: theme.text }]}>{name}</Text>
            )}

            {isEditing ? (
              <TextInput
                style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                value={bio} onChangeText={setBio} multiline
              />
            ) : (
              <Text style={{ color: theme.icon }}>{bio}</Text>
            )}

            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => setIsEditing(!isEditing)}
            >
              {isEditing ? <Check size={18} color="#4CAF50" /> : <Edit2 size={18} color="#B8860B" />}
              <Text style={[styles.editBtnText, { color: isEditing ? '#4CAF50' : '#B8860B' }]}>
                {isEditing ? 'Saqlash' : 'Tahrirlash'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Booking Button */}
        <TouchableOpacity
          style={styles.bookingBtn}
          onPress={() => setShowBooking(true)}
        >
          <Text style={styles.bookingBtnText}>Joy bron qilish</Text>
        </TouchableOpacity>

        {/* Media Tabs */}
        <View style={styles.mediaTabs}>
          <TouchableOpacity
            style={[styles.tab, viewMode === 'video' && styles.activeTab]}
            onPress={() => setViewMode('video')}
          >
            <Video size={20} color={viewMode === 'video' ? '#fff' : theme.icon} />
            <Text style={[styles.tabLabel, { color: viewMode === 'video' ? '#fff' : theme.icon }]}>Video</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, viewMode === 'photo' && styles.activeTab]}
            onPress={() => setViewMode('photo')}
          >
            <Camera size={20} color={viewMode === 'photo' ? '#fff' : theme.icon} />
            <Text style={[styles.tabLabel, { color: viewMode === 'photo' ? '#fff' : theme.icon }]}>Rasm</Text>
          </TouchableOpacity>
        </View>

        {/* Media Placeholder */}
        <View style={styles.gallery}>
          <Text style={{ color: theme.icon, textAlign: 'center', marginTop: 20 }}>
            {viewMode === 'video' ? 'Hozircha videolar yo\'q' : 'Hozircha rasmlar yo\'q'}
          </Text>
          <TouchableOpacity style={[styles.addMediaBtn, { borderColor: theme.icon }]}>
            <Text style={{ color: theme.icon }}>+ {viewMode === 'video' ? 'Video' : 'Rasm'} qo'shish</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Booking Modal */}
      <Modal visible={showBooking} animationType="slide">
        <View style={[styles.modalContainer, { backgroundColor: theme.background }]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Navbatga yozilish</Text>
            <TouchableOpacity onPress={() => setShowBooking(false)}>
              <X size={24} color={theme.text} />
            </TouchableOpacity>
          </View>

          <ScrollView style={{ padding: 20 }}>
            <Text style={[styles.label, { color: theme.text }]}>Mijoz ism familiyasi</Text>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
              placeholder="F.I.SH" placeholderTextColor={theme.icon}
              value={customerName} onChangeText={setCustomerName}
            />

            <Text style={[styles.label, { color: theme.text }]}>Telefon raqami</Text>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
              placeholder="+998" placeholderTextColor={theme.icon}
              keyboardType="phone-pad"
              value={customerPhone} onChangeText={setCustomerPhone}
            />

            <Text style={[styles.label, { color: theme.text }]}>Xizmat turi</Text>
            <View style={styles.servicesGrid}>
              {services.map(s => (
                <TouchableOpacity
                  key={s.id}
                  style={[styles.serviceCard, selectedService === s.id && styles.selectedService, { borderColor: theme.icon }]}
                  onPress={() => setSelectedService(s.id)}
                >
                  <Text style={[styles.serviceName, { color: selectedService === s.id ? '#fff' : theme.text }]}>{s.name}</Text>
                  <Text style={{ color: selectedService === s.id ? '#fff' : theme.icon }}>{s.price} so'm</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, { color: theme.text }]}>Sana va Vaqt</Text>
            <TextInput
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
              placeholder="09:00, 10:00, ..." placeholderTextColor={theme.icon}
              value={selectedTime} onChangeText={setSelectedTime}
            />

            <TouchableOpacity style={styles.confirmBtn} onPress={handleBooking}>
              <Text style={styles.confirmBtnText}>Tasdiqlash</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  scrollContent: { paddingBottom: 40 },
  profileSection: { flexDirection: 'row', padding: 20, gap: 15 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  profileInfo: { flex: 1, justifyContent: 'center' },
  name: { fontSize: 22, fontWeight: 'bold', marginBottom: 5 },
  editBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  editBtnText: { marginLeft: 5, fontWeight: '600' },
  input: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 10 },
  bookingBtn: { backgroundColor: '#B8860B', margin: 20, height: 55, borderRadius: 12, justifyContent: 'center', alignItems: 'center', elevation: 3 },
  bookingBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  mediaTabs: { flexDirection: 'row', marginHorizontal: 20, gap: 10, marginBottom: 15 },
  tab: { flex: 1, flexDirection: 'row', height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: 'rgba(150, 150, 150, 0.1)' },
  activeTab: { backgroundColor: '#444' },
  tabLabel: { fontWeight: 'bold' },
  gallery: { padding: 20 },
  addMediaBtn: { borderStyle: 'dashed', borderWidth: 1, borderRadius: 10, padding: 20, alignItems: 'center', marginTop: 20 },
  modalContainer: { flex: 1, paddingTop: 50 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: 'bold' },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 10, marginTop: 15 },
  servicesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  serviceCard: { width: '47%', borderWidth: 1, borderRadius: 10, padding: 15 },
  selectedService: { backgroundColor: '#B8860B', borderColor: '#B8860B' },
  serviceName: { fontWeight: 'bold', marginBottom: 5 },
  confirmBtn: { backgroundColor: '#B8860B', height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginTop: 30, marginBottom: 50 },
  confirmBtnText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
