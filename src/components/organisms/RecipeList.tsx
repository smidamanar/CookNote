
import { FlatList, StyleSheet } from 'react-native';
import { RecipeCard, StateView } from '@/components/molecules';
import { spacing } from '@/theme';
import type { Recipe } from '@/types';

type Props = {
  recipes: readonly Recipe[];
  onSelect: (id: Recipe['id']) => void;
  emptyMessage: string;
};

export function RecipeList({ recipes, onSelect, emptyMessage }: Props) {
  return (
    <FlatList
      data={recipes}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <RecipeCard recipe={item} onPress={onSelect} />
      )}
      contentContainerStyle={styles.list}
      keyboardShouldPersistTaps="handled"
      ListEmptyComponent={
        <StateView
          kind="empty"
          icon="utensils"
          message={emptyMessage}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
});
