
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText, Button, Card, Chip } from '@/components/atoms';
import { spacing } from '@/theme';

type Props<T> = {
  title: string;
  rows: readonly T[];
  onChange: (rows: T[]) => void;
  createRow: () => T;
  renderRow: (row: T, update: (next: T) => void) => ReactNode;
  error?: string | undefined;
};

/** A list the user can grow and shrink: used for ingredients AND steps. */
export function DynamicList<T>({
  title,
  rows,
  onChange,
  createRow,
  renderRow,
  error,
}: Props<T>) {
  return (
    <Card>
      <AppText variant="title">{title}</AppText>

      {rows.map((row, index) => (
        <View key={`${rows.length}-${index}`} style={styles.row}>
          {renderRow(row, next =>
            onChange(rows.map((item, i) => (i === index ? next : item))),
          )}

          <View style={styles.deleteButton}>
            <Chip
              label="Supprimer"
              icon="trash"
              onPress={() =>
                onChange(rows.filter((_, i) => i !== index))
              }
            />
          </View>
        </View>
      ))}

      {error !== undefined && (
        <AppText variant="caption" color="danger">
          {error}
        </AppText>
      )}

      <Button
        label="Ajouter"
        icon="plus"
        variant="secondary"
        onPress={() => onChange([...rows, createRow()])}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: spacing.xs,
  },
  deleteButton: {
    alignSelf: 'flex-end',
  },
});
