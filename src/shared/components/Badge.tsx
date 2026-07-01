import { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';

type BadgeProps = PropsWithChildren<{
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
}>;

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  const { theme } = useAppTheme();
  const toneColor =
    tone === 'success'
      ? theme.colors.success
      : tone === 'warning'
        ? theme.colors.warning
        : tone === 'danger'
          ? theme.colors.danger
          : theme.colors.textMuted;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: theme.colors.surfaceMuted,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.pill,
        },
      ]}
    >
      <AppText variant="caption" style={{ color: toneColor }}>
        {children}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});
