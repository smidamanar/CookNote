import { ActivityIndicator, Pressable, StyleSheet } from 'react-native';
import { radius, spacing, type ColorName } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';
type Variant = 'primary' | 'secondary' | 'danger';
type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
};
const background: Record<Variant, ColorName> = {
  primary: 'primary',
  secondary: 'card',
  danger: 'danger',
};
const foreground: Record<Variant, ColorName> = {
  primary: 'onPrimary',
  secondary: 'primary',
  danger: 'onPrimary',
};
export function Button({
  label,
  onPress,
  variant = 'primary',
  loading = false,
}: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: colors[background[variant]],
          borderColor: variant === 'secondary' ? colors.primary : 'transparent',
          opacity: pressed || loading ? 0.75 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors[foreground[variant]]} />
      ) : (
        <AppText variant="title" color={foreground[variant]}>
          {label}
        </AppText>
      )}
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: {
    padding: spacing.md,
    borderRadius: radius.full,
    borderWidth: 2,
    alignItems: 'center',
  },
});
