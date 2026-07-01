import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ChecklistScreen } from '../../features/checklists/screens/ChecklistScreen';
import { HomeScreen } from '../../features/home/screens/HomeScreen';
import { PlantInfoScreen } from '../../features/plantInfo/screens/PlantInfoScreen';
import { AddPlantScreen } from '../../features/plants/screens/AddPlantScreen';
import { PlantDetailsScreen } from '../../features/plants/screens/PlantDetailsScreen';
import { PlantsScreen } from '../../features/plants/screens/PlantsScreen';
import { SettingsScreen } from '../../features/settings/screens/SettingsScreen';
import { AddTeaScreen } from '../../features/tea/screens/AddTeaScreen';
import { TeaScreen } from '../../features/tea/screens/TeaScreen';
import { useAppTheme } from '../../shared/theme/ThemeProvider';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const { theme } = useAppTheme();

  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Plants" component={PlantsScreen} />
      <Stack.Screen name="AddPlant" component={AddPlantScreen} />
      <Stack.Screen name="PlantDetails" component={PlantDetailsScreen} />
      <Stack.Screen name="Tea" component={TeaScreen} />
      <Stack.Screen name="AddTea" component={AddTeaScreen} />
      <Stack.Screen name="Checklists" component={ChecklistScreen} />
      <Stack.Screen name="PlantInfo" component={PlantInfoScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
