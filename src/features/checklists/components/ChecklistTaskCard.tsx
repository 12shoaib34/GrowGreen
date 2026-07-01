import { format } from 'date-fns';
import { Check, LockKeyhole } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppText, Badge, Card } from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { ChecklistTask } from '../data/checklistRepository';

type ChecklistTaskCardProps = {
  task: ChecklistTask;
  onComplete: () => void;
};

export function ChecklistTaskCard({ onComplete, task }: ChecklistTaskCardProps) {
  const { theme } = useAppTheme();
  const isCompleted = Boolean(task.completedAt);
  const isLocked = task.unlockAt ? new Date(task.unlockAt) > new Date() : false;
  const badgeTone = isCompleted ? 'success' : isLocked ? 'warning' : 'neutral';
  const badgeText = isCompleted ? 'Done' : isLocked ? 'Locked' : 'Ready';

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View
          style={[
            styles.checkWrap,
            {
              backgroundColor: isCompleted ? theme.colors.success : theme.colors.primarySoft,
              borderRadius: theme.radius.pill,
            },
          ]}
        >
          {isLocked ? (
            <LockKeyhole size={17} color={theme.colors.warning} />
          ) : (
            <Check size={17} color={isCompleted ? theme.colors.surface : theme.colors.primary} />
          )}
        </View>
        <View style={styles.copy}>
          <AppText variant="body">{task.title}</AppText>
          <AppText variant="caption" muted style={{ marginTop: theme.spacing.xs }}>
            {task.periodType === 'monthly' ? 'Monthly care' : 'Weekly care'}
          </AppText>
        </View>
        <Badge tone={badgeTone}>{badgeText}</Badge>
      </View>

      {task.unlockAt ? (
        <AppText variant="caption" muted style={{ marginTop: theme.spacing.md }}>
          Unlocks {format(new Date(task.unlockAt), 'MMM d, h:mm a')}
        </AppText>
      ) : null}

      {!isCompleted ? (
        <AppButton disabled={isLocked} onPress={onComplete} style={{ marginTop: theme.spacing.md }}>
          Mark Complete
        </AppButton>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  checkWrap: {
    alignItems: 'center',
    height: 38,
    justifyContent: 'center',
    width: 38,
  },
  copy: {
    flex: 1,
    marginHorizontal: 12,
  },
});
