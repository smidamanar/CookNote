
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { AppIcon, type AppIconName } from '@/components/atoms/AppIcon';
import { radius, spacing, type ColorName } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import { AppText } from './AppText';

type Variant = 'primary' | 'secondary' | 'danger';

type Props = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  icon?: AppIconName;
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
  style,
  icon,
}: Props) {
  const { colors } = useTheme();
  const iconColor = colors[foreground[variant]];

  return (
    <Pressable
      accessibilityRole="button"
      disabled={loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: colors[background[variant]],
          borderColor:
            variant === 'secondary' ? colors.primary : 'transparent',
          opacity: pressed || loading ? 0.75 : 1,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <View style={styles.content}>
          {icon && (
            <AppIcon name={icon} size={18} color={iconColor} />
          )}
          <AppText variant="title" color={foreground[variant]}>
            {label}
          </AppText>
        </View>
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
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
});
