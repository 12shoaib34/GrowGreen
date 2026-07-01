import { Bell, BellOff, ShieldCheck } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { useEffect, useState } from 'react';

import {
  AppButton,
  AppText,
  Badge,
  Card,
  Chip,
  Header,
  Screen,
  Section,
} from '../../../shared/components';
import {
  getNotificationRuntimeStatus,
  NotificationRuntimeStatus,
  requestNotificationPermission,
} from '../../../shared/notifications/notificationService';
import { getSetting, setSetting } from '../../../shared/storage/settingsStore';
import { themes } from '../../../shared/theme/themes';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';

const teaIntervals = [1, 2, 3, 6];
const monthReminderDays = [1, 2, 3, 5, 7];
const reminderTimes = ['07:00', '08:00', '09:00', '18:00'];

export function SettingsScreen() {
  const { mode, setMode, theme, themeId, setThemeId } = useAppTheme();
  const [teaRepeatIntervalHours, setTeaRepeatIntervalHours] = useState(1);
  const [monthStartReminderDaysBefore, setMonthStartReminderDaysBefore] = useState(2);
  const [monthStartReminderTime, setMonthStartReminderTime] = useState('08:00');
  const [notificationStatus, setNotificationStatus] = useState<NotificationRuntimeStatus | null>(null);

  useEffect(() => {
    refreshNotificationStatus();

    getSetting('teaRepeatIntervalHours')
      .then((value) => {
        const parsed = Number(value);

        if (teaIntervals.includes(parsed)) {
          setTeaRepeatIntervalHours(parsed);
        }
      })
      .catch((error) => {
        console.warn('GrowGreen tea interval setting warning:', error);
      });

    getSetting('monthStartReminderDaysBefore')
      .then((value) => {
        const parsed = Number(value);

        if (monthReminderDays.includes(parsed)) {
          setMonthStartReminderDaysBefore(parsed);
        }
      })
      .catch((error) => {
        console.warn('GrowGreen month reminder days warning:', error);
      });

    getSetting('monthStartReminderTime')
      .then((value) => {
        if (value && reminderTimes.includes(value)) {
          setMonthStartReminderTime(value);
        }
      })
      .catch((error) => {
        console.warn('GrowGreen month reminder time warning:', error);
      });
  }, []);

  function refreshNotificationStatus() {
    getNotificationRuntimeStatus()
      .then(setNotificationStatus)
      .catch((error) => {
        console.warn('GrowGreen notification status warning:', error);
      });
  }

  function updateTeaInterval(hours: number) {
    setTeaRepeatIntervalHours(hours);
    setSetting('teaRepeatIntervalHours', String(hours)).catch((error) => {
      console.warn('GrowGreen tea interval save warning:', error);
    });
  }

  function updateMonthReminderDays(days: number) {
    setMonthStartReminderDaysBefore(days);
    setSetting('monthStartReminderDaysBefore', String(days)).catch((error) => {
      console.warn('GrowGreen month reminder days save warning:', error);
    });
  }

  function updateMonthReminderTime(time: string) {
    setMonthStartReminderTime(time);
    setSetting('monthStartReminderTime', time).catch((error) => {
      console.warn('GrowGreen month reminder time save warning:', error);
    });
  }

  async function requestNotifications() {
    await requestNotificationPermission();
    refreshNotificationStatus();
  }

  return (
    <Screen>
      <Header title="Settings" subtitle="Theme and notification preferences." />

      <Card>
        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusIcon,
              {
                backgroundColor: theme.colors.primarySoft,
                borderRadius: theme.radius.pill,
              },
            ]}
          >
            <ShieldCheck size={19} color={theme.colors.primary} />
          </View>
          <View style={styles.statusCopy}>
            <Badge tone="success">Offline only</Badge>
            <AppText muted style={{ marginTop: theme.spacing.sm }}>
              Data, settings, and reminders are stored locally on this phone.
            </AppText>
          </View>
        </View>
      </Card>

      <Section title="Appearance">
        <View style={styles.row}>
          <Chip selected={mode === 'light'} onPress={() => setMode('light')}>
            Light
          </Chip>
          <Chip selected={mode === 'dark'} onPress={() => setMode('dark')}>
            Dark
          </Chip>
        </View>
      </Section>

      <Section title="Notification Status">
        <Card>
          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusIcon,
                {
                  backgroundColor: notificationStatus?.granted
                    ? theme.colors.primarySoft
                    : theme.colors.surfaceMuted,
                  borderRadius: theme.radius.pill,
                },
              ]}
            >
              {notificationStatus?.granted ? (
                <Bell size={19} color={theme.colors.primary} />
              ) : (
                <BellOff size={19} color={theme.colors.textMuted} />
              )}
            </View>
            <View style={styles.statusCopy}>
              <Badge tone={notificationStatus?.granted ? 'success' : 'warning'}>
                {notificationStatus?.label ?? 'Checking'}
              </Badge>
              <AppText muted style={{ marginTop: theme.spacing.sm }}>
                {notificationStatus?.detail ?? 'Checking local notification permission.'}
              </AppText>
            </View>
          </View>
          {notificationStatus?.isAvailable && !notificationStatus.granted ? (
            <AppButton onPress={requestNotifications} style={{ marginTop: theme.spacing.md }}>
              Allow Notifications
            </AppButton>
          ) : null}
        </Card>
      </Section>

      <Section title="Compost Tea Notifications">
        <AppText muted style={{ marginBottom: theme.spacing.md }}>
          Repeat overdue reminders until the tea is marked complete.
        </AppText>
        <View style={styles.row}>
          {teaIntervals.map((hours) => (
            <Chip
              key={hours}
              selected={teaRepeatIntervalHours === hours}
              onPress={() => updateTeaInterval(hours)}
            >
              {hours} Hour{hours === 1 ? '' : 's'}
            </Chip>
          ))}
        </View>
      </Section>

      <Section title="Month Start Reminder">
        <AppText muted style={{ marginBottom: theme.spacing.md }}>
          Notify before a new month starts so compost tea preparation is ready.
        </AppText>
        <View style={styles.row}>
          {monthReminderDays.map((days) => (
            <Chip
              key={days}
              selected={monthStartReminderDaysBefore === days}
              onPress={() => updateMonthReminderDays(days)}
            >
              {days} Day{days === 1 ? '' : 's'} Before
            </Chip>
          ))}
        </View>
        <View style={[styles.row, { marginTop: theme.spacing.md }]}>
          {reminderTimes.map((time) => (
            <Chip
              key={time}
              selected={monthStartReminderTime === time}
              onPress={() => updateMonthReminderTime(time)}
            >
              {time}
            </Chip>
          ))}
        </View>
      </Section>

      <Section title="Themes">
        <View style={styles.row}>
          {themes.map((item) => (
            <Chip key={item.id} selected={themeId === item.id} onPress={() => setThemeId(item.id)}>
              {item.name}
            </Chip>
          ))}
        </View>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statusRow: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  statusIcon: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  statusCopy: {
    flex: 1,
    marginLeft: 12,
  },
});
