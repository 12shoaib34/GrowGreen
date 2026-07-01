import { PropsWithChildren } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';

type ChipProps = PropsWithChildren<{
  selected?: boolean;
  onPress?: () => void;
}>;

export function Chip({ children, onPress, selected = false }: ChipProps) {
  const { theme } = useAppTheme();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? theme.colors.primarySoft : theme.colors.surface,
          borderColor: selected ? theme.colors.primary : theme.colors.border,
          borderRadius: theme.radius.pill,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <AppText variant="caption" style={{ color: selected ? theme.colors.primary : theme.colors.text }}>
        {children}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
});
