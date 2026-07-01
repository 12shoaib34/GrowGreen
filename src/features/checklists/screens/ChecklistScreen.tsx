import { useFocusEffect } from '@react-navigation/native';
import { CalendarCheck } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { View } from 'react-native';

import { EmptyState, Header, Screen } from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { ChecklistTaskCard } from '../components/ChecklistTaskCard';
import {
  ChecklistTask,
  completeChecklistTask,
  listCurrentChecklistTasks,
} from '../data/checklistRepository';

export function ChecklistScreen() {
  const { theme } = useAppTheme();
  const [tasks, setTasks] = useState<ChecklistTask[]>([]);

  const loadTasks = useCallback(() => {
    let isActive = true;

    listCurrentChecklistTasks()
      .then((items) => {
        if (isActive) {
          setTasks(items);
        }
      })
      .catch((error) => {
        console.warn('GrowGreen checklist warning:', error);
      });

    return () => {
      isActive = false;
    };
  }, []);

  useFocusEffect(loadTasks);

  async function markComplete(task: ChecklistTask) {
    await completeChecklistTask(task.id);
    setTasks((items) =>
      items.map((item) =>
        item.id === task.id ? { ...item, completedAt: new Date().toISOString() } : item,
      ),
    );
  }

  return (
    <Screen>
      <Header title="Checklists" subtitle="Monthly and weekly care tasks reset automatically." />
      {tasks.length === 0 ? (
        <EmptyState
          icon={<CalendarCheck size={28} color={theme.colors.primary} />}
          title="No checklist generated"
          description="Open this screen again to generate this month's garden care tasks."
        />
      ) : (
        <View>
          {tasks.map((task) => (
            <ChecklistTaskCard key={task.id} task={task} onComplete={() => markComplete(task)} />
          ))}
        </View>
      )}
    </Screen>
  );
}
