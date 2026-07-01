import { AppText } from '../../../shared/components/AppText';
import { Screen } from '../../../shared/components/Screen';

export function SettingsScreen() {
  return (
    <Screen>
      <AppText variant="title">Settings</AppText>
      <AppText muted>Theme and notification settings will be implemented in Phase 9.</AppText>
    </Screen>
  );
}
