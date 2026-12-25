import { useEffect, useState } from 'react';
import { AppText, Button, Chip } from '@/components/atoms';
import { FormField } from '@/components/molecules';
import { AppLayout } from '@/components/templates';
import type { AuthProps } from '@/navigation/types';
import { useAuthStore } from '@/store/useAuthStore';
export function LoginScreen({ navigation }: AuthProps<'Login'>) {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [visible, setVisible] = useState(false);
const login = useAuthStore((s) => s.login);
const status = useAuthStore((s) => s.status);
const error = useAuthStore((s) => s.error);
const resetStatus = useAuthStore((s) => s.resetStatus);
useEffect(() => resetStatus(), [resetStatus]);
return (
<AppLayout safeEdges={['top', 'bottom']}>
<AppText variant="hero">👩‍🍳 CookNote</AppText>
<AppText color="muted">Cuisine bien, dépense peu.</AppText>
<FormField label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
<FormField label="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry={!visible} autoCapitalize="none" />
<Chip label={visible ? '🙈 Masquer le mot de passe' : '👁 Afficher le mot de passe'} onPress={() => setVisible((v) => !v)} />
{error !== null && <AppText color="danger">{error}</AppText>}
{/* No navigate() here: the RootNavigator reacts to the store. */}
<Button label="Se connecter" loading={status === 'loading'} onPress={() => void login(email, password)} />
<Button label="Créer un compte" variant="secondary" onPress={() => navigation.navigate('Register')} />
</AppLayout>
);
}