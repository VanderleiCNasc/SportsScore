import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { GlassCard } from '../../components/GlassCard';
import { Colors } from '../../constants/Colors';
import React, { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function NewMatchScreen() {
  const [teamA, setTeamA] = useState('');
  const [teamB, setTeamB] = useState('');
  const [scoreA, setScoreA] = useState('');
  const [scoreB, setScoreB] = useState('');

  const submitMatch = () => {
    // Integração com API (POST /api/matches) entrará aqui
    alert('Placar enviado com sucesso para aprovação!');
    setScoreA(''); setScoreB('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.pageTitle}>Registrar Partida</Text>
      
      <GlassCard intensity={30} style={styles.card}>
        <Text style={styles.label}>Dupla / Time A (Deixe os nomes separados por vírgula):</Text>
        <TextInput 
          style={styles.input} 
          placeholderTextColor="#999" 
          placeholder="Ex: João, Maria" 
          value={teamA} 
          onChangeText={setTeamA} 
        />
        
        <Text style={styles.label}>Pontos Time A:</Text>
        <TextInput 
          style={styles.inputSquare} 
          keyboardType="numeric" 
          value={scoreA} 
          onChangeText={setScoreA} 
        />

        <View style={styles.divider} />

        <Text style={styles.label}>Dupla / Time B:</Text>
        <TextInput 
          style={styles.input} 
          placeholderTextColor="#999" 
          placeholder="Ex: Carlos, Ana" 
          value={teamB} 
          onChangeText={setTeamB} 
        />
        
        <Text style={styles.label}>Pontos Time B:</Text>
        <TextInput 
          style={styles.inputSquare} 
          keyboardType="numeric" 
          value={scoreB} 
          onChangeText={setScoreB} 
        />

        <TouchableOpacity style={styles.submitBtn} onPress={submitMatch}>
          <Text style={styles.submitText}>Enviar para Aprovação</Text>
          <Ionicons name="checkmark-circle-outline" size={20} color="#fff" style={{marginLeft: 5}}/>
        </TouchableOpacity>
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 20, paddingTop: 60 },
  pageTitle: { fontSize: 28, fontWeight: 'bold', color: Colors.primary, marginBottom: 20 },
  card: { padding: 10 },
  label: { color: Colors.textSecondary, fontSize: 14, marginBottom: 5, marginTop: 10 },
  input: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1, borderColor: Colors.glassBorder,
    borderRadius: 10, color: '#fff', padding: 15, marginBottom: 10
  },
  inputSquare: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1, borderColor: Colors.glassBorder,
    borderRadius: 10, color: '#fff', padding: 15, width: 80, fontSize: 20, textAlign: 'center'
  },
  divider: { height: 1, backgroundColor: Colors.glassBorder, marginVertical: 20 },
  submitBtn: {
    backgroundColor: Colors.primary, padding: 15, borderRadius: 10,
    marginTop: 30, flexDirection: 'row', justifyContent: 'center', alignItems: 'center'
  },
  submitText: { color: Colors.background, fontWeight: 'bold', fontSize: 16 }
});
