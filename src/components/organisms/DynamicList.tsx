import type { ReactNode } from 'react';
import { AppText, Button, Card, Chip } from '@/components/atoms';
import { spacing } from '@/theme';
import { View } from 'react-native';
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
      {' '}
      <AppText variant="title">{title}</AppText>
      {rows.map((row, index) => (
        <View key={`${rows.length}-${index}`} style={{ gap: spacing.xs }}>
          {renderRow(row, next =>
            onChange(rows.map((r, i) => (i === index ? next : r))),
          )}
          <View style={{ alignSelf: 'flex-end' }}>
            <Chip
              label="✕ Supprimer"
              onPress={() => onChange(rows.filter((_, i) => i !== index))}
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
        label="+ Ajouter"
        variant="secondary"
        onPress={() => onChange([...rows, createRow()])}
      />
    </Card>
  );
}
