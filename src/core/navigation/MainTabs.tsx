import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BookOpen, CalendarCheck, FlaskConical, Home, Leaf, Settings } from 'lucide-react-native';

import { ChecklistScreen } from '../../features/checklists/screens/ChecklistScreen';
import { HomeScreen } from '../../features/home/screens/HomeScreen';
import { PlantInfoScreen } from '../../features/plantInfo/screens/PlantInfoScreen';
import { PlantsScreen } from '../../features/plants/screens/PlantsScreen';
import { SettingsScreen } from '../../features/settings/screens/SettingsScreen';
import { TeaScreen } from '../../features/tea/screens/TeaScreen';
import { useAppTheme } from '../../shared/theme/ThemeProvider';
import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const icons = {
  Home,
  Plants: Leaf,
  Tea: FlaskConical,
  Checklists: CalendarCheck,
  PlantInfo: BookOpen,
  Settings,
};

export function MainTabs() {
  const { theme } = useAppTheme();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '700',
          letterSpacing: 0,
        },
        tabBarIcon: ({ color, focused }) => {
          const Icon = icons[route.name as keyof typeof icons];

          return <Icon size={22} color={color} strokeWidth={focused ? 2.7 : 2.2} />;
        },
        tabBarItemStyle: {
          borderRadius: theme.radius.lg,
          marginVertical: 6,
        },
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.xl,
          borderTopWidth: 1,
          bottom: 12,
          height: 76,
          left: 14,
          paddingBottom: 8,
          paddingTop: 8,
          position: 'absolute',
          right: 14,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Plants" component={PlantsScreen} />
      <Tab.Screen name="Tea" component={TeaScreen} />
      <Tab.Screen name="Checklists" component={ChecklistScreen} options={{ title: 'Tasks' }} />
      <Tab.Screen name="PlantInfo" component={PlantInfoScreen} options={{ title: 'Info' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
