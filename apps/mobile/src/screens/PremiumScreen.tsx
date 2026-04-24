import { Text, View, StyleSheet, Pressable } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { tokens } from '../theme/tokens';

export function PremiumScreen() {
  return (
    <ScreenContainer>
      <View style={styles.card}>
        <Text style={styles.title}>Premium (Optional)</Text>
        <Text style={styles.body}>Advanced AI insights and expanded content. Free support features remain unrestricted.</Text>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Start Subscription</Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: tokens.colors.panel, borderRadius: 14, padding: 14 },
  title: { color: tokens.colors.accent, fontSize: 22, fontWeight: '700' },
  body: { color: tokens.colors.text, marginTop: 8 },
  button: { marginTop: 12, backgroundColor: tokens.colors.accent, borderRadius: 10, padding: 10 },
  buttonText: { color: '#000', fontWeight: '700', textAlign: 'center' }
});
