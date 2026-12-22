import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Card, RecipeImage } from '@/components/atoms';
import { difficultyLabel, spacing } from '@/theme';
import type { Recipe } from '@/types';
type Props = { recipe: Recipe; onPress: (id: Recipe['id']) => void };
export function RecipeCard({ recipe, onPress }: Props) {
  return (
    <Pressable onPress={() => onPress(recipe.id)}>
      <Card style={styles.card}>
        <RecipeImage image={recipe.image} category={recipe.category} height={84} width={84} />
        <View style={styles.info}>
          <AppText variant="title" numberOfLines={2}>{recipe.title}</AppText>
          <AppText variant="caption" color="muted">
            ⏱ {recipe.durationMin} min  •  {difficultyLabel[recipe.difficulty]}
          </AppText>
        </View>
      </Card>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  info: { flex: 1, gap: spacing.xs },
});