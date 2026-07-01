import { PropsWithChildren } from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';

type AppTextProps = PropsWithChildren<
  TextProps & {
    variant?: 'display' | 'title' | 'subtitle' | 'body' | 'caption';
    muted?: boolean;
  }
>;

export function AppText({ children, style, variant = 'body', muted = false, ...props }: AppTextProps) {
  const { theme } = useAppTheme();

  return (
    <Text
      {...props}
      style={[
        styles.base,
        styles[variant],
        { color: muted ? theme.colors.textMuted : theme.colors.text },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    letterSpacing: 0,
  },
  display: {
    fontSize: 40,
    fontWeight: '800',
    lineHeight: 46,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 36,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 26,
  },
  body: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 24,
  },
  caption: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
});
