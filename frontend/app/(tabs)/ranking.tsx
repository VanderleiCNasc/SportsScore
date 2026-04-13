import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { GlassCard } from '../../components/GlassCard';
import { Colors } from '../../constants/Colors';
import React from 'react';

export default function RankingScreen() {
  // Simulando requisição: GET /api/matches/ranking/{groupId}
  const ranking = [
    { pos: 1, name: 'Vanderlei', points: 150, wins: 50, balance: 42 },
    { pos: 2, name: 'Lucas', points: 120, wins: 40, balance: 10 },
    { pos: 3, name: 'Maria', points: 90, wins: 30, balance: -5 },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      <Text style={styles.pageTitle}>Ranking Geral</Text>
      <Text style={styles.subtitle}>Turma do Final de Semana (Futevôlei)</Text>
      
      <GlassCard intensity={30} style={styles.card}>
        <View style={styles.tableHeader}>
          <Text style={[styles.headerCell, {flex: 0.5}]}>Pos</Text>
          <Text style={[styles.headerCell, {flex: 2}]}>Jogador</Text>
          <Text style={[styles.headerCell, {flex: 1, textAlign: 'center'}]}>Vitórias</Text>
          <Text style={[styles.headerCell, {flex: 1, textAlign: 'center'}]}>Saldo</Text>
          <Text style={[styles.headerCell, {flex: 1, textAlign: 'right'}]}>Pontos</Text>
        </View>

        {ranking.map((row) => (
          <View key={row.pos} style={styles.tableRow}>
            <Text style={[styles.cell, {flex: 0.5, fontWeight: 'bold', color: row.pos === 1 ? Colors.primary : Colors.textSecondary}]}>
              #{row.pos}
            </Text>
            <Text style={[styles.cell, {flex: 2, color: Colors.textMain}]}>{row.name}</Text>
            <Text style={[styles.cell, {flex: 1, textAlign: 'center'}]}>{row.wins}</Text>
            <Text style={[styles.cell, {flex: 1, textAlign: 'center', color: row.balance > 0 ? Colors.success : Colors.textSecondary}]}>
              {row.balance > 0 ? `+${row.balance}` : row.balance}
            </Text>
            <Text style={[styles.cell, {flex: 1, textAlign: 'right', fontWeight: 'bold', color: Colors.primary}]}>{row.points}</Text>
          </View>
        ))}
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 20, paddingTop: 60 },
  pageTitle: { fontSize: 28, fontWeight: 'bold', color: Colors.primary },
  subtitle: { color: Colors.textSecondary, marginBottom: 20, fontSize: 16 },
  card: { padding: 15 },
  tableHeader: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: Colors.glassBorder, paddingBottom: 10, marginBottom: 10 },
  headerCell: { color: Colors.textSecondary, fontWeight: 'bold', fontSize: 12 },
  tableRow: { flexDirection: 'row', paddingVertical: 10, alignItems: 'center' },
  cell: { color: Colors.textSecondary, fontSize: 14 }
});
