import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from './src/core/navigation/RootNavigator';
import { initDatabase } from './src/shared/storage/database';
import { configureNotifications } from './src/shared/notifications/notificationService';
import { ThemeProvider, useAppTheme } from './src/shared/theme/ThemeProvider';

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

  useEffect(() => {
    async function bootstrap() {
      await initDatabase();
      configureNotifications();
      setIsReady(true);
    }

    bootstrap();
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppShell />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
