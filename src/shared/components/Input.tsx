import { forwardRef } from 'react';
import { StyleSheet, TextInput, TextInputProps, View } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';

type InputProps = TextInputProps & {
  label: string;
  error?: string;
};

export const Input = forwardRef<TextInput, InputProps>(({ error, label, style, ...props }, ref) => {
  const { theme } = useAppTheme();

  return (
    <View style={styles.wrapper}>
      <AppText variant="caption" style={{ marginBottom: theme.spacing.sm }}>
        {label}
      </AppText>
      <TextInput
        ref={ref}
        placeholderTextColor={theme.colors.textMuted}
        style={[
          styles.input,
          {
            backgroundColor: theme.colors.surface,
            borderColor: error ? theme.colors.danger : theme.colors.border,
            borderRadius: theme.radius.lg,
            color: theme.colors.text,
          },
          style,
        ]}
        {...props}
      />
      {error ? (
        <AppText variant="caption" style={{ color: theme.colors.danger, marginTop: theme.spacing.xs }}>
          {error}
        </AppText>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 16,
  },
});
