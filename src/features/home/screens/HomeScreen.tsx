import { CompositeScreenProps } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { formatDistanceToNow } from 'date-fns';
import { BookOpen, CalendarCheck, FlaskConical, Leaf, Plus, Settings } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { MainTabParamList, RootStackParamList } from '../../../core/navigation/types';
import { ChecklistTask, listPendingChecklistTasks } from '../../../features/checklists/data/checklistRepository';
import { countPlants } from '../../../features/plants/data/plantRepository';
import { listTeaBatches, TeaBatch } from '../../../features/tea/data/teaRepository';
import {
  AppButton,
  AppText,
  Card,
  Header,
  IconButton,
  ReminderCard,
  Screen,
  Section,
} from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const [plantCount, setPlantCount] = useState(0);
  const [activeTea, setActiveTea] = useState<TeaBatch | null>(null);
  const [pendingTasks, setPendingTasks] = useState<ChecklistTask[]>([]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      Promise.all([countPlants(), listTeaBatches(), listPendingChecklistTasks()])
        .then(([total, teas, tasks]) => {
          if (isActive) {
            setPlantCount(total);
            setActiveTea(teas.find((tea) => tea.status === 'active') ?? null);
            setPendingTasks(tasks);
          }
        })
        .catch((error) => {
          console.warn('GrowGreen home data warning:', error);
        });

      return () => {
        isActive = false;
      };
    }, []),
  );

  return (
    <Screen>
      <Header
        eyebrow="Offline Garden"
        title="GrowGreen"
        subtitle="Personal gardening care, reminders, and plant records."
        action={
          <IconButton
            accessibilityLabel="Open settings"
            icon={<Settings size={20} color={theme.colors.text} />}
            onPress={() => navigation.navigate('Settings')}
          />
        }
      />

      <Card style={[styles.heroCard, { backgroundColor: theme.colors.primarySoft }]}>
        <View>
          <AppText variant="caption" style={{ color: theme.colors.primary }}>
            Total Plants
          </AppText>
          <AppText variant="display" style={{ color: theme.colors.primary, marginTop: 4 }}>
            {plantCount}
          </AppText>
        </View>
        <IconButton
          accessibilityLabel="Add plant"
          icon={<Plus size={22} color={theme.colors.primary} />}
          variant="surface"
          onPress={() => navigation.navigate('AddPlant')}
        />
      </Card>

      <Section title="Quick Actions">
        <View style={styles.grid}>
          <AppButton
            icon={<Leaf size={17} color={theme.colors.surface} />}
            onPress={() => navigation.navigate('Plants')}
            style={styles.gridButton}
          >
            Plants
          </AppButton>
          <AppButton
            icon={<FlaskConical size={17} color={theme.colors.text} />}
            onPress={() => navigation.navigate('Tea')}
            style={styles.gridButton}
            variant="secondary"
          >
            Tea
          </AppButton>
          <AppButton
            icon={<CalendarCheck size={17} color={theme.colors.text} />}
            onPress={() => navigation.navigate('Checklists')}
            style={styles.gridButton}
            variant="secondary"
          >
            Checklist
          </AppButton>
          <AppButton
            icon={<BookOpen size={17} color={theme.colors.text} />}
            onPress={() => navigation.navigate('PlantInfo')}
            style={styles.gridButton}
            variant="secondary"
          >
            Info
          </AppButton>
        </View>
      </Section>

      <Section title="Important Reminders">
        <View style={styles.reminders}>
          {activeTea ? (
            <ReminderCard
              badge="Tea"
              title={activeTea.name}
              subtitle={`Ready ${formatDistanceToNow(new Date(activeTea.readyAt), { addSuffix: true })}`}
            />
          ) : null}
          {pendingTasks.map((task) => {
            const isLocked = task.unlockAt ? new Date(task.unlockAt) > new Date() : false;

            return (
              <ReminderCard
                key={task.id}
                badge={task.periodType === 'monthly' ? 'Monthly' : 'Weekly'}
                title={task.title}
                subtitle={isLocked ? 'Unlocks later this month' : 'Ready to complete'}
              />
            );
          })}
          {!activeTea && pendingTasks.length === 0 ? (
            <ReminderCard title="No reminders yet" subtitle="Your active tea and checklist reminders will appear here." />
          ) : null}
        </View>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridButton: {
    marginBottom: 10,
    width: '48%',
  },
  reminders: {
    gap: 12,
  },
});
