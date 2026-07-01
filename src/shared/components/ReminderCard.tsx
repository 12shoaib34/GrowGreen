import { Bell } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '../theme/ThemeProvider';
import { AppText } from './AppText';
import { Badge } from './Badge';
import { Card } from './Card';

type ReminderCardProps = {
  title: string;
  subtitle: string;
  badge?: string;
};

export function ReminderCard({ badge, subtitle, title }: ReminderCardProps) {
  const { theme } = useAppTheme();

  return (
    <Card style={styles.card}>
      <View
        style={[
          styles.iconWrap,
          {
            backgroundColor: theme.colors.primarySoft,
            borderRadius: theme.radius.pill,
          },
        ]}
      >
        <Bell size={18} color={theme.colors.primary} />
      </View>
      <View style={styles.copy}>
        <AppText variant="body">{title}</AppText>
        <AppText variant="caption" muted style={{ marginTop: theme.spacing.xs }}>
          {subtitle}
        </AppText>
      </View>
      {badge ? <Badge tone="warning">{badge}</Badge> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  iconWrap: {
    alignItems: 'center',
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  copy: {
    flex: 1,
    marginHorizontal: 12,
  },
});
