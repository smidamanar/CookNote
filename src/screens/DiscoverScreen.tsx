import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import {
  AppText,
  Button,
  Card,
  Chip,
  Input,
  RecipeImage,
} from '@/components/atoms';
import { ChipGroup, StateView } from '@/components/molecules';
import { CategoryGrid, RecipeList } from '@/components/organisms';
import { AppLayout } from '@/components/templates';
import { useAsync, type AsyncState } from '@/hooks/useAsync';
import { useDebounce } from '@/hooks/useDebounce';
import type { DiscoverProps } from '@/navigation/types';
import { useRecipesStore, type HomeData } from '@/store/useRecipesStore';
import { difficultyLabel, spacing } from '@/theme';
import { DIFFICULTIES, type Difficulty } from '@/types';

const difficultyOptions: { value: Difficulty | 'all'; label: string }[] = [
  { value: 'all', label: 'Toutes' },
  ...DIFFICULTIES.map(d => ({
    value: d,
    label: difficultyLabel[d],
  })),
];

const timeOptions = [
  { value: 0, label: 'Toute durée' },
  { value: 15, label: '≤ 15 min' },
  { value: 30, label: '≤ 30 min' },
  { value: 60, label: '≤ 60 min' },
];

function DailyRecipe({
  state,
  retry,
  onOpen,
}: {
  state: AsyncState<HomeData>;
  retry: () => void;
  onOpen: (id: string) => void;
}) {
  if (state.status === 'loading') {
    return <StateView kind="loading" />;
  }

  if (state.status === 'error') {
    return <StateView kind="error" message={state.message} onRetry={retry} />;
  }

  const recipe = state.data.daily;

  return (
    <Card>
      <View style={styles.dailyHeading}>
        <AppText variant="caption" color="primary">
          RECETTE DU JOUR
        </AppText>
      </View>

      <Pressable
        onPress={() => onOpen(recipe.id)}
        style={styles.dailyPressable}
      >
        <RecipeImage
          image={recipe.image}
          category={recipe.category}
          height={140}
        />

        <AppText variant="title">{recipe.title}</AppText>
      </Pressable>

      <Button
        label="Une autre recette"
        icon="utensils"
        variant="secondary"
        onPress={retry}
      />
    </Card>
  );
}
function Results({
  text,
  difficulty,
  maxTime,
  onOpen,
}: {
  text: string;
  difficulty: Difficulty | 'all';
  maxTime: number;
  onOpen: (id: string) => void;
}) {
  const search = useRecipesStore(state => state.search);
  const load = useCallback(() => search(text), [search, text]);

  const { state, retry } = useAsync(load);

  if (state.status === 'loading') {
    return <StateView kind="loading" />;
  }

  if (state.status === 'error') {
    return <StateView kind="error" message={state.message} onRetry={retry} />;
  }

  const results = state.data.filter(
    recipe =>
      (difficulty === 'all' || recipe.difficulty === difficulty) &&
      (maxTime === 0 || recipe.durationMin <= maxTime),
  );

  return (
    <RecipeList
      recipes={results}
      onSelect={onOpen}
      emptyMessage="Aucune recette trouvée"
    />
  );
}

export function DiscoverScreen({ navigation }: DiscoverProps<'Discover'>) {
  const root = useNavigation();

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [maxTime, setMaxTime] = useState(0);

  const debounced = useDebounce(query, 400);
  const fetchHome = useRecipesStore(state => state.fetchHome);
  const { state: home, retry: retryHome } = useAsync(fetchHome);

  const searching =
    debounced.trim() !== '' || difficulty !== 'all' || maxTime !== 0;

  const open = (id: string) => navigation.navigate('RecipeDetail', { id });

  return (
    <AppLayout
      title="Découvrir"
      scrollable={false}
      headerRight={
        <Chip
          label="Profil"
          icon="user"
          onPress={() => root.navigate('Profile')}
        />
      }
    >
      <Input
        value={query}
        onChangeText={setQuery}
        placeholder="Titre ou ingrédient..."
      />

      <View style={styles.filters}>
        <ChipGroup
          options={difficultyOptions}
          value={difficulty}
          onChange={setDifficulty}
        />

        <ChipGroup
          options={timeOptions}
          value={maxTime}
          onChange={setMaxTime}
        />
      </View>

      {searching ? (
        <Results
          text={debounced}
          difficulty={difficulty}
          maxTime={maxTime}
          onOpen={open}
        />
      ) : (
        <CategoryGrid
          counts={home.status === 'success' ? home.data.counts : []}
          onSelect={category => navigation.navigate('Category', { category })}
          header={<DailyRecipe state={home} retry={retryHome} onOpen={open} />}
        />
      )}
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  dailyHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  dailyPressable: {
    gap: spacing.sm,
  },
  filters: {
    gap: spacing.sm,
  },
});
