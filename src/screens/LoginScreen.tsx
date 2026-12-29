
import { useEffect, useState } from 'react';

import { AppText, Button, Chip } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { AuthProps } from '@/navigation/types';
import { useAuthStore } from '@/store/useAuthStore';
import { toMessage } from '@/utils/id';

export function LoginScreen({ navigation }: AuthProps<'Login'>) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);

  const login = useAuthStore(state => state.login);
  const status = useAuthStore(state => state.status);
  const error = useAuthStore(state => state.error);
  const resetStatus = useAuthStore(state => state.resetStatus);

  useEffect(() => {
    resetStatus();
  }, [resetStatus]);

  async function handleLogin() {
    try {
      await login(email, password);
    } catch (loginError) {
      // The authentication store manages its own error state.
      console.error('Login error:', toMessage(loginError));
    }
  }

  return (
    <AppLayout safeEdges={['top', 'bottom']}>
      <AppText variant="hero">CookNote</AppText>

      <AppText color="muted">
        Cuisinez bien, dépensez peu.
      </AppText>

      <FormField
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <FormField
        label="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={!visible}
        autoCapitalize="none"
      />

      <Chip
        label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
        icon={visible ? 'close' : 'user'}
        onPress={() => setVisible(value => !value)}
      />

      {error !== null && (
        <AppText color="danger">{error}</AppText>
      )}

      <Button
        label="Se connecter"
        loading={status === 'loading'}
        onPress={handleLogin}
      />

      <Button
        label="Créer un compte"
        variant="secondary"
        onPress={() => navigation.navigate('Register')}
      />
    </AppLayout>
  );
}
