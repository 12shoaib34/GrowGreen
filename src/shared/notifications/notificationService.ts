import Constants from 'expo-constants';

type NotificationsModule = {
  SchedulableTriggerInputTypes: { DATE: string };
  cancelScheduledNotificationAsync: (notificationId: string) => Promise<void>;
  getPermissionsAsync: () => Promise<{ granted: boolean; status?: string }>;
  requestPermissionsAsync: () => Promise<{ granted: boolean }>;
  scheduleNotificationAsync: (request: unknown) => Promise<string>;
  setNotificationHandler: (handler: unknown) => void;
};

export type NotificationRuntimeStatus = {
  isAvailable: boolean;
  isExpoGo: boolean;
  granted: boolean;
  label: string;
  detail: string;
};

export function isExpoGoRuntime() {
  return Constants.appOwnership === 'expo';
}

function getNotificationsModule(): NotificationsModule | null {
  if (isExpoGoRuntime()) {
    return null;
  }

  return require('expo-notifications') as NotificationsModule;
}

export function configureNotifications() {
  const Notifications = getNotificationsModule();

  if (!Notifications) {
    return;
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export async function requestNotificationPermission() {
  const Notifications = getNotificationsModule();

  if (!Notifications) {
    return false;
  }

  const existing = await Notifications.getPermissionsAsync();

  if (existing.granted) {
    return true;
  }

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

export async function scheduleLocalNotification(title: string, body: string, date: Date) {
  const Notifications = getNotificationsModule();

  if (!Notifications) {
    return null;
  }

  return Notifications.scheduleNotificationAsync({
    content: {
      title,
      body,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date,
    },
  });
}

export async function cancelLocalNotification(notificationId: string) {
  const Notifications = getNotificationsModule();

  if (!Notifications) {
    return;
  }

  await Notifications.cancelScheduledNotificationAsync(notificationId);
}

export async function getNotificationRuntimeStatus(): Promise<NotificationRuntimeStatus> {
  const Notifications = getNotificationsModule();

  if (!Notifications) {
    return {
      isAvailable: false,
      isExpoGo: isExpoGoRuntime(),
      granted: false,
      label: 'Expo Go Preview',
      detail: 'Local notifications are disabled in Expo Go preview. They will run in a development or release build.',
    };
  }

  const permissions = await Notifications.getPermissionsAsync();

  return {
    isAvailable: true,
    isExpoGo: false,
    granted: permissions.granted,
    label: permissions.granted ? 'Allowed' : 'Permission Needed',
    detail: permissions.granted
      ? 'Local reminder notifications can be scheduled on this phone.'
      : 'Allow notifications so tea and checklist reminders can alert you.',
  };
}
