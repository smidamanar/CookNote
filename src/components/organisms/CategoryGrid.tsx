
import type { ReactElement } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { AppIcon, AppText } from '@/components/atoms';
import { categoryMeta, radius, spacing } from '@/theme';
import { CATEGORIES, type Category } from '@/types';

type Props = {
  counts: readonly number[];
  onSelect: (category: Category) => void;
  header: ReactElement;
};

export function CategoryGrid({ counts, onSelect, header }: Props) {
  return (
    <FlatList
      data={CATEGORIES}
      numColumns={2}
      keyExtractor={item => item}
      ListHeaderComponent={header}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.list}
      renderItem={({ item, index }) => {
        const meta = categoryMeta[item];

        return (
          <Pressable
            style={[styles.tile, { backgroundColor: meta.color }]}
            onPress={() => onSelect(item)}
          >
            <View style={styles.icon}>
              <AppIcon name={meta.icon} size={34} color="#1B1220" />
            </View>

            <AppText style={styles.label}>{meta.label}</AppText>

            <AppText style={styles.count}>
              {counts[index] ?? 0} recettes
            </AppText>
          </Pressable>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
    paddingBottom: spacing.lg,
  },
  row: {
    gap: spacing.md,
  },
  tile: {
    flex: 1,
    maxWidth: '48%',
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.xs,
    elevation: 4,
  },
  icon: {
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B1220',
  },
  count: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1B1220',
  },
});
