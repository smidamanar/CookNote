import { View, type TextInputProps } from 'react-native';
import { AppText, Input } from '@/components/atoms';
import { spacing } from '@/theme';
type Props = TextInputProps & { label: string; error?: string | undefined };
export function FormField({ label, error, ...rest }: Props) {
  return (
    <View style={{ gap: spacing.xs }}>
      <AppText variant="caption" color="muted">
        {label}
      </AppText>
      <Input accessibilityLabel={label} {...rest} />
      {error !== undefined && (
        <AppText variant="caption" color="danger">
          {error}
        </AppText>
      )}
    </View>
  );
}
