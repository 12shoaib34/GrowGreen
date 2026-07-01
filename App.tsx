import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { RootNavigator } from './src/core/navigation/RootNavigator';
import { initDatabase } from './src/shared/storage/database';
import { configureNotifications } from './src/shared/notifications/notificationService';
import { ThemeProvider, useAppTheme } from './src/shared/theme/ThemeProvider';

const bootstrapTimeoutMs = 5000;

function withTimeout<T>(promise: Promise<T>, timeoutMs: number) {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => {
      setTimeout(() => reject(new Error('Startup took too long')), timeoutMs);
    }),
  ]);
}

function AppShell() {
  const { theme, mode } = useAppTheme();

  return (
    <NavigationContainer
      theme={{
        dark: mode === 'dark',
        colors: {
          primary: theme.colors.primary,
          background: theme.colors.background,
          card: theme.colors.surface,
          text: theme.colors.text,
          border: theme.colors.border,
          notification: theme.colors.accent,
        },
        fonts: {
          regular: { fontFamily: theme.typography.fontFamily, fontWeight: '400' },
          medium: { fontFamily: theme.typography.fontFamily, fontWeight: '500' },
          bold: { fontFamily: theme.typography.fontFamily, fontWeight: '700' },
          heavy: { fontFamily: theme.typography.fontFamily, fontWeight: '800' },
        },
      }}
    >
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [bootstrapError, setBootstrapError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function bootstrap() {
      try {
        configureNotifications();
        await withTimeout(initDatabase(), bootstrapTimeoutMs);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'App startup failed';

        console.warn('GrowGreen bootstrap warning:', message);
        if (isMounted) {
          setBootstrapError(message);
        }
      } finally {
        if (isMounted) {
          setIsReady(true);
        }
      }
    }

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!isReady) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color="#4F8A3D" />
        <Text style={styles.loadingText}>Opening GrowGreen</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppShell />
        {bootstrapError ? null : null}
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    alignItems: 'center',
    backgroundColor: '#FCFAF3',
    flex: 1,
    justifyContent: 'center',
  },
  loadingText: {
    color: '#233128',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 12,
  },
});
