import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList } from '../../../core/navigation/types';
import { AppText } from '../../../shared/components/AppText';
import { Screen } from '../../../shared/components/Screen';

type Props = NativeStackScreenProps<RootStackParamList, 'PlantDetails'>;

export function PlantDetailsScreen({ route }: Props) {
  return (
    <Screen>
      <AppText variant="title">Plant Details</AppText>
      <AppText muted>Plant ID: {route.params.plantId}</AppText>
    </Screen>
  );
}
