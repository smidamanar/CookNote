import { useCallback } from 'react';
import { StateView } from '@/components/molecules';
import { RecipeList } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import { useAsync } from '@/hooks/useAsync';
import type { DiscoverProps } from '@/navigation/types';
import { useRecipesStore } from '@/store/useRecipesStore';
import { categoryMeta } from '@/theme';
export function CategoryScreen({
  route,
  navigation,
}: DiscoverProps<'Category'>) {
  const { category } = route.params;
  const fetchByCategory = useRecipesStore(s => s.fetchByCategory);
  const load = useCallback(
    () => fetchByCategory(category),
    [fetchByCategory, category],
  );
  const { state, retry } = useAsync(load);
  const meta = categoryMeta[category];
  return (
    <AppLayout
      title={`${meta.emoji} ${meta.label}`}
      onBack={() => navigation.goBack()}
      scrollable={false}
    >
      {state.status === 'loading' && <StateView kind="loading" />}
      {state.status === 'error' && (
        <StateView kind="error" message={state.message} onRetry={retry} />
      )}
      {state.status === 'success' && (
        <RecipeList
          recipes={state.data}
          onSelect={id => navigation.navigate('RecipeDetail', { id })}
          emptyMessage="Aucune recette ici"
        />
      )}
    </AppLayout>
  );
}
