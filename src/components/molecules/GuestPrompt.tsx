import { AppText, Button, Card } from '@/components/atoms';
import { spacing } from '@/theme';
import { StyleSheet, View } from 'react-native';

type Props = {
  title: string;
  message: string;
  onLogin: () => void;
  onRegister: () => void;
};

export function GuestPrompt({
  title,
  message,
  onLogin,
  onRegister,
}: Props) {
  return (
    <Card style={styles.card}>
      <AppText variant="title">{title}</AppText>

      <AppText color="muted">{message}</AppText>

      <View style={styles.actions}>
        <Button
          label="Se connecter"
          icon="user"
          onPress={onLogin}
        />

        <Button
          label="Créer un compte"
          variant="secondary"
          onPress={onRegister}
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
  actions: {
    gap: spacing.sm,
  },
});