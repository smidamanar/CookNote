import { Text, type TextProps } from 'react-native';
import { typography, type ColorName, type TextVariant } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
type Props = TextProps & { variant?: TextVariant; color?: ColorName };
export function AppText({
  variant = 'body',
  color = 'text',
  style,
  ...rest
}: Props) {
  const { colors } = useTheme();
  return (
    <Text
      style={[typography[variant], { color: colors[color] }, style]}
      {...rest}
    />
  );
}
