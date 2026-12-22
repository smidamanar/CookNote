import { Pressable, View } from 'react-native';
import { AppText } from '@/components/atoms';
type Props = { value: number; onChange?: (value: number) => void };
export function RatingStars({ value, onChange }: Props) {
  return (
    <View style={{ flexDirection: 'row' }}>
      {[1, 2, 3, 4, 5].map(star => (
        <Pressable
          key={star}
          hitSlop={6}
          disabled={onChange === undefined}
          onPress={() => onChange?.(star)}
        >
          <AppText
            variant={onChange === undefined ? 'body' : 'hero'}
            color="accent"
          >
            {star <= value ? '★' : '☆'}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}
