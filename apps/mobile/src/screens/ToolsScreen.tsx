import { Text, View, StyleSheet } from 'react-native';
import { ScreenContainer } from '../components/ScreenContainer';
import { tokens } from '../theme/tokens';

const tools = [
  'Neurodivergent support suite',
  'AI text simplification and translation',
  'Sensory overwhelm mode',
  'Meditation and breathwork lab',
  'Crisis grounding'
];

export function ToolsScreen() {
  return (
    <ScreenContainer>
      <View style={styles.card}>
        <Text style={styles.title}>Core Tools</Text>
        {tools.map((item) => (
          <Text style={styles.item} key={item}>• {item}</Text>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: tokens.colors.panel, borderRadius: 14, padding: 14 },
  title: { color: tokens.colors.accent, fontSize: 22, fontWeight: '700' },
  item: { color: tokens.colors.text, marginTop: 8 }
});
