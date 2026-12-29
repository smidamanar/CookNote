
import { Pressable, StyleSheet, View } from 'react-native';
import { AppIcon, type AppIconName } from '@/components/atoms/AppIcon';
import { radius, spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: AppIconName;
};

export function Chip({
  label,
  active = false,
  onPress,
  icon,
}: Props) {
  const { colors } = useTheme();
  const foreground = active ? colors.onPrimary : colors.text;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      style={[
        styles.chip,
        {
          backgroundColor: active ? colors.primary : colors.card,
          borderColor: active ? colors.primary : colors.border,
        },
      ]}
    >
      <View style={styles.content}>
        {icon && (
          <AppIcon name={icon} size={16} color={foreground} />
        )}
        <AppText
          variant="caption"
          color={active ? 'onPrimary' : 'text'}
        >
          {label}
        </AppText>
      </View>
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
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
