import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../../core/navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppText } from '../../../shared/components/AppText';
import { Screen } from '../../../shared/components/Screen';

type Props = NativeStackScreenProps<RootStackParamList, 'Tea'>;

export function TeaScreen({ navigation }: Props) {
  return (
    <Screen>
      <AppText variant="title">Compost Tea</AppText>
      <AppText muted>Track active compost and vermicompost tea batches.</AppText>
      <AppButton onPress={() => navigation.navigate('AddTea')}>Add Tea</AppButton>
    </Screen>
  );
}
