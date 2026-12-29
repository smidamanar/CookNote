
import { Pressable, StyleSheet, View } from 'react-native';
import { Clock } from 'lucide-react-native';
import { AppText, Card, RecipeImage } from '@/components/atoms';
import { difficultyLabel, spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
import type { Recipe } from '@/types';

type Props = {
  recipe: Recipe;
  onPress: (id: Recipe['id']) => void;
};

export function RecipeCard({ recipe, onPress }: Props) {
  const { colors } = useTheme();

  return (
    <Pressable onPress={() => onPress(recipe.id)}>
      <Card style={styles.card}>
        <RecipeImage
          image={recipe.image}
          category={recipe.category}
          height={84}
          width={84}
        />

        <View style={styles.info}>
          <AppText variant="title" numberOfLines={2}>
            {recipe.title}
          </AppText>

          <View style={styles.metadata}>
            <Clock size={15} color={colors.muted} strokeWidth={2} />

            <AppText variant="caption" color="muted">
              {recipe.durationMin} min
            </AppText>

            <AppText variant="caption" color="muted">
              •
            </AppText>

            <AppText variant="caption" color="muted">
              {difficultyLabel[recipe.difficulty]}
            </AppText>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  metadata: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
});
