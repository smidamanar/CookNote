import { Pressable, StyleSheet } from 'react-native';
import { radius, spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';
type Props = { label: string; active?: boolean; onPress?: () => void };
export function Chip({ label, active = false, onPress }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: active ? colors.primary : colors.card,
          borderColor: active ? colors.primary : colors.border,
        },
      ]}
    >
      <AppText variant="caption" color={active ? 'onPrimary' : 'text'}>
        {label}
      </AppText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  chip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1.5,
  },
});
