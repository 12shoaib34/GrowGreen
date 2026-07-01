import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description: string;
};

export function EmptyState({ description, icon, title }: EmptyStateProps) {
  const { theme } = useAppTheme();

  return (
    <View
      style={[
        styles.empty,
        {
          backgroundColor: theme.colors.surfaceMuted,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.xl,
          padding: theme.spacing.xl,
        },
      ]}
    >
      {icon ? <View style={{ marginBottom: theme.spacing.md }}>{icon}</View> : null}
      <AppText variant="subtitle">{title}</AppText>
      <AppText muted style={{ marginTop: theme.spacing.xs, textAlign: 'center' }}>
        {description}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: 'center',
    borderWidth: 1,
  },
});
