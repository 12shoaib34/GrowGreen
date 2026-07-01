import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AddPlantScreen } from '../../features/plants/screens/AddPlantScreen';
import { PlantDetailsScreen } from '../../features/plants/screens/PlantDetailsScreen';
import { AddTeaScreen } from '../../features/tea/screens/AddTeaScreen';
import { useAppTheme } from '../../shared/theme/ThemeProvider';
import { MainTabs } from './MainTabs';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { theme } = useAppTheme();

  return (
    <Stack.Navigator
      initialRouteName="MainTabs"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="AddPlant" component={AddPlantScreen} />
      <Stack.Screen name="PlantDetails" component={PlantDetailsScreen} />
      <Stack.Screen name="AddTea" component={AddTeaScreen} />
    </Stack.Navigator>
  );
}
