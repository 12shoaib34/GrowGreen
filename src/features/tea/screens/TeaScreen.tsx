import { CompositeScreenProps } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlaskConical, Plus } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { MainTabParamList, RootStackParamList } from '../../../core/navigation/types';
import { AppButton, EmptyState, Header, IconButton, Screen } from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { TeaBatchCard } from '../components/TeaBatchCard';
import { completeTeaBatch, listTeaBatches, TeaBatch } from '../data/teaRepository';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Tea'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function TeaScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const [batches, setBatches] = useState<TeaBatch[]>([]);

  const loadTea = useCallback(() => {
    let isActive = true;

    listTeaBatches()
      .then((items) => {
        if (isActive) {
          setBatches(items);
        }
      })
      .catch((error) => {
        console.warn('GrowGreen tea list warning:', error);
      });

    return () => {
      isActive = false;
    };
  }, []);

  useFocusEffect(loadTea);

  async function markComplete(id: string) {
    await completeTeaBatch(id);
    setBatches((items) =>
      items.map((item) =>
        item.id === id
          ? { ...item, status: 'completed', completedAt: new Date().toISOString() }
          : item,
      ),
    );
  }

  return (
    <Screen>
      <Header
        title="Compost Tea"
        subtitle="Track active compost and vermicompost tea batches."
        action={
          <IconButton
            accessibilityLabel="Add tea"
            icon={<Plus size={20} color={theme.colors.primary} />}
            onPress={() => navigation.navigate('AddTea')}
            variant="primarySoft"
          />
        }
      />
      {batches.length === 0 ? (
        <>
          <EmptyState
            icon={<FlaskConical size={28} color={theme.colors.primary} />}
            title="No active tea"
            description="Start a tea batch to schedule ready and overdue notifications."
          />
          <AppButton onPress={() => navigation.navigate('AddTea')} style={{ marginTop: theme.spacing.xl }}>
            Add Tea
          </AppButton>
        </>
      ) : (
        <View style={styles.list}>
          {batches.map((tea) => (
            <TeaBatchCard key={tea.id} tea={tea} onComplete={() => markComplete(tea.id)} />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
  },
});
