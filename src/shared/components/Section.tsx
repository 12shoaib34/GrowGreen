import { PropsWithChildren, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';

type SectionProps = PropsWithChildren<{
  title: string;
  action?: ReactNode;
}>;

export function Section({ action, children, title }: SectionProps) {
  const { theme } = useAppTheme();

  return (
    <View style={{ marginTop: theme.spacing.xl }}>
      <View style={styles.header}>
        <AppText variant="subtitle">{title}</AppText>
        {action}
      </View>
      <View style={{ marginTop: theme.spacing.md }}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
