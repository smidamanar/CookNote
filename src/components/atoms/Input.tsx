import { StyleSheet, TextInput, type TextInputProps } from 'react-native';
import { radius, spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
export function Input({ style, ...rest }: TextInputProps) {
  const { colors } = useTheme();
  return (
    <TextInput
      placeholderTextColor={colors.muted}
      style={[
        styles.input,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          color: colors.text,
        },
        style,
      ]}
      {...rest}
    />
  );
}
const styles = StyleSheet.create({
  input: {
    borderWidth: 1.5,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: 16,
  },
});
