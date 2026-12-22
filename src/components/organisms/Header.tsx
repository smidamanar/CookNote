import { Pressable, StyleSheet, View } from 'react-native';
import type { ReactNode } from 'react';
import { AppText } from '@/components/atoms';
import { spacing } from '@/theme';
type Props = {
  title: string;
  onBack?: (() => void) | undefined;
  right?: ReactNode;
};
export function Header({ title, onBack, right }: Props) {
  return (
    <View style={styles.header}>
      {onBack !== undefined && (
        <Pressable accessibilityLabel="Retour" hitSlop={12} onPress={onBack}>
          <AppText variant="hero" color="primary">
            ‹
          </AppText>
        </Pressable>
      )}

      <AppText variant="hero" numberOfLines={1} style={styles.title}>
        {title}
      </AppText>
      {right}
    </View>
  );
}
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  title: { flex: 1 },
});
