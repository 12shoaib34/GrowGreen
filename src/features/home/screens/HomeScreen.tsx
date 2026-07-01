import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../../core/navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppText } from '../../../shared/components/AppText';
import { Card } from '../../../shared/components/Card';
import { Screen } from '../../../shared/components/Screen';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  return (
    <Screen>
      <AppText variant="title">GrowGreen</AppText>
      <AppText muted>Personal offline gardening companion.</AppText>

      <Card style={{ marginTop: 24 }}>
        <AppText variant="subtitle">Total Plants</AppText>
        <AppText variant="title" style={{ marginTop: 8 }}>0</AppText>
      </Card>

      <Card style={{ marginTop: 16 }}>
        <AppText variant="subtitle">Important Reminders</AppText>
        <AppText muted style={{ marginTop: 8 }}>No reminders yet.</AppText>
      </Card>

      <AppButton onPress={() => navigation.navigate('Plants')} style={{ marginTop: 24 }}>
        Open Plants
      </AppButton>
    </Screen>
  );
}
