import { ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';

type IconButtonProps = {
  accessibilityLabel: string;
  icon: ReactNode;
  onPress?: () => void;
  size?: number;
  variant?: 'surface' | 'ghost' | 'primarySoft';
  style?: StyleProp<ViewStyle>;
};

export function IconButton({
  accessibilityLabel,
  icon,
  onPress,
  size = 44,
  style,
  variant = 'surface',
}: IconButtonProps) {
  const { theme } = useAppTheme();

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: theme.radius.pill,
          backgroundColor:
            variant === 'primarySoft'
              ? theme.colors.primarySoft
              : variant === 'ghost'
                ? 'transparent'
                : theme.colors.surface,
          borderColor: variant === 'ghost' ? 'transparent' : theme.colors.border,
          opacity: pressed ? 0.78 : 1,
        },
        style,
      ]}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    borderWidth: 1,
    justifyContent: 'center',
  },
});
