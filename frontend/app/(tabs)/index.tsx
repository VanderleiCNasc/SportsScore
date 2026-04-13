import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Share } from 'react-native';
import { GlassCard } from '../../components/GlassCard';
import { Colors } from '../../constants/Colors';
import { LinearGradient } from 'expo-linear-gradient'; // Optional: We will install expo-linear-gradient
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen() {
  const handleShare = async () => {
    try {
      await Share.share({
        message: '🏆 AreiaScore: Ganhei na Turma do Final de Semana! 6x4! Venha ver o ranking geral no App!',
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        
        <View style={styles.header}>
          <Text style={styles.title}>AreiaScore</Text>
          <Text style={styles.subtitle}>Olá, Vanderlei</Text>
        </View>

        <GlassCard intensity={40} style={styles.heroCard}>
          <Ionicons name="trophy" size={40} color={Colors.primary} />
          <View style={{ marginLeft: 15 }}>
            <Text style={styles.heroTitle}>Turma do Final de Semana</Text>
            <Text style={styles.heroSubtitle}>Você está em 1º Lugar! 🏆</Text>
          </View>
        </GlassCard>

        <Text style={styles.sectionTitle}>Últimas Partidas</Text>

        <GlassCard intensity={20}>
          <View style={styles.matchRow}>
            <View style={styles.teamInfo}>
              <Text style={styles.playerName}>Vanderlei</Text>
              <Text style={styles.playerName}>Lucas</Text>
            </View>
            <View style={styles.scoreContainer}>
              <Text style={[styles.scoreText, styles.scoreWin]}>6</Text>
              <Text style={styles.scoreDivider}>x</Text>
              <Text style={styles.scoreText}>4</Text>
            </View>
            <View style={styles.teamInfo}>
              <Text style={styles.playerName}>Marcos</Text>
              <Text style={styles.playerName}>João</Text>
            </View>
          </View>
          <View style={styles.matchActions}>
            <Text style={styles.matchStatus}>Aprovado pelo Admin ✅</Text>
            <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
              <Ionicons name="share-social" size={18} color="#fff" />
              <Text style={styles.shareText}>Compartilhar</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.textMain,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginTop: 5,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 30,
    marginBottom: 30,
    backgroundColor: 'rgba(249, 168, 38, 0.1)', // Hint of primary color
    borderColor: 'rgba(249, 168, 38, 0.4)',
  },
  heroTitle: {
    color: Colors.textMain,
    fontSize: 18,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    color: Colors.success,
    fontSize: 14,
    marginTop: 4,
  },
  sectionTitle: {
    color: Colors.textSecondary,
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
  },
  matchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teamInfo: {
    flex: 1,
    alignItems: 'center',
  },
  playerName: {
    color: Colors.textMain,
    fontSize: 14,
    marginVertical: 2,
  },
  scoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  scoreText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: Colors.textSecondary,
  },
  scoreWin: {
    color: Colors.success,
  },
  scoreDivider: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginHorizontal: 8,
  },
  matchStatus: {
    textAlign: 'center',
    color: Colors.success,
    fontSize: 12,
  },
  matchActions: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.glassBorder,
    paddingTop: 15,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  shareText: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 12,
  }
});
