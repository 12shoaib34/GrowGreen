import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowLeft, FlaskConical } from 'lucide-react-native';
import { useMemo, useState } from 'react';

import { RootStackParamList } from '../../../core/navigation/types';
import { AppButton, AppText, Header, IconButton, Input, Screen } from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { createTeaBatch } from '../data/teaRepository';

type Props = NativeStackScreenProps<RootStackParamList, 'AddTea'>;

export function AddTeaScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const defaultStart = useMemo(() => new Date().toISOString().slice(0, 16), []);
  const [name, setName] = useState('Vermicompost Tea');
  const [startDateTime, setStartDateTime] = useState(defaultStart);
  const [durationHours, setDurationHours] = useState('24');
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  function parseLocalDateTime(value: string) {
    const normalized = value.length === 16 ? `${value}:00` : value;
    const parsed = new Date(normalized);

    return Number.isNaN(parsed.getTime()) ? null : parsed;
  }

  async function startTea() {
    const parsedStart = parseLocalDateTime(startDateTime);
    const parsedDuration = Number(durationHours);

    if (!name.trim()) {
      setError('Tea name is required.');
      return;
    }

    if (!parsedStart) {
      setError('Use date/time format YYYY-MM-DDTHH:mm.');
      return;
    }

    if (!Number.isInteger(parsedDuration) || parsedDuration <= 0) {
      setError('Duration must be a positive number of hours.');
      return;
    }

    setError(null);
    setIsSaving(true);

    try {
      await createTeaBatch({
        name,
        startDateTime: parsedStart.toISOString(),
        durationHours: parsedDuration,
      });
      navigation.goBack();
    } catch (saveError) {
      console.warn('GrowGreen save tea warning:', saveError);
      setError('Tea could not be started. Try again.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Screen>
      <Header
        title="Add Tea"
        subtitle="Dedicated form screen. Full timer logic comes in Phase 6."
        leading={
          <IconButton
            accessibilityLabel="Go back"
            icon={<ArrowLeft size={20} color={theme.colors.text} />}
            onPress={() => navigation.goBack()}
          />
        }
      />
      <Input
        label="Tea Name"
        placeholder="Example: Vermicompost Tea"
        value={name}
        onChangeText={setName}
      />
      <Input
        label="Start Date & Time"
        placeholder="YYYY-MM-DDTHH:mm"
        value={startDateTime}
        onChangeText={setStartDateTime}
        keyboardType="numbers-and-punctuation"
      />
      <Input
        label="Duration (Hours)"
        placeholder="12 or 24"
        value={durationHours}
        onChangeText={setDurationHours}
        keyboardType="number-pad"
      />

      {error ? (
        <AppText variant="caption" style={{ color: theme.colors.danger, marginBottom: theme.spacing.md }}>
          {error}
        </AppText>
      ) : null}

      <AppButton
        disabled={isSaving}
        icon={<FlaskConical size={17} color={theme.colors.surface} />}
        onPress={startTea}
      >
        {isSaving ? 'Starting...' : 'Start Tea'}
      </AppButton>
    </Screen>
  );
}
