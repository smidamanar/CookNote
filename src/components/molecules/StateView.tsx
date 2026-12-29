
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AppIcon, AppText, Button } from '@/components/atoms';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { AppIconName } from '@/components/atoms/AppIcon';

type Props =
  | { kind: 'loading' }
  | { kind: 'empty'; icon?: AppIconName; message: string }
  | { kind: 'error'; message: string; onRetry: () => void };

export function StateView(props: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.box}>
      {props.kind === 'loading' && (
        <ActivityIndicator size="large" color={colors.primary} />
      )}

      {props.kind === 'empty' && (
        <AppIcon
          name={props.icon ?? 'book'}
          size={48}
          color={colors.muted}
        />
      )}

      {props.kind === 'error' && (
        <AppIcon name="alert" size={48} color={colors.danger} />
      )}

      {props.kind !== 'loading' && (
        <AppText color="muted" style={styles.text}>
          {props.message}
        </AppText>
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
  text: {
    textAlign: 'center',
  },
});
