import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AppText, Button } from '@/components/atoms';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
type Props =
  | { kind: 'loading' }
  | { kind: 'empty'; emoji: string; message: string }
  | { kind: 'error'; message: string; onRetry: () => void };
export function StateView(props: Props) {
  const { colors } = useTheme();
  return (
    <View style={styles.box}>
      {props.kind === 'loading' && (
        <ActivityIndicator size="large" color={colors.primary} />
      )}
      {props.kind !== 'loading' && (
        <>
          <AppText variant="hero">
            {props.kind === 'empty' ? props.emoji : '😵'}
          </AppText>
          <AppText color="muted" style={styles.text}>
            {props.message}
          </AppText>
        </>
      )}
      {props.kind === 'error' && (
        <Button label="Réessayer" onPress={props.onRetry} />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.md,
  },
  text: { textAlign: 'center' },
});
