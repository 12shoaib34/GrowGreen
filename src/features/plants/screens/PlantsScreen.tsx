import { CompositeScreenProps } from '@react-navigation/native';
import { useFocusEffect } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Leaf, Plus } from 'lucide-react-native';
import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { MainTabParamList, RootStackParamList } from '../../../core/navigation/types';
import { AppButton, EmptyState, Header, IconButton, PlantCard, Screen } from '../../../shared/components';
import { formatPlantAge } from '../../../shared/date/plantAge';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { listPlants, Plant } from '../data/plantRepository';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Plants'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function PlantsScreen({ navigation }: Props) {
  const { theme } = useAppTheme();
  const [plants, setPlants] = useState<Plant[]>([]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      listPlants()
        .then((items) => {
          if (isActive) {
            setPlants(items);
          }
        })
        .catch((error) => {
          console.warn('GrowGreen plants list warning:', error);
        });

      return () => {
        isActive = false;
      };
    }, []),
  );

  return (
    <Screen>
      <Header
        title="Plants"
        subtitle="Add and manage your garden plants."
        action={
          <IconButton
            accessibilityLabel="Add plant"
            icon={<Plus size={20} color={theme.colors.primary} />}
            onPress={() => navigation.navigate('AddPlant')}
            variant="primarySoft"
          />
        }
      />
      {plants.length === 0 ? (
        <>
          <EmptyState
            icon={<Leaf size={28} color={theme.colors.primary} />}
            title="No plants yet"
            description="Add your first plant to start tracking its age and care history."
          />
          <AppButton
            icon={<Plus size={17} color={theme.colors.surface} />}
            onPress={() => navigation.navigate('AddPlant')}
            style={{ marginTop: theme.spacing.xl }}
          >
            Add Plant
          </AppButton>
        </>
      ) : (
        <View style={styles.list}>
          {plants.map((plant) => (
            <PlantCard
              key={plant.id}
              name={plant.name}
              ageLabel={formatPlantAge(new Date(plant.addedDate))}
              imageUri={plant.imageUri}
              onPress={() => navigation.navigate('PlantDetails', { plantId: plant.id })}
            />
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
  },
});
