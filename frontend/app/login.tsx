import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { GlassCard } from '../components/GlassCard';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function LoginScreen() {
  const router = useRouter();

  const handleLogin = () => {
    // Simulated auth flow
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.container}>
      <GlassCard intensity={30} style={styles.loginCard}>
        <Text style={styles.title}>AreiaScore</Text>
        <Text style={styles.subtitle}>Sua comunidade Multi-Esportes</Text>
        
        <TouchableOpacity style={styles.googleButton} onPress={handleLogin}>
          <Ionicons name="logo-google" size={24} color="#FFF" style={{ marginRight: 10 }} />
          <Text style={styles.buttonText}>Entrar com Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.facebookButton} onPress={handleLogin}>
          <Ionicons name="logo-facebook" size={24} color="#FFF" style={{ marginRight: 10 }} />
          <Text style={styles.buttonText}>Entrar com Facebook</Text>
        </TouchableOpacity>
      </GlassCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    padding: 20,
  },
  loginCard: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 40,
    textAlign: 'center'
  },
  googleButton: {
    flexDirection: 'row',
    backgroundColor: '#DB4437',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
    marginBottom: 15,
  },
  facebookButton: {
    flexDirection: 'row',
    backgroundColor: '#4267B2',
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  }
});
