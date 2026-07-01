import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowLeft } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { RootStackParamList } from '../../../core/navigation/types';
import { AppText, Badge, Card, EmptyState, Header, IconButton, Screen } from '../../../shared/components';
import { formatPlantAge } from '../../../shared/date/plantAge';
import { useAppTheme } from '../../../shared/theme/ThemeProvider';
import { getPlantById, Plant } from '../data/plantRepository';

type Props = NativeStackScreenProps<RootStackParamList, 'PlantDetails'>;

export function PlantDetailsScreen({ navigation, route }: Props) {
  const { theme } = useAppTheme();
  const [plant, setPlant] = useState<Plant | null>(null);
  const [isMissing, setIsMissing] = useState(false);

  useEffect(() => {
    let isActive = true;

    getPlantById(route.params.plantId)
      .then((item) => {
        if (!isActive) {
          return;
        }

        setPlant(item);
        setIsMissing(!item);
      })
      .catch((error) => {
        console.warn('GrowGreen plant details warning:', error);
        if (isActive) {
          setIsMissing(true);
        }
      });

    return () => {
      isActive = false;
    };
  }, [route.params.plantId]);

  return (
    <Screen>
      <Header
        title="Plant Details"
        subtitle="Age and care history will appear here."
        leading={
          <IconButton
            accessibilityLabel="Go back"
            icon={<ArrowLeft size={20} color={theme.colors.text} />}
            onPress={() => navigation.goBack()}
          />
        }
      />
      {isMissing ? (
        <EmptyState title="Plant not found" description="This plant record is no longer available." />
      ) : null}

      {plant ? (
        <>
          <Card>
            {plant.imageUri ? (
              <Image source={{ uri: plant.imageUri }} style={[styles.heroImage, { borderRadius: theme.radius.xl }]} />
            ) : (
              <View
                style={[
                  styles.placeholder,
                  {
                    backgroundColor: theme.colors.primarySoft,
                    borderRadius: theme.radius.xl,
                  },
                ]}
              >
                <AppText variant="display" style={{ color: theme.colors.primary }}>
                  {plant.name.slice(0, 1).toUpperCase()}
                </AppText>
              </View>
            )}
            <AppText variant="title" style={{ marginTop: theme.spacing.lg }}>
              {plant.name}
            </AppText>
            <View style={{ marginTop: theme.spacing.md }}>
              <Badge tone="success">{formatPlantAge(new Date(plant.addedDate))}</Badge>
            </View>
          </Card>

          <Card style={{ marginTop: theme.spacing.lg }}>
            <AppText variant="caption" muted>
              Purchase / Added Date
            </AppText>
            <AppText style={{ marginTop: theme.spacing.xs }}>
              {new Date(plant.addedDate).toLocaleDateString()}
            </AppText>
          </Card>
        </>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroImage: {
    aspectRatio: 1,
    width: '100%',
  },
  placeholder: {
    alignItems: 'center',
    aspectRatio: 1,
    justifyContent: 'center',
    width: '100%',
  },
});
