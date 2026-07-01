import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../../core/navigation/types';
import { AppButton } from '../../../shared/components/AppButton';
import { AppText } from '../../../shared/components/AppText';
import { Screen } from '../../../shared/components/Screen';

type Props = NativeStackScreenProps<RootStackParamList, 'Plants'>;

export function PlantsScreen({ navigation }: Props) {
  return (
    <Screen>
      <AppText variant="title">Plants</AppText>
      <AppText muted>Add and manage your garden plants.</AppText>
      <AppButton onPress={() => navigation.navigate('AddPlant')}>Add Plant</AppButton>
    </Screen>
  );
}
