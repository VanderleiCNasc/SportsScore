import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { GlassCard } from '../../components/GlassCard';
import { Colors } from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';

export default function GroupsScreen() {
  const [newGroup, setNewGroup] = useState('');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.pageTitle}>Meus Grupos</Text>
      
      <GlassCard intensity={20} style={{marginBottom: 20}}>
        <Text style={styles.label}>Criar novo grupo:</Text>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <TextInput 
            style={styles.input} 
            placeholderTextColor="#999" 
            placeholder="Nome da Turma" 
            value={newGroup} 
            onChangeText={setNewGroup} 
          />
          <TouchableOpacity style={styles.addBtn}>
             <Ionicons name="add" size={24} color={Colors.background} />
          </TouchableOpacity>
        </View>
      </GlassCard>

      <GlassCard intensity={40} style={styles.groupCard}>
        <View style={styles.groupHeader}>
          <Text style={styles.groupTitle}>Turma do Final de Semana</Text>
          <Text style={styles.sportBadge}>Futevôlei</Text>
        </View>
        <Text style={styles.membersInfo}>12 Membros Participantes</Text>
      </GlassCard>

      <GlassCard intensity={40} style={styles.groupCard}>
        <View style={styles.groupHeader}>
          <Text style={styles.groupTitle}>Liga AreiaScore</Text>
          <Text style={styles.sportBadge}>Beach Tennis</Text>
        </View>
        <Text style={styles.membersInfo}>25 Membros Participantes</Text>
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 20, paddingTop: 60 },
  pageTitle: { fontSize: 28, fontWeight: 'bold', color: Colors.primary, marginBottom: 20 },
  label: { color: Colors.textSecondary, marginBottom: 10 },
  input: {
    flex: 1, backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1, borderColor: Colors.glassBorder,
    borderRadius: 10, color: '#fff', padding: 15, marginRight: 10
  },
  addBtn: {
    backgroundColor: Colors.primary, padding: 15, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center'
  },
  groupCard: { padding: 15, marginBottom: 15 },
  groupHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  groupTitle: { fontSize: 18, fontWeight: 'bold', color: Colors.textMain, flex: 1 },
  sportBadge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 15, color: '#fff', fontSize: 12, overflow: 'hidden' },
  membersInfo: { color: Colors.textSecondary, fontSize: 14 }
});
