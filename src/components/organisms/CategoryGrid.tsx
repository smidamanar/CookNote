import type { ReactElement } from 'react';
import { FlatList, Pressable, StyleSheet, Text } from 'react-native';
import { categoryMeta, radius, spacing } from '@/theme';
import { CATEGORIES, type Category } from '@/types';
type Props = { counts: readonly number[]; onSelect: (category: Category) => void; header: ReactElement };
export function CategoryGrid({ counts, onSelect, header }: Props) {
  return (
    <FlatList
      data={CATEGORIES}
      numColumns={2}
      keyExtractor={(item) => item}
      ListHeaderComponent={header}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.list}
      renderItem={({ item, index }) => {
        const meta = categoryMeta[item];
        return (
          <Pressable style={[styles.tile, { backgroundColor: meta.color }]} onPress={() => onSelect(item)}>
            <Text style={styles.emoji}>{meta.emoji}</Text>
            <Text style={styles.label}>{meta.label}</Text>
            <Text style={styles.count}>{counts[index] ?? '…'} recettes</Text>
          </Pressable>
        );
      }}
    />
  );
}
// The tiles are bright in both themes, so their text stays dark.
const styles = StyleSheet.create({
  list: { gap: spacing.md, paddingBottom: spacing.lg },
  row: { gap: spacing.md },
  tile: { flex: 1, maxWidth: '48%', borderRadius: radius.lg, padding: spacing.md, gap: spacing.xs, elevation: 4 },
  emoji: { fontSize: 44 },
  label: { fontSize: 20, fontWeight: '800', color: '#1B1220' },
  count: { fontSize: 13, fontWeight: '600', color: '#1B1220' },
});