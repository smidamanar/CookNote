import { useEffect, useState } from 'react';
import { AppText, Button } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { AuthProps } from '@/navigation/types';
import { useAuthStore } from '@/store/useAuthStore';
import {
  validateRegister,
  type Errors,
  type RegisterValues,
} from '@/utils/validators';
const empty: RegisterValues = {
  name: '',
  email: '',
  password: '',
  confirm: '',
};
export function RegisterScreen({ navigation }: AuthProps<'Register'>) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<keyof RegisterValues>>({});
  const register = useAuthStore(s => s.register);
  const status = useAuthStore(s => s.status);
  const error = useAuthStore(s => s.error);
  const resetStatus = useAuthStore(s => s.resetStatus);
  useEffect(() => resetStatus(), [resetStatus]);
  const change = (key: keyof RegisterValues) => (text: string) =>
    setValues(v => ({ ...v, [key]: text }));
  function submit() {
    const found = validateRegister(values);
    setErrors(found);
    if (Object.keys(found).length === 0)
      void register(values.name, values.email, values.password);
  }
  return (
    <AppLayout
      title="Inscription"
      onBack={() => navigation.goBack()}
      safeEdges={['top', 'bottom']}
    >
      <FormField
        label="Nom"
        value={values.name}
        onChangeText={change('name')}
        error={errors.name}
      />
      <FormField
        label="Email"
        value={values.email}
        onChangeText={change('email')}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <FormField
        label="Mot de passe"
        value={values.password}
        onChangeText={change('password')}
        error={errors.password}
        secureTextEntry
      />
      <FormField
        label="Confirmation"
        value={values.confirm}
        onChangeText={change('confirm')}
        error={errors.confirm}
        secureTextEntry
      />
      {error !== null && <AppText color="danger">{error}</AppText>}
      <Button
        label="S’inscrire"
        loading={status === 'loading'}
        onPress={submit}
      />
    </AppLayout>
  );
}
