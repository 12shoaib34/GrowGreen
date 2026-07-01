import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';

type HeaderProps = {
  title: string;
  eyebrow?: string;
  subtitle?: string;
  action?: ReactNode;
  leading?: ReactNode;
};

export function Header({ action, eyebrow, leading, subtitle, title }: HeaderProps) {
  const { theme } = useAppTheme();

  return (
    <View style={[styles.header, { marginBottom: theme.spacing.xl }]}>
      {leading ? <View style={styles.leading}>{leading}</View> : null}
      <View style={styles.copy}>
        {eyebrow ? (
          <AppText variant="caption" muted style={styles.eyebrow}>
            {eyebrow}
          </AppText>
        ) : null}
        <AppText variant="title">{title}</AppText>
        {subtitle ? (
          <AppText muted style={{ marginTop: theme.spacing.xs }}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {action ? <View style={styles.action}>{action}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  copy: {
    flex: 1,
    paddingRight: 16,
  },
  leading: {
    marginRight: 12,
    paddingTop: 2,
  },
  eyebrow: {
    textTransform: 'uppercase',
  },
  action: {
    paddingTop: 2,
  },
});
