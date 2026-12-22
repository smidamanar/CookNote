import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { Header } from '@/components/organisms';
import { spacing } from '@/theme';
import { useTheme } from '@/theme/ThemeContext';
type Props = {
  children: ReactNode;
  title?: string;
  onBack?: () => void;
  headerRight?: ReactNode;
  scrollable?: boolean;
  safeEdges?: readonly Edge[];
};
export function AppLayout({ children, title, onBack, headerRight, scrollable = true, safeEdges = ['top'] }: Props) {
  const { colors, isDark } = useTheme();
  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]} edges={safeEdges}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      {title !== undefined && <Header title={title} onBack={onBack} right={headerRight} />}
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        {scrollable ? (
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        ) : (
          <View style={[styles.flex, styles.fixed]}>{children}</View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, padding: spacing.md, gap: spacing.md },
  fixed: { paddingHorizontal: spacing.md, paddingTop: spacing.sm, gap: spacing.md },
});