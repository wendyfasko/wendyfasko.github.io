import { Text, View, StyleSheet } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { tokens } from '../theme/tokens';

export function HomeScreen() {
  return (
    <ScreenContainer>
      <View style={styles.card}>
        <Text style={styles.title}>OrbitalKora</Text>
        <Text style={styles.body}>Inclusive neuro-wellness, free-first access, and ethical AI support for every nervous system.</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.subtitle}>Always Free</Text>
        <Text style={styles.body}>Core accessibility, crisis support, mental health, and women’s health remain free forever.</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: tokens.colors.panel, borderRadius: 14, padding: 14 },
  title: { color: tokens.colors.accent, fontSize: 28, fontWeight: '700' },
  subtitle: { color: tokens.colors.accent, fontSize: 18, fontWeight: '600' },
  body: { color: tokens.colors.text, marginTop: 8, lineHeight: 20 }
});
