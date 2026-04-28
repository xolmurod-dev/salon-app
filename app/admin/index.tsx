import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList, Alert } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { Users, MapPin, BarChart3, Plus, Trash2, LogOut } from 'lucide-react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from 'react-native';

export default function AdminDashboard() {
  const { logout, user } = useAuth();
  const colorScheme = useColorScheme();
  const theme = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [workers, setWorkers] = useState([
    { id: '1', name: 'Ali', login: 'ali123', password: '123' },
    { id: '2', name: 'Vali', login: 'vali456', password: '456' },
  ]);
  const [locations, setLocations] = useState([
    { id: '1', address: 'Toshkent, Chilonzor 5-mavze' },
  ]);
  const [newWorkerName, setNewWorkerName] = useState('');
  const [newWorkerLogin, setNewWorkerLogin] = useState('');
  const [newWorkerPass, setNewWorkerPass] = useState('');
  const [newLocAddress, setNewLocAddress] = useState('');

  const addWorker = () => {
    if (!newWorkerName || !newWorkerLogin || !newWorkerPass) return;
    const newWorker = { 
      id: Date.now().toString(), 
      name: newWorkerName, 
      login: newWorkerLogin, 
      password: newWorkerPass 
    };
    setWorkers([...workers, newWorker]);
    setNewWorkerName('');
    setNewWorkerLogin('');
    setNewWorkerPass('');
    Alert.alert('Muvaffaqiyat', "Yangi ishchi qo'shildi");
  };

  const deleteWorker = (id: string) => {
    setWorkers(workers.filter(w => w.id !== id));
  };

  const addLocation = () => {
    if (!newLocAddress) return;
    setLocations([...locations, { id: Date.now().toString(), address: newLocAddress }]);
    setNewLocAddress('');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <View>
          <Text style={[styles.welcome, { color: theme.text }]}>Salom, Admin</Text>
          <Text style={{ color: theme.icon }}>Boshqaruv paneli</Text>
        </View>
        <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
          <LogOut size={20} color="#ff4444" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Stats Section */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: '#B8860B' }]}>
            <Users size={24} color="#fff" />
            <Text style={styles.statNumber}>{workers.length}</Text>
            <Text style={styles.statLabel}>Ishchilar</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#4CAF50' }]}>
            <BarChart3 size={24} color="#fff" />
            <Text style={styles.statNumber}>124</Text>
            <Text style={styles.statLabel}>Mijozlar</Text>
          </View>
        </View>

        {/* Worker Management */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Users size={20} color={theme.text} />
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Ishchilarni boshqarish</Text>
          </View>
          
          <View style={styles.addForm}>
            <TextInput 
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]} 
              placeholder="Ism" placeholderTextColor={theme.icon}
              value={newWorkerName} onChangeText={setNewWorkerName}
            />
            <TextInput 
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]} 
              placeholder="Login yaratish" placeholderTextColor={theme.icon}
              value={newWorkerLogin} onChangeText={setNewWorkerLogin}
            />
            <TextInput 
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]} 
              placeholder="Parol yaratish" placeholderTextColor={theme.icon}
              value={newWorkerPass} onChangeText={setNewWorkerPass}
            />
            <TouchableOpacity style={styles.addBtn} onPress={addWorker}>
              <Plus size={20} color="#fff" />
              <Text style={styles.addBtnText}>Ishchi qo'shish</Text>
            </TouchableOpacity>
          </View>

          {workers.map(item => (
            <View key={item.id} style={[styles.itemCard, { backgroundColor: 'rgba(150, 150, 150, 0.1)' }]}>
              <View>
                <Text style={[styles.itemName, { color: theme.text }]}>{item.name}</Text>
                <Text style={{ color: theme.icon }}>Login: {item.login}</Text>
              </View>
              <TouchableOpacity onPress={() => deleteWorker(item.id)}>
                <Trash2 size={20} color="#ff4444" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Location Management */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MapPin size={20} color={theme.text} />
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Lokatsiyalarni boshqarish</Text>
          </View>
          <View style={styles.addForm}>
            <TextInput 
              style={[styles.input, { color: theme.text, borderColor: theme.icon }]} 
              placeholder="Yangi manzil" placeholderTextColor={theme.icon}
              value={newLocAddress} onChangeText={setNewLocAddress}
            />
            <TouchableOpacity style={[styles.addBtn, { backgroundColor: '#444' }]} onPress={addLocation}>
              <Plus size={20} color="#fff" />
              <Text style={styles.addBtnText}>Manzil qo'shish</Text>
            </TouchableOpacity>
          </View>
          {locations.map(item => (
            <View key={item.id} style={[styles.itemCard, { backgroundColor: 'rgba(150, 150, 150, 0.1)' }]}>
              <Text style={{ color: theme.text, flex: 1 }}>{item.address}</Text>
              <TouchableOpacity onPress={() => setLocations(locations.filter(l => l.id !== item.id))}>
                <Trash2 size={20} color="#ff4444" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    marginBottom: 20 
  },
  welcome: { fontSize: 22, fontWeight: 'bold' },
  logoutBtn: { padding: 10 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  statsContainer: { flexDirection: 'row', gap: 15, marginBottom: 25 },
  statCard: { flex: 1, padding: 20, borderRadius: 15, alignItems: 'center' },
  statNumber: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginVertical: 5 },
  statLabel: { color: '#fff', fontSize: 12, opacity: 0.9 },
  section: { marginBottom: 30 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold' },
  addForm: { marginBottom: 15 },
  input: { 
    height: 45, 
    borderWidth: 1, 
    borderRadius: 8, 
    paddingHorizontal: 12, 
    marginBottom: 10 
  },
  addBtn: { 
    flexDirection: 'row', 
    backgroundColor: '#B8860B', 
    height: 45, 
    borderRadius: 8, 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap: 8 
  },
  addBtnText: { color: '#fff', fontWeight: 'bold' },
  itemCard: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 10 
  },
  itemName: { fontWeight: 'bold', fontSize: 16 }
});
