import { StyleSheet, View, type ViewProps } from 'react-native';
import { radius, spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
export function Card({ style, ...rest }: ViewProps) {
  const { colors } = useTheme();
  return (
    <View
      style={[styles.card, { backgroundColor: colors.card }, style]}
      {...rest}
    />
  );
}
const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
    elevation: 3,
  },
});
