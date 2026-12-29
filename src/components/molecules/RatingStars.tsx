
import { Pressable, StyleSheet, View } from 'react-native';
import { Star } from 'lucide-react-native';

import { useTheme } from '@/theme/ThemeContext';

type Props = {
  value: number;
  onChange?: (value: number) => void;
};

export function RatingStars({ value, onChange }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map(star => {
        const selected = star <= value;

        return (
          <Pressable
            key={star}
            hitSlop={6}
            disabled={onChange === undefined}
            onPress={() => onChange?.(star)}
            accessibilityRole="button"
            accessibilityLabel={`${star} étoile${star > 1 ? 's' : ''}`}
            accessibilityState={{ selected }}
          >
            <Star
              size={onChange === undefined ? 20 : 26}
              color={selected ? '#F5A623' : colors.muted}
              fill={selected ? '#F5A623' : 'transparent'}
              strokeWidth={2}
            />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
