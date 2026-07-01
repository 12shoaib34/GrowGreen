import { differenceInMinutes, formatDistanceToNow } from 'date-fns';
import { CheckCircle2, FlaskConical } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppText, Badge, Card } from '../../../shared/components';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { TeaBatch } from '../data/teaRepository';

type TeaBatchCardProps = {
  tea: TeaBatch;
  onComplete: () => void;
};

function getStatusLabel(tea: TeaBatch) {
  if (tea.status === 'completed') {
    return 'Completed';
  }

  const readyAt = new Date(tea.readyAt);
  const minutes = differenceInMinutes(readyAt, new Date());

  if (minutes <= 0) {
    return 'Ready now';
  }

  return `Ready in ${formatDistanceToNow(readyAt)}`;
}

export function TeaBatchCard({ onComplete, tea }: TeaBatchCardProps) {
  const { theme } = useAppTheme();
  const isCompleted = tea.status === 'completed';

  return (
    <Card>
      <View style={styles.header}>
        <View
          style={[
            styles.iconWrap,
            {
              backgroundColor: theme.colors.primarySoft,
              borderRadius: theme.radius.pill,
            },
          ]}
        >
          <FlaskConical size={20} color={theme.colors.primary} />
        </View>
        <View style={styles.copy}>
          <AppText variant="subtitle">{tea.name}</AppText>
          <AppText variant="caption" muted>
            {tea.durationHours} hours
          </AppText>
        </View>
      </View>

      <View style={{ marginTop: theme.spacing.md }}>
        <Badge tone={isCompleted ? 'success' : 'warning'}>{getStatusLabel(tea)}</Badge>
      </View>

      <View style={{ marginTop: theme.spacing.lg }}>
        <AppText variant="caption" muted>
          Started
        </AppText>
        <AppText>{new Date(tea.startDateTime).toLocaleString()}</AppText>
      </View>
      <View style={{ marginTop: theme.spacing.md }}>
        <AppText variant="caption" muted>
          Ready At
        </AppText>
        <AppText>{new Date(tea.readyAt).toLocaleString()}</AppText>
      </View>

      {!isCompleted ? (
        <AppButton
          icon={<CheckCircle2 size={17} color={theme.colors.surface} />}
          onPress={onComplete}
          style={{ marginTop: theme.spacing.lg }}
        >
          Mark Complete
        </AppButton>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconWrap: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  copy: {
    flex: 1,
    marginHorizontal: 12,
  },
});
